from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import AnalyticsSummaryResponse, AnalyticsTrendsResponse
from app.services.analytics_service import get_analytics_summary_data, get_analytics_trends_data

router = APIRouter(prefix="/analytics", tags=["Analytics"])

@router.get("/summary", response_model=AnalyticsSummaryResponse)
def get_analytics_summary(db: Session = Depends(get_db)):
    return get_analytics_summary_data(db)

@router.get("/trends", response_model=AnalyticsTrendsResponse)
def get_analytics_trends(db: Session = Depends(get_db)):
    trends = get_analytics_trends_data(db)
    return {"trends": trends}
