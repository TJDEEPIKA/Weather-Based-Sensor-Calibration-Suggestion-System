# VIGIL PIDS Backend API

FastAPI backend service for **VIGIL PIDS — Weather-Based Sensor Calibration Suggestion System**.

## Features
- Integrates with Open-Meteo API for real-time weather.
- Autonomous Risk Engine normalizing environmental factors (Wind, Rain, Humidity, Temp, Storm).
- Priority Rule-Based Recommendation Engine generating optimal sensor sensitivity levels.
- SQLite ORM database for weather and recommendation records.
- Pre-seeded 48-hour historical data for instant analytics and reporting.
- Interactive Demo Mode supporting 5 weather scenarios.
- Complete analytics and CSV-ready report endpoints.

## Quick Start
```bash
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API Documentation will be available at `http://localhost:8000/docs`.

## Run Tests
```bash
pytest
```
