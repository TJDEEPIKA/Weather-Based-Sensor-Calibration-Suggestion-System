# VIGIL PIDS — REST API Documentation

Base URL: `http://localhost:8000/api`

## Endpoints Summary

### 1. Health
- `GET /api/health`
  - **Response**: `{"status": "healthy", "service": "Vigil PIDS Weather Calibration API"}`

### 2. Weather
- `GET /api/weather/current?latitude=13.0827&longitude=80.2707`
  - Fetches real-time weather from Open-Meteo, calculates risk, generates recommendation, and saves records.
- `POST /api/weather/fetch`
  - Alias for current weather fetch.
- `GET /api/weather/history?limit=50`
  - Returns historical weather records.

### 3. Calibration
- `GET /api/calibration/current`
  - Returns latest sensitivity recommendation.
- `POST /api/calibration/recommend`
  - Payload: `{"temperature": 28, "humidity": 82, "wind_speed": 34, "rainfall": 8.2, "storm": false}`
- `GET /api/calibration/history?risk_level=HIGH&sensitivity=LOW&limit=50`
  - Filterable historical recommendation list.
- `POST /api/calibration/{id}/apply`
  - Marks recommendation as applied by operator.

### 4. Analytics
- `GET /api/analytics/summary`
  - Statistical averages and risk level counts.
- `GET /api/analytics/trends`
  - Trend points for charts.

### 5. Reports
- `GET /api/reports/summary?start_date=YYYY-MM-DD&end_date=YYYY-MM-DD`
  - Full report payload for CSV export and reporting.

### 6. Demo
- `POST /api/demo/scenario`
  - Payload: `{"scenario": "high_wind"}` (Supported: `normal`, `high_wind`, `heavy_rain`, `storm`, `high_wind_heavy_rain`).
