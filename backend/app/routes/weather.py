from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from app.database import get_db
from app.config import settings
from app.utils.validators import validate_coordinates
from app.services.weather_service import fetch_open_meteo_weather
from app.services.recommendation_engine import generate_recommendation
from app.models import WeatherRecord, CalibrationRecommendation
from app.schemas import WeatherResponse, CurrentAnalysisResponse

router = APIRouter(prefix="/weather", tags=["Weather"])

@router.get("/current", response_model=CurrentAnalysisResponse)
async def get_current_weather(
    latitude: float = Query(settings.DEFAULT_LATITUDE, description="Latitude degree"),
    longitude: float = Query(settings.DEFAULT_LONGITUDE, description="Longitude degree"),
    db: Session = Depends(get_db)
):
    validate_coordinates(latitude, longitude)

    weather_data = await fetch_open_meteo_weather(latitude, longitude)
    
    # Save Weather Record
    weather_record = WeatherRecord(
        latitude=weather_data["latitude"],
        longitude=weather_data["longitude"],
        timestamp=weather_data["timestamp"],
        temperature=weather_data["temperature"],
        humidity=weather_data["humidity"],
        wind_speed=weather_data["wind_speed"],
        rainfall=weather_data["rainfall"],
        weather_code=weather_data["weather_code"],
        weather_description=weather_data["weather_description"],
        storm_status=weather_data["storm_status"]
    )
    db.add(weather_record)
    db.commit()
    db.refresh(weather_record)

    # Generate Recommendation
    rec_info = generate_recommendation(
        temperature=weather_record.temperature,
        humidity=weather_record.humidity,
        wind_speed=weather_record.wind_speed,
        rainfall=weather_record.rainfall,
        storm=weather_record.storm_status
    )

    rec_record = CalibrationRecommendation(
        weather_record_id=weather_record.id,
        risk_score=rec_info["risk_score"],
        risk_level=rec_info["risk_level"],
        sensitivity=rec_info["sensitivity"],
        reason=rec_info["reason"],
        recommended_action=rec_info["recommended_action"]
    )
    db.add(rec_record)
    db.commit()
    db.refresh(rec_record)

    return {
        "weather": weather_record,
        "calibration": {
            "id": rec_record.id,
            "weather_record_id": rec_record.weather_record_id,
            "risk_score": rec_record.risk_score,
            "risk_level": rec_record.risk_level,
            "sensitivity": rec_record.sensitivity,
            "reason": rec_record.reason,
            "recommended_action": rec_record.recommended_action,
            "risk_factors": rec_info["risk_factors"],
            "applied": rec_record.applied,
            "applied_at": rec_record.applied_at,
            "created_at": rec_record.created_at
        }
    }

@router.post("/fetch", response_model=CurrentAnalysisResponse)
async def post_fetch_weather(
    latitude: float = Query(settings.DEFAULT_LATITUDE),
    longitude: float = Query(settings.DEFAULT_LONGITUDE),
    db: Session = Depends(get_db)
):
    return await get_current_weather(latitude=latitude, longitude=longitude, db=db)

@router.get("/history", response_model=List[WeatherResponse])
def get_weather_history(
    limit: int = Query(50, ge=1, le=500),
    db: Session = Depends(get_db)
):
    records = db.query(WeatherRecord).order_by(WeatherRecord.timestamp.desc()).limit(limit).all()
    return records
