from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class CarMake(models.Model):
    name = models.CharField(max_length=80, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class CarModel(models.Model):
    car_make = models.ForeignKey(CarMake, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    type = models.CharField(max_length=40, choices=[(s,s) for s in ('SUV','Sedan','Truck','Wagon','Coupe','Hatchback','Van','Convertible')])
    year = models.IntegerField(validators=[MinValueValidator(1900), MaxValueValidator(2027)])

    def __str__(self):
        return f'{self.car_make} {self.name} ({self.year})'
