import pytest
from fastapi.testclient import TestClient
from app.main import app


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c


def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_predict_happy_path(client):
    payload = {
        "location_grouped": "other",
        "carpet_area_sqft": 1200.0,
        "floor_num": 3,
        "bathroom": 2,
        "balcony": 1,
        "Furnishing": "Semi-Furnished",
        "Transaction": "Resale",
        "Ownership": "Freehold",
        "facing": "North",
        "car_parking": 1,
        "society_grouped": "other"
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 200
    assert "predicted_price" in response.json()


def test_predict_invalid_input(client):
    payload = {
        "carpet_area_sqft": 1200.0
    }
    response = client.post("/predict", json=payload)
    assert response.status_code == 422
