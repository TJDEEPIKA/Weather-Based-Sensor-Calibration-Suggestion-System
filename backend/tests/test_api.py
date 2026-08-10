import pytest
from datetime import datetime
from fastapi.testclient import TestClient
from unittest.mock import patch, AsyncMock
from app.main import app
from app.database import engine, Base

@pytest.fixture(autouse=True)
def setup_db():
    Base.metadata.create_all(bind=engine)
    yield

client = TestClient(app)

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"

def test_calibration_recommend_endpoint():
    payload = {
        "temperature": 28.0,
        "humidity": 82.0,
        "wind_speed": 34.0,
        "rainfall": 8.2,
        "storm": False
    }
    response = client.post("/api/calibration/recommend", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["data"]["sensitivity"] == "LOW"

def test_demo_scenario_endpoint():
    scenarios = ["normal", "high_wind", "heavy_rain", "storm", "high_wind_heavy_rain"]
    for sc in scenarios:
        res = client.post("/api/demo/scenario", json={"scenario": sc})
        assert res.status_code == 200
        data = res.json()
        assert "weather" in data
        assert "calibration" in data

def test_analytics_endpoints():
    res_summary = client.get("/api/analytics/summary")
    assert res_summary.status_code == 200
    
    res_trends = client.get("/api/analytics/trends")
    assert res_trends.status_code == 200
    assert "trends" in res_trends.json()

def test_reports_endpoint():
    res = client.get("/api/reports/summary")
    assert res.status_code == 200
    data = res.json()
    assert "location_name" in data
    assert "weather_summary" in data

@patch("app.routes.weather.fetch_open_meteo_weather", new_callable=AsyncMock)
def test_current_weather_mocked(mock_fetch):
    mock_fetch.return_value = {
        "latitude": 13.0827,
        "longitude": 80.2707,
        "timestamp": datetime.utcnow(),
        "temperature": 29.5,
        "humidity": 65.0,
        "wind_speed": 12.0,
        "rainfall": 0.0,
        "weather_code": 1,
        "weather_description": "Mainly clear",
        "storm_status": False,
        "is_fallback": False
    }
    res = client.get("/api/weather/current?latitude=13.0827&longitude=80.2707")
    assert res.status_code == 200
    data = res.json()
    assert data["weather"]["temperature"] == 29.5
    assert data["calibration"]["sensitivity"] == "HIGH"
