from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class WeatherRecord(Base):
    __tablename__ = "weather_records"

    id = Column(Integer, primary_key=True, index=True)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    wind_speed = Column(Float, nullable=False)
    rainfall = Column(Float, nullable=False)
    weather_code = Column(Integer, nullable=False, default=0)
    weather_description = Column(String, nullable=False, default="Clear")
    storm_status = Column(Boolean, nullable=False, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    recommendations = relationship("CalibrationRecommendation", back_populates="weather_record", cascade="all, delete-orphan")

class CalibrationRecommendation(Base):
    __tablename__ = "calibration_recommendations"

    id = Column(Integer, primary_key=True, index=True)
    weather_record_id = Column(Integer, ForeignKey("weather_records.id", ondelete="SET NULL"), nullable=True)
    risk_score = Column(Integer, nullable=False)
    risk_level = Column(String, nullable=False)
    sensitivity = Column(String, nullable=False)
    reason = Column(String, nullable=False)
    recommended_action = Column(String, nullable=False)
    applied = Column(Boolean, default=False)
    applied_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    weather_record = relationship("WeatherRecord", back_populates="recommendations")
