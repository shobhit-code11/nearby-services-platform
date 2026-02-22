from django.contrib.gis.geos import Point
from django.contrib.gis.db.models.functions import Distance
from django.contrib.gis.measure import D
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.response import Response
from django.core.cache import cache
from .models import Service
from rest_framework.throttling import AnonRateThrottle
from rest_framework import viewsets, permissions, status
from .serializers import ServiceSerializer
from django_redis import get_redis_connection
from .throttles import BulkUploadThrottle
from rest_framework.views import APIView
from rest_framework.permissions import IsAdminUser
from rest_framework.parsers import MultiPartParser, JSONParser
from django.db import transaction
import csv
import io
import json


class NearbyThrottle(AnonRateThrottle):
    rate = "10/minute"


@api_view(['GET'])
@throttle_classes([NearbyThrottle])
def nearby_services(request):
    lat = request.GET.get("lat")
    lng = request.GET.get("lng")
    radius = request.GET.get("radius")
    category = request.GET.get("category")

    if not lat or not lng or not radius:
        return Response({"error": "lat, lng, radius required"}, status=400)

    cache_key = f"nearby:{lat}:{lng}:{radius}:{category or 'all'}"
    cached_data = cache.get(cache_key)

    if cached_data:
        return Response(cached_data)

    lat = float(lat)
    lng = float(lng)
    radius = float(radius)

    user_location = Point(lng, lat, srid=4326)

    # services = (
    #     Service.objects.annotate(
    #         distance=Distance("location", user_location)
    #     )
    #     .filter(location__distance_lte=(user_location, D(km=radius)))
    #     .order_by("distance")
    # )
    services = Service.objects.annotate(
    distance=Distance("location", user_location)
    ).filter(
    location__distance_lte=(user_location, D(km=radius))
    )

    # Apply category filter if selected
    if category:
        services = services.filter(category=category)

    services = services.order_by("distance")
    results = []
    for service in services:
        results.append({
        "id": service.id,
        "name": service.name,
        "category": service.category,
        "rating": service.rating,
        "metadata": service.metadata,
        "latitude": service.location.y,   
        "longitude": service.location.x,  
        "distance": service.distance.km,
    })

    cache.set(cache_key, results, timeout=300)

    return Response(results)


class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer

    def get_permissions(self):
        if self.request.method in ["GET"]:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]

    def get_queryset(self):
        category = self.request.query_params.get("category")
        page = self.request.query_params.get("page", 1)

        cache_key = f"services:list:{category or 'all'}:page:{page}"
        cached_queryset = cache.get(cache_key)

        if cached_queryset:
            return cached_queryset

        queryset = super().get_queryset().order_by("id")

        if category:
            queryset = queryset.filter(category=category)

        cache.set(cache_key, queryset, timeout=300)

        return queryset

    def invalidate_service_cache(self):
        try:
            redis_conn = get_redis_connection("default")
            keys = redis_conn.keys("services:list:*")
            for key in keys:
                redis_conn.delete(key)
        except Exception:
            cache.clear()

    def perform_create(self, serializer):
        serializer.save()
        self.invalidate_service_cache()

    def perform_update(self, serializer):
        serializer.save()
        self.invalidate_service_cache()

    def perform_destroy(self, instance):
        instance.delete()
        self.invalidate_service_cache()


class BulkUploadView(APIView):
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, JSONParser]
    throttle_classes = [BulkUploadThrottle]

    def post(self, request):
        print("BULK UPLOAD VIEW HIT")
        file = request.FILES.get("file")

        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        try:
            with transaction.atomic():
                print("User:", request.user)
                if file.name.endswith(".csv"):
                    decoded = file.read().decode("utf-8")
                    reader = csv.DictReader(io.StringIO(decoded))

                    for row in reader:
                        Service.objects.create(
                            name=row["name"],
                            category=row["category"],
                            location=Point(
                                float(row["longitude"]),
                                float(row["latitude"]),
                                srid=4326,
                            ),
                            rating=row.get("rating") or None,
                        )

                elif file.name.endswith(".json"):
                    data = json.load(file)

                    for item in data:
                        Service.objects.create(
                            name=item["name"],
                            category=item["category"],
                            location=Point(
                                float(item["longitude"]),
                                float(item["latitude"]),
                                srid=4326,
                            ),
                            rating=item.get("rating"),
                        )

                else:
                    return Response(
                        {"error": "Unsupported file format"},
                        status=status.HTTP_400_BAD_REQUEST,
                    )

            # Invalidate list cache
            redis_conn = get_redis_connection("default")
            for key in redis_conn.scan_iter("services:list:*"):
                    redis_conn.delete(key)

            return Response(
                {"message": "Bulk upload successful"},
                status=status.HTTP_201_CREATED,
            )

        except Exception as e:
            import traceback
            traceback.print_exc()
            return Response(
            {"error": str(e)},
            status=status.HTTP_400_BAD_REQUEST,
    )