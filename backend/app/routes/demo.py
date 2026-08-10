from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime

from app.database import get_db
from app.schemas import DemoScenarioRequest, CurrentAnalysisResponse
from app.services.recommendation_engine import generate_recommendation
from app.models import WeatherRecord, CalibrationRecommendation

router = APIRouter(prefix="/demo", tags=["Demo"])

SCENARIOS = {
    "normal": {
        "temperature": 27.0,
        "humidity": 55.0,
        "wind_speed": 8.0,
        "rainfall": 0.0,
        "storm": False,
        "weather_code": 0,
        "weather_description": "Clear & Normal Conditions"
    },
    "high_wind": {
        "temperature": 29.0,
        "humidity": 68.0,
        "wind_speed": 38.0,
        "rainfall": 0.0,
        "storm": False,
        "weather_code": 3,
        "weather_description": "High Wind Gusts"
    },
    "heavy_rain": {
        "temperature": 26.0,
        "humidity": 88.0,
        "wind_speed": 18.0,
        "rainfall": 12.0,
        "storm": False,
        "weather_code": 65,
        "weather_description": "Heavy Rainfall"
    },
    "storm": {
        "temperature": 25.0,
        "humidity": 92.0,
        "wind_speed": 45.0,
        "rainfall": 15.0,
        "storm": True,
        "weather_code": 95,
        "weather_description": "Severe Thunderstorm"
    },
    "high_wind_heavy_rain": {
        "temperature": 24.0,
        "humidity": 90.0,
        "wind_speed": 42.0,
        "rainfall": 15.0,
        "storm": False,
        "weather_code": 82,
        "weather_description": "Violent Rain & High Wind"
    }
}

@router.post("/scenario", response_model=CurrentAnalysisResponse)
def trigger_demo_scenario(
    payload: DemoScenarioRequest,
    db: Session = Depends(get_db)
):
    sc_name = payload.scenario.lower()
    if sc_name not in SCENARIOS:
        raise HTTPException(
            status_code=400, 
            detail=f"Unknown scenario '{sc_name}'. Available: {list(SCENARIOS.keys())}"
        )

    sc = SCENARIOS[sc_name]

    # Save Weather Record
    weather_record = WeatherRecord(
        latitude=13.0827,
        longitude=80.2707,
        timestamp=datetime.utcnow(),
        temperature=sc["temperature"],
        humidity=sc["humidity"],
        wind_speed=sc["wind_speed"],
        rainfall=sc["rainfall"],
        weather_code=sc["weather_code"],
        weather_description=sc["weather_description"],
        storm_status=sc["storm"]
    )
    db.add(weather_record)
    db.commit()
    db.refresh(weather_record)

    # Generate recommendation using standard engine
    rec_info = generate_recommendation(
        temperature=sc["temperature"],
        humidity=sc["humidity"],
        wind_speed=sc["wind_speed"],
        rainfall=sc["rainfall"],
        storm=sc["storm"]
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
