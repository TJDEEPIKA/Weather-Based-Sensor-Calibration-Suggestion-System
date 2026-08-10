import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "Vigil PIDS Weather Calibration API"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./vigil_pids.db")
    OPEN_METEO_BASE_URL: str = os.getenv("OPEN_METEO_BASE_URL", "https://api.open-meteo.com/v1/forecast")
    
    DEFAULT_LATITUDE: float = float(os.getenv("DEFAULT_LATITUDE", "13.0827"))
    DEFAULT_LONGITUDE: float = float(os.getenv("DEFAULT_LONGITUDE", "80.2707"))
    
    CORS_ORIGINS: list[str] = os.getenv(
        "CORS_ORIGINS", 
        "http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173,http://localhost:4173"
    ).split(",")

settings = Settings()
