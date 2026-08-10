from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
import random

from app.config import settings
from app.database import engine, Base, SessionLocal
from app.models import WeatherRecord, CalibrationRecommendation
from app.services.recommendation_engine import generate_recommendation
from app.routes import weather, calibration, analytics, reports, demo
from app.schemas import HealthResponse

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Backend API for Vigil PIDS - Weather-Based Sensor Calibration Suggestion System",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all for seamless local & remote prototype execution
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(weather.router, prefix=settings.API_PREFIX)
app.include_router(calibration.router, prefix=settings.API_PREFIX)
app.include_router(analytics.router, prefix=settings.API_PREFIX)
app.include_router(reports.router, prefix=settings.API_PREFIX)
app.include_router(demo.router, prefix=settings.API_PREFIX)

@app.get("/api/health", response_model=HealthResponse, tags=["Health"])
def health_check():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME
    }

@app.on_event("startup")
def startup_event():
    # Initialize SQLite Database Tables
    Base.metadata.create_all(bind=engine)
    
    # Seed sample historical data if database is empty
    db = SessionLocal()
    try:
        count = db.query(WeatherRecord).count()
        if count == 0:
            seed_historical_data(db)
    finally:
        db.close()

def seed_historical_data(db):
    """Seeds 48 hours of realistic weather & recommendation data for demo history and analytics."""
    now = datetime.utcnow()
    scenarios_list = [
        (26.0, 55.0, 10.0, 0.0, False, 0, "Clear sky"),
        (28.0, 62.0, 18.0, 0.0, False, 1, "Mainly clear"),
        (31.0, 75.0, 36.0, 0.0, False, 3, "High wind gusts"),
        (25.0, 88.0, 22.0, 9.5, False, 63, "Heavy rainfall"),
        (24.0, 94.0, 48.0, 18.0, True, 95, "Thunderstorm"),
        (27.0, 58.0, 12.0, 0.0, False, 0, "Clear sky")
    ]

    for i in range(48):
        t_offset = now - timedelta(hours=(47 - i))
        temp, hum, wind, rain, storm, code, desc = scenarios_list[i % len(scenarios_list)]
        
        # Add slight variation
        temp_val = round(temp + random.uniform(-1.5, 1.5), 1)
        hum_val = round(max(30.0, min(100.0, hum + random.uniform(-4, 4))), 1)
        wind_val = round(max(2.0, wind + random.uniform(-3, 5)), 1)
        rain_val = round(max(0.0, rain + (random.uniform(-1, 2) if rain > 0 else 0)), 1)

        w_rec = WeatherRecord(
            latitude=13.0827,
            longitude=80.2707,
            timestamp=t_offset,
            temperature=temp_val,
            humidity=hum_val,
            wind_speed=wind_val,
            rainfall=rain_val,
            weather_code=code,
            weather_description=desc,
            storm_status=storm,
            created_at=t_offset
        )
        db.add(w_rec)
        db.flush()

        rec_info = generate_recommendation(temp_val, hum_val, wind_val, rain_val, storm)
        c_rec = CalibrationRecommendation(
            weather_record_id=w_rec.id,
            risk_score=rec_info["risk_score"],
            risk_level=rec_info["risk_level"],
            sensitivity=rec_info["sensitivity"],
            reason=rec_info["reason"],
            recommended_action=rec_info["recommended_action"],
            applied=(i % 5 == 0),
            applied_at=t_offset + timedelta(minutes=2) if (i % 5 == 0) else None,
            created_at=t_offset
        )
        db.add(c_rec)

    db.commit()
