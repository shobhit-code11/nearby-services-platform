from rest_framework.throttling import AnonRateThrottle, UserRateThrottle


class LoginThrottle(AnonRateThrottle):
    scope = "login"

class BulkUploadThrottle(UserRateThrottle):
    scope = "bulk_upload"