# VIGIL PIDS — System Architecture & Data Flow

## 1. System Architecture Overview

VIGIL PIDS is a full-stack weather-based sensor calibration suggestion system designed for Perimeter Intrusion Detection Systems (PIDS).

```mermaid
graph TD
    User([Security Operator]) -->|Interacts with UI| React[React 18 SPA / Vite]
    React -->|REST API Calls| FastAPI[FastAPI Backend Engine]
    FastAPI -->|Fetch Live Weather| OpenMeteo[Open-Meteo Weather API]
    FastAPI -->|Run Evaluation| RiskEngine[Environmental Risk Engine]
    RiskEngine -->|Compute Score| RecEngine[Priority Recommendation Engine]
    FastAPI -->|Store & Query Records| SQLite[(SQLite Database)]
    RecEngine -->|Return Recommendation| React
```

## 2. Recommendation Flow Diagram

```mermaid
flowchart TD
    Start[Fetch / Input Weather Data] --> StormCheck{Is Weather Code Storm / Thunderstorm?}
    StormCheck -- Yes --> RecLow1[Sensitivity = LOW | Risk = HIGH]
    StormCheck -- No --> WindCheck{Wind Speed > 30 km/h?}
    WindCheck -- Yes --> RainCheck1{Rainfall > 7.5 mm?}
    RainCheck1 -- Yes --> RecLow2[Sensitivity = LOW | Risk = HIGH]
    RainCheck1 -- No --> RecLow3[Sensitivity = LOW | Risk = HIGH]
    WindCheck -- No --> RainCheck2{Rainfall > 7.5 mm?}
    RainCheck2 -- Yes --> RecMed1[Sensitivity = MEDIUM | Risk = HIGH]
    RainCheck2 -- No --> ScoreCheck{Risk Score > 30?}
    ScoreCheck -- Yes --> RecMed2[Sensitivity = MEDIUM | Risk = MEDIUM]
    ScoreCheck -- No --> RecHigh[Sensitivity = HIGH | Risk = LOW]
```

## 3. Component Hierarchy

- **Frontend**: React 18, React Router v6, Recharts, React Icons, Context API.
- **Backend**: FastAPI, Uvicorn, SQLAlchemy, Pydantic v2, HTTPX.
- **Database**: SQLite3 with ORM relationship mapping.
