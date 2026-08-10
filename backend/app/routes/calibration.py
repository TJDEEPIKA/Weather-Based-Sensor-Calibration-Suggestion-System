from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime

from app.database import get_db
from app.services.recommendation_engine import generate_recommendation
from app.models import CalibrationRecommendation, WeatherRecord
from app.schemas import (
    CalibrationRequest, 
    CalibrationAPIResponse, 
    CalibrationRecommendationResponse
)

router = APIRouter(prefix="/calibration", tags=["Calibration"])

@router.get("/current", response_model=CalibrationRecommendationResponse)
def get_current_calibration(db: Session = Depends(get_db)):
    rec = db.query(CalibrationRecommendation).order_by(CalibrationRecommendation.created_at.desc()).first()
    if not rec:
        # Default recommendation if database has no records yet
        rec_info = generate_recommendation(28.4, 82.0, 34.0, 8.2, False)
        return {
            "id": 0,
            "weather_record_id": None,
            "risk_score": rec_info["risk_score"],
            "risk_level": rec_info["risk_level"],
            "sensitivity": rec_info["sensitivity"],
            "reason": rec_info["reason"],
            "recommended_action": rec_info["recommended_action"],
            "risk_factors": rec_info["risk_factors"],
            "applied": False,
            "applied_at": None,
            "created_at": datetime.utcnow()
        }
    
    # Calculate risk factors for stored record
    if rec.weather_record:
        w = rec.weather_record
        rec_info = generate_recommendation(w.temperature, w.humidity, w.wind_speed, w.rainfall, w.storm_status)
        risk_factors = rec_info["risk_factors"]
    else:
        risk_factors = None

    return {
        "id": rec.id,
        "weather_record_id": rec.weather_record_id,
        "risk_score": rec.risk_score,
        "risk_level": rec.risk_level,
        "sensitivity": rec.sensitivity,
        "reason": rec.reason,
        "recommended_action": rec.recommended_action,
        "risk_factors": risk_factors,
        "applied": rec.applied,
        "applied_at": rec.applied_at,
        "created_at": rec.created_at
    }

@router.post("/recommend", response_model=CalibrationAPIResponse)
def recommend_calibration(
    payload: CalibrationRequest,
    db: Session = Depends(get_db)
):
    rec_info = generate_recommendation(
        temperature=payload.temperature,
        humidity=payload.humidity,
        wind_speed=payload.wind_speed,
        rainfall=payload.rainfall,
        storm=payload.storm
    )

    # Save to history
    rec_record = CalibrationRecommendation(
        risk_score=rec_info["risk_score"],
        risk_level=rec_info["risk_level"],
        sensitivity=rec_info["sensitivity"],
        reason=rec_info["reason"],
        recommended_action=rec_info["recommended_action"]
    )
    db.add(rec_record)
    db.commit()

    return {
        "success": True,
        "data": rec_info
    }

@router.get("/history", response_model=List[CalibrationRecommendationResponse])
def get_calibration_history(
    risk_level: Optional[str] = Query(None),
    sensitivity: Optional[str] = Query(None),
    limit: int = Query(50, ge=1, le=500),
    db: Session = Depends(get_db)
):
    query = db.query(CalibrationRecommendation).order_by(CalibrationRecommendation.created_at.desc())
    
    if risk_level:
        query = query.filter(CalibrationRecommendation.risk_level == risk_level.upper())
    if sensitivity:
        query = query.filter(CalibrationRecommendation.sensitivity == sensitivity.upper())
        
    records = query.limit(limit).all()
    
    results = []
    for rec in records:
        results.append({
            "id": rec.id,
            "weather_record_id": rec.weather_record_id,
            "risk_score": rec.risk_score,
            "risk_level": rec.risk_level,
            "sensitivity": rec.sensitivity,
            "reason": rec.reason,
            "recommended_action": rec.recommended_action,
            "risk_factors": None,
            "applied": rec.applied,
            "applied_at": rec.applied_at,
            "created_at": rec.created_at
        })
    return results

@router.post("/{recommendation_id}/apply")
def apply_recommendation(
    recommendation_id: int,
    db: Session = Depends(get_db)
):
    rec = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.id == recommendation_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Recommendation not found")
    
    rec.applied = True
    rec.applied_at = datetime.utcnow()
    db.commit()
    
    return {
        "success": True,
        "message": "Calibration recommendation applied successfully.",
        "applied_at": rec.applied_at
    }
