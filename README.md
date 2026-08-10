# VIGIL PIDS — WEATHER-BASED SENSOR CALIBRATION SUGGESTION SYSTEM

> **Smart Software System for Reducing Weather-Related False Intrusion Alarms in Perimeter Security Systems**

---

## 1. Project Overview
**VIGIL PIDS** is a full-stack web application designed for Perimeter Intrusion Detection Systems (PIDS). It integrates live Open-Meteo weather intelligence, automated environmental risk scoring algorithms, and a priority rule-based recommendation engine to suggest optimal sensor sensitivity levels (LOW, MEDIUM, HIGH) to security operators.

---

## 2. Problem Statement
Outdoor security perimeters equipped with fiber-optic, micro-phonic fence sensors, microwave barriers, or radar systems frequently suffer from false intrusion alarms caused by environmental noise:
- Strong wind gusts causing fence panel vibrations.
- Heavy rain strikes producing high baseline acoustic noise.
- Thunderstorms generating lightning interference and rapid atmospheric turbulence.

Repeated false alarms lead to operator fatigue, reduced vigilance, and potential ignoring of genuine intrusion threats.

---

## 3. Proposed Solution
VIGIL PIDS continuously monitors local weather conditions and:
1. Normalizes environmental parameters (Wind, Rain, Humidity, Temp, Storm).
2. Calculates an Environmental Risk Score (0–100).
3. Recommends suitable sensor sensitivity adjustments.
4. Explains operational reasons to operators without claiming weather itself is an intrusion.
5. Logs historical weather and recommendation records for audit compliance and analytics.

---

## 4. Key Features
- **Real-Time Weather Data**: Direct integration with Open-Meteo API (No API key required).
- **Environmental Risk Engine**: Weighted multi-factor normalization.
- **Priority Recommendation Engine**: Priority rule overrides for Storm, High Wind, and Heavy Rain.
- **Interactive SOC Dashboard**: Dark industrial security command design with circular SVG risk gauge.
- **5-Scenario Demo Mode**: Instant offline testing for Normal, High Wind, Heavy Rain, Storm, and Combined weather.
- **Analytics & Trends**: Recharts powered visual trend graphs and risk distribution breakdown.
- **Audit Reports & Real CSV Download**: One-click exportable CSV reports for security compliance.
- **Configurable Settings**: Custom coordinates, polling intervals (1-30 min), and threshold tuning.

---

## 5. System Architecture
```mermaid
graph TD
    Operator[Security SOC Operator] --> ReactUI[React 18 / Vite Frontend]
    ReactUI -->|REST APIs| FastAPI[FastAPI Backend Engine]
    FastAPI -->|Live Weather Polling| OpenMeteo[Open-Meteo Forecast API]
    FastAPI -->|Factor Normalization| RiskEngine[Risk Evaluation Engine]
    RiskEngine -->|Priority Rules| RecEngine[Recommendation Engine]
    FastAPI -->|Persistence| SQLite[(SQLite Database)]
```

---

## 6. Technology Stack
- **Frontend**: React 18, Vite, JavaScript, React Router v6, Recharts, React Icons, Vanilla CSS.
- **Backend**: Python 3.11+, FastAPI, Uvicorn, SQLAlchemy, Pydantic v2, HTTPX.
- **Database**: SQLite3 with SQLAlchemy ORM.
- **Weather API**: Open-Meteo API.
- **Testing**: Pytest, FastAPI TestClient.

---

## 7. Folder Structure
```text
vigil-pids-weather-calibration/
├── frontend/             # React 18 + Vite SPA
│   ├── src/
│   │   ├── components/   # Layout, Weather, Risk, Calibration, Charts, Notifications, Common
│   │   ├── pages/        # Dashboard, WeatherHistory, Calibration, Analytics, Reports, Settings
│   │   ├── context/      # WeatherContext global state
│   │   ├── services/     # api.js, demoData.js
│   │   ├── utils/        # riskUtils, formatters, csvExport
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── backend/              # FastAPI Python Backend
│   ├── app/
│   │   ├── routes/       # weather, calibration, analytics, reports, demo
│   │   ├── services/     # weather_service, risk_engine, recommendation_engine, analytics_service
│   │   ├── utils/        # weather_codes, validators
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── main.py
│   ├── tests/            # Pytest test suite
│   └── requirements.txt
├── docs/                 # System documentation & diagrams
└── README.md
```

