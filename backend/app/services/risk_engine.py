def calculate_wind_factor(wind_speed: float) -> int:
    if wind_speed <= 15.0:
        return int((wind_speed / 15.0) * 30.0)
    elif wind_speed <= 30.0:
        return int(30.0 + ((wind_speed - 15.0) / 15.0) * 30.0)
    else:
        score = 60.0 + ((wind_speed - 30.0) / 30.0) * 40.0
        return int(min(100.0, score))

def calculate_rain_factor(rainfall: float) -> int:
    if rainfall <= 2.5:
        return int((rainfall / 2.5) * 30.0) if rainfall > 0 else 0
    elif rainfall <= 7.5:
        return int(30.0 + ((rainfall - 2.5) / 5.0) * 30.0)
    else:
        score = 60.0 + ((rainfall - 7.5) / 12.5) * 40.0
        return int(min(100.0, score))

def calculate_humidity_factor(humidity: float) -> int:
    if humidity < 60.0:
        return int((humidity / 60.0) * 30.0)
    elif humidity <= 80.0:
        return int(30.0 + ((humidity - 60.0) / 20.0) * 30.0)
    else:
        score = 60.0 + ((humidity - 80.0) / 20.0) * 40.0
        return int(min(100.0, score))

def calculate_temp_factor(temperature: float) -> int:
    if 15.0 <= temperature <= 32.0:
        return 20
    elif 5.0 <= temperature < 15.0 or 32.0 < temperature <= 40.0:
        return 50
    else:
        return 90

def calculate_environmental_risk(
    temperature: float, 
    humidity: float, 
    wind_speed: float, 
    rainfall: float, 
    storm: bool
) -> dict:
    wind_f = calculate_wind_factor(wind_speed)
    rain_f = calculate_rain_factor(rainfall)
    humidity_f = calculate_humidity_factor(humidity)
    temp_f = calculate_temp_factor(temperature)
    storm_f = 100 if storm else 0

    raw_score = (
        wind_f * 0.30 +
        rain_f * 0.25 +
        storm_f * 0.25 +
        humidity_f * 0.10 +
        temp_f * 0.10
    )

    # Force minimum threshold for severe weather
    if storm:
        raw_score = max(raw_score, 88.0)
    elif wind_speed > 30.0:
        raw_score = max(raw_score, 68.0)
    elif rainfall > 7.5:
        raw_score = max(raw_score, 65.0)

    risk_score = max(0, min(100, int(round(raw_score))))

    if risk_score <= 30:
        risk_level = "LOW"
    elif risk_score <= 60:
        risk_level = "MEDIUM"
    else:
        risk_level = "HIGH"

    # Identify primary risk factor
    factors = {
        "High Wind": wind_f,
        "Heavy Rainfall": rain_f,
        "Storm Activity": storm_f,
        "High Humidity": humidity_f,
        "Temperature Shift": temp_f
    }
    primary_factor = max(factors, key=factors.get)
    if factors[primary_factor] == 0:
        primary_factor = "None (Normal Weather)"

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "risk_factors": {
            "wind_factor": wind_f,
            "rain_factor": rain_f,
            "humidity_factor": humidity_f,
            "storm_factor": storm_f,
            "temp_factor": temp_f,
            "primary_factor": primary_factor
        }
    }
