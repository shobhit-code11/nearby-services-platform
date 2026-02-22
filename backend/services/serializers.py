from rest_framework import serializers
from .models import Service
from django.contrib.gis.geos import Point


class ServiceSerializer(serializers.ModelSerializer):
    latitude = serializers.SerializerMethodField(read_only=True)
    longitude = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Service
        fields = [
            "id",
            "name",
            "category",
            "rating",
            "metadata",
            "latitude",
            "longitude",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def get_latitude(self, obj):
        if obj.location:
            return obj.location.y
        return None

    def get_longitude(self, obj):
        if obj.location:
            return obj.location.x
        return None

    def create(self, validated_data):
        lat = self.initial_data.get("latitude")
        lng = self.initial_data.get("longitude")

        if lat and lng:
            validated_data["location"] = Point(float(lng), float(lat), srid=4326)

        return super().create(validated_data)

    def update(self, instance, validated_data):
        lat = self.initial_data.get("latitude")
        lng = self.initial_data.get("longitude")

        if lat and lng:
            instance.location = Point(float(lng), float(lat), srid=4326)

        return super().update(instance, validated_data)