import pytest
from app.services.recommendation_engine import generate_recommendation

def test_recommendation_normal():
    rec = generate_recommendation(27.0, 55.0, 8.0, 0.0, False)
    assert rec["sensitivity"] == "HIGH"
    assert rec["risk_level"] == "LOW"

def test_recommendation_high_wind():
    rec = generate_recommendation(29.0, 68.0, 38.0, 0.0, False)
    assert rec["sensitivity"] == "LOW"

def test_recommendation_heavy_rain():
    rec = generate_recommendation(26.0, 88.0, 18.0, 12.0, False)
    assert rec["sensitivity"] in ["MEDIUM", "LOW"]

def test_recommendation_storm():
    rec = generate_recommendation(25.0, 92.0, 45.0, 15.0, True)
    assert rec["sensitivity"] == "LOW"
    assert rec["risk_level"] == "HIGH"

def test_recommendation_combined():
    rec = generate_recommendation(24.0, 90.0, 42.0, 15.0, False)
    assert rec["sensitivity"] == "LOW"
    assert rec["risk_level"] == "HIGH"
