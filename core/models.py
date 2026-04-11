from django.db import models

class Material(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50) # e.g., Steel, Copper
    stock = models.FloatField() # in tons
    price = models.DecimalField(max_digits=10, decimal_places=2)
    location = models.CharField(max_length=100) # e.g., Biratnagar-4

    def __str__(self):
        return self.name