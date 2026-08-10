from sqlalchemy.orm import Session
from sqlalchemy import func
from datetime import datetime, timedelta
from app.models import WeatherRecord, CalibrationRecommendation

def get_analytics_summary_data(db: Session) -> dict:
    total_records = db.query(WeatherRecord).count()

    if total_records == 0:
        return {
            "avg_temperature": 0.0,
            "avg_humidity": 0.0,
            "avg_wind": 0.0,
            "max_wind": 0.0,
            "avg_rainfall": 0.0,
            "max_rainfall": 0.0,
            "high_risk_count": 0,
            "medium_risk_count": 0,
            "low_risk_count": 0,
            "low_sensitivity_count": 0,
            "medium_sensitivity_count": 0,
            "high_sensitivity_count": 0,
            "total_records": 0
        }

    weather_stats = db.query(
        func.avg(WeatherRecord.temperature).label("avg_temp"),
        func.avg(WeatherRecord.humidity).label("avg_hum"),
        func.avg(WeatherRecord.wind_speed).label("avg_wind"),
        func.max(WeatherRecord.wind_speed).label("max_wind"),
        func.avg(WeatherRecord.rainfall).label("avg_rain"),
        func.max(WeatherRecord.rainfall).label("max_rain")
    ).first()

    high_risk = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.risk_level == "HIGH").count()
    med_risk = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.risk_level == "MEDIUM").count()
    low_risk = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.risk_level == "LOW").count()

    low_sens = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.sensitivity == "LOW").count()
    med_sens = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.sensitivity == "MEDIUM").count()
    high_sens = db.query(CalibrationRecommendation).filter(CalibrationRecommendation.sensitivity == "HIGH").count()

    return {
        "avg_temperature": round(float(weather_stats.avg_temp or 0.0), 1),
        "avg_humidity": round(float(weather_stats.avg_hum or 0.0), 1),
        "avg_wind": round(float(weather_stats.avg_wind or 0.0), 1),
        "max_wind": round(float(weather_stats.max_wind or 0.0), 1),
        "avg_rainfall": round(float(weather_stats.avg_rain or 0.0), 1),
        "max_rainfall": round(float(weather_stats.max_rain or 0.0), 1),
        "high_risk_count": high_risk,
        "medium_risk_count": med_risk,
        "low_risk_count": low_risk,
        "low_sensitivity_count": low_sens,
        "medium_sensitivity_count": med_sens,
        "high_sensitivity_count": high_sens,
        "total_records": total_records
    }

def get_analytics_trends_data(db: Session, limit: int = 50) -> list:
    records = (
        db.query(WeatherRecord, CalibrationRecommendation)
        .outerjoin(CalibrationRecommendation, WeatherRecord.id == CalibrationRecommendation.weather_record_id)
        .order_by(WeatherRecord.timestamp.asc())
        .limit(limit)
        .all()
    )

    trends = []
    for weather, rec in records:
        trends.append({
            "timestamp": weather.timestamp.strftime("%Y-%m-%d %H:%M"),
            "temperature": weather.temperature,
            "humidity": weather.humidity,
            "wind_speed": weather.wind_speed,
            "rainfall": rainfall if 'rainfall' in locals() else weather.rainfall,
            "risk_score": rec.risk_score if rec else 0,
            "risk_level": rec.risk_level if rec else "LOW",
            "sensitivity": rec.sensitivity if rec else "HIGH"
        })
    return trends

def get_report_summary_data(db: Session, start_date: str = None, end_date: str = None) -> dict:
    summary = get_analytics_summary_data(db)
    
    # High risk events list
    high_risk_recs = (
        db.query(CalibrationRecommendation, WeatherRecord)
        .join(WeatherRecord, CalibrationRecommendation.weather_record_id == WeatherRecord.id)
        .filter(CalibrationRecommendation.risk_level == "HIGH")
        .order_by(CalibrationRecommendation.created_at.desc())
        .limit(20)
        .all()
    )

    events = []
    for rec, weather in high_risk_recs:
        events.append({
            "id": rec.id,
            "timestamp": rec.created_at.strftime("%Y-%m-%d %H:%M:%S"),
            "risk_score": rec.risk_score,
            "sensitivity": rec.sensitivity,
            "reason": rec.reason,
            "recommended_action": rec.recommended_action,
            "wind_speed": weather.wind_speed,
            "rainfall": weather.rainfall,
            "temperature": weather.temperature,
            "humidity": weather.humidity,
            "storm_status": weather.storm_status
        })

    tot = max(1, summary["total_records"])
    risk_dist = [
        {"name": "LOW", "count": summary["low_risk_count"], "percentage": round((summary["low_risk_count"]/tot)*100, 1)},
        {"name": "MEDIUM", "count": summary["medium_risk_count"], "percentage": round((summary["medium_risk_count"]/tot)*100, 1)},
        {"name": "HIGH", "count": summary["high_risk_count"], "percentage": round((summary["high_risk_count"]/tot)*100, 1)}
    ]

    sens_dist = [
        {"name": "HIGH", "count": summary["high_sensitivity_count"], "percentage": round((summary["high_sensitivity_count"]/tot)*100, 1)},
        {"name": "MEDIUM", "count": summary["medium_sensitivity_count"], "percentage": round((summary["medium_sensitivity_count"]/tot)*100, 1)},
        {"name": "LOW", "count": summary["low_sensitivity_count"], "percentage": round((summary["low_sensitivity_count"]/tot)*100, 1)}
    ]

    return {
        "location_name": "Chennai, Tamil Nadu (Zone 1 - Main Perimeter)",
        "period_start": (datetime.utcnow() - timedelta(days=7)).strftime("%Y-%m-%d"),
        "period_end": datetime.utcnow().strftime("%Y-%m-%d"),
        "total_samples": summary["total_records"],
        "weather_summary": {
            "avg_temperature": summary["avg_temperature"],
            "avg_humidity": summary["avg_humidity"],
            "avg_wind": summary["avg_wind"],
            "max_wind": summary["max_wind"],
            "avg_rainfall": summary["avg_rainfall"],
            "max_rainfall": summary["max_rainfall"]
        },
        "risk_summary": {
            "high_risk_count": summary["high_risk_count"],
            "medium_risk_count": summary["medium_risk_count"],
            "low_risk_count": summary["low_risk_count"]
        },
        "calibration_summary": {
            "low_sensitivity_count": summary["low_sensitivity_count"],
            "medium_sensitivity_count": summary["medium_sensitivity_count"],
            "high_sensitivity_count": summary["high_sensitivity_count"]
        },
        "high_risk_events": events,
        "risk_distribution": risk_dist,
        "sensitivity_distribution": sens_dist
    }
