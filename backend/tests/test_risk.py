import pytest
from app.services.risk_engine import (
    calculate_environmental_risk,
    calculate_wind_factor,
    calculate_rain_factor,
    calculate_humidity_factor
)

def test_risk_normal_weather():
    result = calculate_environmental_risk(
        temperature=27.0,
        humidity=55.0,
        wind_speed=8.0,
        rainfall=0.0,
        storm=False
    )
    assert result["risk_level"] == "LOW"
    assert result["risk_score"] <= 30

def test_risk_high_wind():
    result = calculate_environmental_risk(
        temperature=29.0,
        humidity=68.0,
        wind_speed=38.0,
        rainfall=0.0,
        storm=False
    )
    assert result["risk_level"] == "HIGH"
    assert result["risk_score"] >= 61

def test_risk_heavy_rain():
    result = calculate_environmental_risk(
        temperature=26.0,
        humidity=88.0,
        wind_speed=18.0,
        rainfall=12.0,
        storm=False
    )
    assert result["risk_level"] == "HIGH"
    assert result["risk_score"] >= 61

def test_risk_storm():
    result = calculate_environmental_risk(
        temperature=25.0,
        humidity=92.0,
        wind_speed=45.0,
        rainfall=15.0,
        storm=True
    )
    assert result["risk_level"] == "HIGH"
    assert result["risk_score"] >= 85
