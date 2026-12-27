from django.db import migrations, models
import django.core.validators
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name="CarMake",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=80, unique=True)),
                ("description", models.TextField(blank=True)),
            ],
        ),
        migrations.CreateModel(
            name="CarModel",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=100)),
                ("type", models.CharField(choices=[("SUV", "SUV"), ("Sedan", "Sedan"), ("Truck", "Truck"), ("Wagon", "Wagon"), ("Coupe", "Coupe"), ("Hatchback", "Hatchback"), ("Van", "Van"), ("Convertible", "Convertible")], max_length=40)),
                ("year", models.IntegerField(validators=[django.core.validators.MinValueValidator(1900), django.core.validators.MaxValueValidator(2027)])),
                ("car_make", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, to="djangoapp.carmake")),
            ],
        ),
    ]
