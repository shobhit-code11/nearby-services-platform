from django.contrib.gis.db import models
from django.contrib.postgres.indexes import GistIndex

class Service(models.Model):
    CATEGORY_CHOICES = [
        ('hospital', 'Hospital'),
        ('atm', 'ATM'),
        ('shop', 'Shop'),
        ('other', 'Other'),
    ]

    name = models.CharField(max_length=255)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)

    # Real spatial field
    location = models.PointField(geography=True)

    rating = models.FloatField(null=True, blank=True)
    metadata = models.JSONField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        indexes = [
            models.Index(fields=["category"]),
            GistIndex(fields=["location"]),
        ]
        ordering = ["id"]
    def __str__(self):
        return self.name
