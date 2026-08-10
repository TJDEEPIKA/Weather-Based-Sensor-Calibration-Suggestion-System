import httpx
from datetime import datetime
from app.config import settings
from app.utils.weather_codes import parse_weather_code

async def fetch_open_meteo_weather(latitude: float, longitude: float) -> dict:
    url = settings.OPEN_METEO_BASE_URL
    params = {
        "latitude": latitude,
        "longitude": longitude,
        "current": "temperature_2m,relative_humidity_2m,precipitation,rain,weather_code,wind_speed_10m"
    }

    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            response = await client.get(url, params=params)
            response.raise_for_status()
            data = response.json()

            current = data.get("current", {})
            temp = float(current.get("temperature_2m", 28.0))
            humidity = float(current.get("relative_humidity_2m", 60.0))
            wind_speed = float(current.get("wind_speed_10m", 10.0))
            rainfall = float(current.get("precipitation", current.get("rain", 0.0)))
            weather_code = int(current.get("weather_code", 0))

            parsed = parse_weather_code(weather_code)

            return {
                "latitude": latitude,
                "longitude": longitude,
                "timestamp": datetime.utcnow(),
                "temperature": temp,
                "humidity": humidity,
                "wind_speed": wind_speed,
                "rainfall": rainfall,
                "weather_code": weather_code,
                "weather_description": parsed["description"],
                "storm_status": parsed["is_storm"],
                "is_fallback": False
            }
    except Exception as e:
        # Graceful fallback if Open-Meteo is unavailable
        return {
            "latitude": latitude,
            "longitude": longitude,
            "timestamp": datetime.utcnow(),
            "temperature": 28.4,
            "humidity": 82.0,
            "wind_speed": 34.0,
            "rainfall": 8.2,
            "weather_code": 63,
            "weather_description": "Moderate rain (Service Fallback)",
            "storm_status": False,
            "is_fallback": True,
            "error_detail": str(e)
        }
