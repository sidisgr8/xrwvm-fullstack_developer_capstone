"""Seed the car make/model catalogue from the bundled dealership review data."""
import json
from pathlib import Path
from django.db import transaction
from .models import CarMake, CarModel


def initiate():
    source = Path(__file__).resolve().parents[1] / "database" / "data" / "reviews.json"
    if not source.exists():
        return {"created": 0, "message": "reviews.json not found; no seed data loaded"}
    rows = json.loads(source.read_text(encoding="utf-8")).get("reviews", [])
    created = 0
    with transaction.atomic():
        for row in rows:
            make_name, model_name, year = row.get("car_make"), row.get("car_model"), row.get("car_year")
            if not make_name or not model_name or not year:
                continue
            make, _ = CarMake.objects.get_or_create(name=make_name)
            _, was_created = CarModel.objects.get_or_create(
                car_make=make, name=model_name, year=year,
                defaults={"type": "Sedan"},
            )
            created += int(was_created)
    return {"created": created, "message": "Car catalogue seed completed"}
