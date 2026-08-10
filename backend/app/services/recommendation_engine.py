from app.services.risk_engine import calculate_environmental_risk

def generate_recommendation(
    temperature: float, 
    humidity: float, 
    wind_speed: float, 
    rainfall: float, 
    storm: bool
) -> dict:
    # First, calculate environmental risk
    risk_info = calculate_environmental_risk(temperature, humidity, wind_speed, rainfall, storm)
    risk_score = risk_info["risk_score"]
    risk_level = risk_info["risk_level"]
    risk_factors = risk_info["risk_factors"]

    # Rule-Based Logic with Priority Overrides
    if storm:
        sensitivity = "LOW"
        reason = "Severe storm conditions detected with electrical, wind, and severe atmospheric turbulence."
        recommended_action = "Reduce sensor sensitivity to LOW and rely on auxiliary video surveillance to prevent storm-induced false alarms."
    elif wind_speed > 30.0 and rainfall > 7.5:
        sensitivity = "LOW"
        reason = "High wind (>30 km/h) and heavy rainfall (>7.5 mm) detected simultaneously, generating strong fence vibration and acoustic noise."
        recommended_action = "Lower sensor sensitivity to LOW and closely monitor perimeter zone video feeds."
    elif wind_speed > 30.0:
        sensitivity = "LOW"
        reason = "Strong wind gusts (>30 km/h) detected. Environmental wind movement may increase sensor noise and fence vibration, increasing the possibility of false alarms."
        recommended_action = "Reduce sensor sensitivity to LOW and verify perimeter mechanical stability."
    elif rainfall > 7.5:
        sensitivity = "MEDIUM"
        reason = "Heavy rainfall (>7.5 mm) detected. Water impact droplets and acoustic interference may cause elevated sensor baseline readings."
        recommended_action = "Adjust sensor sensitivity to MEDIUM to filter rain impact noise while keeping security active."
    elif risk_score > 30:
        sensitivity = "MEDIUM"
        reason = "Moderate environmental conditions (elevated wind, humidity, or temperature) detected, introducing subtle environmental baseline noise."
        recommended_action = "Set sensor sensitivity to MEDIUM to balance perimeter detection against ambient environmental noise."
    else:
        sensitivity = "HIGH"
        reason = "Normal environmental conditions. Minimal wind, rain, and atmospheric disturbance detected."
        recommended_action = "Maintain HIGH sensor sensitivity for maximum intrusion detection accuracy across all perimeter zones."

    return {
        "risk_score": risk_score,
        "risk_level": risk_level,
        "sensitivity": sensitivity,
        "reason": reason,
        "recommended_action": recommended_action,
        "risk_factors": risk_factors
    }
