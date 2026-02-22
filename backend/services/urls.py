from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import nearby_services, ServiceViewSet, BulkUploadView

router = DefaultRouter()
router.register(r"services", ServiceViewSet, basename="services")

urlpatterns = [
    path("nearby/", nearby_services),
    path("services/bulk-upload/", BulkUploadView.as_view()),
    path("", include(router.urls)),
]