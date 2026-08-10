# VIGIL PIDS — Database Schema & ER Diagram

Engine: **SQLite 3** via SQLAlchemy ORM.

```mermaid
erDiagram
    WEATHER_RECORDS ||--o{ CALIBRATION_RECOMMENDATIONS : generates
    WEATHER_RECORDS {
        int id PK
        float latitude
        float longitude
        datetime timestamp
        float temperature
        float humidity
        float wind_speed
        float rainfall
        int weather_code
        string weather_description
        boolean storm_status
        datetime created_at
    }
    CALIBRATION_RECOMMENDATIONS {
        int id PK
        int weather_record_id FK
        int risk_score
        string risk_level
        string sensitivity
        string reason
        string recommended_action
        boolean applied
        datetime applied_at
        datetime created_at
    }
```
