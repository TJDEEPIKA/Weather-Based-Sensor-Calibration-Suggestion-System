# VIGIL PIDS — Automated & Integration Testing Guide

## Test Suite Coverage
1. `backend/tests/test_risk.py`: Evaluates environmental risk score normalization for Normal, High Wind, Heavy Rain, and Storm conditions.
2. `backend/tests/test_recommendation.py`: Validates priority rules and sensitivity outputs (HIGH, MEDIUM, LOW).
3. `backend/tests/test_weather.py`: Validates Open-Meteo WMO weather code parsing and coordinate range boundary checks.
4. `backend/tests/test_api.py`: Integrates FastAPI TestClient testing health, calibration, demo scenario endpoints, and mocked Open-Meteo external calls.

## Run All Tests
```bash
cd backend
pytest -v
```
