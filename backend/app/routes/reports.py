from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.schemas import ReportSummaryResponse
from app.services.analytics_service import get_report_summary_data

router = APIRouter(prefix="/reports", tags=["Reports"])

@router.get("/summary", response_model=ReportSummaryResponse)
def get_reports_summary(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    return get_report_summary_data(db, start_date=start_date, end_date=end_date)