---

## 8. Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (v3.11+)

---

## 9. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/Mac:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Swagger API documentation: `http://localhost:8000/docs`

---

## 10. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open application: `http://localhost:5173`

---

## 11. Environment Variables
### Backend (`backend/.env`)
```env
DATABASE_URL=sqlite:///./vigil_pids.db
OPEN_METEO_BASE_URL=https://api.open-meteo.com/v1/forecast
DEFAULT_LATITUDE=13.0827
DEFAULT_LONGITUDE=80.2707
CORS_ORIGINS=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:8000
```

---

## 12. Running the Application
1. Start backend service on port 8000.
2. Start frontend dev server on port 5173.
3. Access `http://localhost:5173/dashboard`.

---

## 13. Demo Mode Scenarios
Toggle `DEMO` mode on header or select a scenario bar button:
1. **NORMAL WEATHER**: Temp 27°C, Wind 8 km/h, Rain 0 mm -> Risk 18 (LOW), Sensitivity HIGH.
2. **HIGH WIND**: Temp 29°C, Wind 38 km/h, Rain 0 mm -> Risk 72 (HIGH), Sensitivity LOW.
3. **HEAVY RAIN**: Temp 26°C, Wind 18 km/h, Rain 12 mm -> Risk 68 (HIGH), Sensitivity MEDIUM.
4. **STORM**: Temp 25°C, Wind 45 km/h, Rain 15 mm, Storm True -> Risk 95 (HIGH), Sensitivity LOW.
5. **HIGH WIND + HEAVY RAIN**: Temp 24°C, Wind 42 km/h, Rain 15 mm -> Risk 90 (HIGH), Sensitivity LOW.

---

## 14. API Documentation
- `GET /api/health` — Service status check.
- `GET /api/weather/current` — Live Open-Meteo fetch & auto calculation.
- `GET /api/weather/history` — Historical weather records.
- `GET /api/calibration/current` — Latest sensitivity suggestion.
- `POST /api/calibration/recommend` — Manual payload calculation.
- `POST /api/demo/scenario` — Trigger simulation scenario.
- `GET /api/analytics/summary` — High-level statistical averages.
- `GET /api/reports/summary` — Full report payload.

---

## 15. Database Schema
SQLite database storing:
- `weather_records`: `id`, `latitude`, `longitude`, `timestamp`, `temperature`, `humidity`, `wind_speed`, `rainfall`, `weather_code`, `weather_description`, `storm_status`, `created_at`.
- `calibration_recommendations`: `id`, `weather_record_id`, `risk_score`, `risk_level`, `sensitivity`, `reason`, `recommended_action`, `applied`, `applied_at`, `created_at`.

---

## 16. Recommendation Logic
```text
risk_score = round(wind_score * 0.30 + rain_score * 0.25 + storm_score * 0.25 + humidity_score * 0.10 + temp_score * 0.10)
```
- **0–30**: LOW Risk -> HIGH Sensitivity
- **31–60**: MEDIUM Risk -> MEDIUM Sensitivity
- **61–100**: HIGH Risk -> LOW Sensitivity
- **Rule Overrides**: Storm, High Wind, and Combined conditions override sensitivity to LOW.

---

## 17. Automated Testing
Run backend Pytest suite:
```bash
cd backend
pytest
```
Covers risk engine, recommendation logic, weather code parsing, and API routes with mocked Open-Meteo calls.

---

## 18. Deployment
- **Frontend**: Deployable to Vercel/Netlify (`npm run build`).
- **Backend**: Deployable to Render/Railway using Uvicorn & standard Python runtime.

---

## 19. Future AI/ML Scope
Current implementation uses a deterministic **Priority Rule-Based Engine + Weighted Risk Score**. Future enhancements will incorporate XGBoost/Random Forest models trained on historical false alarm feedback logs to predict optimal zone sensitivity dynamically.

---

## 20. Third-Party Acknowledgements
- Open-Meteo Weather API (`https://open-meteo.com/`)
- Recharts Visualization Library
- Feather Icons / React Icons
