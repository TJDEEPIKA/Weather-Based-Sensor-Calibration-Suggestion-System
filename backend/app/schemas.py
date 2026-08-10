from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field

class HealthResponse(BaseModel):
    status: str
    service: str

class WeatherData(BaseModel):
    latitude: float
    longitude: float
    timestamp: datetime
    temperature: float
    humidity: float
    wind_speed: float
    rainfall: float
    weather_code: int
    weather_description: str
    storm_status: bool

class WeatherResponse(WeatherData):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class RiskFactors(BaseModel):
    wind_factor: int
    rain_factor: int
    humidity_factor: int
    storm_factor: int
    temp_factor: int
    primary_factor: str

class RecommendationData(BaseModel):
    risk_score: int
    risk_level: str
    sensitivity: str
    reason: str
    recommended_action: str
    risk_factors: Optional[RiskFactors] = None
    applied: bool = False
    applied_at: Optional[datetime] = None

class CalibrationRecommendationResponse(RecommendationData):
    id: int
    weather_record_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True

class CurrentAnalysisResponse(BaseModel):
    weather: WeatherResponse
    calibration: CalibrationRecommendationResponse

class CalibrationRequest(BaseModel):
    temperature: float = Field(..., description="Temperature in °C")
    humidity: float = Field(..., description="Relative humidity in %")
    wind_speed: float = Field(..., description="Wind speed in km/h")
    rainfall: float = Field(..., description="Rainfall in mm")
    storm: bool = Field(False, description="Storm status")

class CalibrationResponseData(BaseModel):
    risk_score: int
    risk_level: str
    sensitivity: str
    reason: str
    recommended_action: str
    risk_factors: Optional[RiskFactors] = None

class CalibrationAPIResponse(BaseModel):
    success: bool
    data: CalibrationResponseData

class DemoScenarioRequest(BaseModel):
    scenario: str = Field(..., description="normal, high_wind, heavy_rain, storm, high_wind_heavy_rain")

class AnalyticsSummaryResponse(BaseModel):
    avg_temperature: float
    avg_humidity: float
    avg_wind: float
    max_wind: float
    avg_rainfall: float
    max_rainfall: float
    high_risk_count: int
    medium_risk_count: int
    low_risk_count: int
    low_sensitivity_count: int
    medium_sensitivity_count: int
    high_sensitivity_count: int
    total_records: int

class TrendPoint(BaseModel):
    timestamp: str
    temperature: float
    humidity: float
    wind_speed: float
    rainfall: float
    risk_score: int
    risk_level: str
    sensitivity: str

class AnalyticsTrendsResponse(BaseModel):
    trends: List[TrendPoint]

class DistributionItem(BaseModel):
    name: str
    count: int
    percentage: float

class ReportSummaryResponse(BaseModel):
    location_name: str
    period_start: str
    period_end: str
    total_samples: int
    weather_summary: Dict[str, Any]
    risk_summary: Dict[str, Any]
    calibration_summary: Dict[str, Any]
    high_risk_events: List[Dict[str, Any]]
    risk_distribution: List[DistributionItem]
    sensitivity_distribution: List[DistributionItem]
