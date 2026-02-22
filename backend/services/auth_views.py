from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.decorators import throttle_classes
from .throttles import LoginThrottle


class CustomTokenObtainPairView(TokenObtainPairView):
    throttle_classes = [LoginThrottle]