export const DEMO_SCENARIOS_DATA = {
  normal: {
    weather: {
      id: 1,
      latitude: 13.0827,
      longitude: 80.2707,
      temperature: 27.0,
      humidity: 55.0,
      wind_speed: 8.0,
      rainfall: 0.0,
      weather_code: 0,
      weather_description: "Clear Sky",
      storm_status: false,
      timestamp: new Date().toISOString()
    },
    calibration: {
      id: 1,
      risk_score: 18,
      risk_level: "LOW",
      sensitivity: "HIGH",
      reason: "Normal environmental conditions. Minimal wind, rain, and atmospheric disturbance detected.",
      recommended_action: "Maintain HIGH sensor sensitivity for maximum intrusion detection accuracy across all perimeter zones.",
      risk_factors: {
        wind_factor: 18,
        rain_factor: 0,
        humidity_factor: 30,
        storm_factor: 0,
        temp_factor: 15,
        primary_factor: "None (Normal Weather)"
      },
      applied: false,
      created_at: new Date().toISOString()
    }
  },
  high_wind: {
    weather: {
      id: 2,
      latitude: 13.0827,
      longitude: 80.2707,
      temperature: 29.0,
      humidity: 68.0,
      wind_speed: 38.0,
      rainfall: 0.0,
      weather_code: 3,
      weather_description: "High Wind Gusts",
      storm_status: false,
      timestamp: new Date().toISOString()
    },
    calibration: {
      id: 2,
      risk_score: 72,
      risk_level: "HIGH",
      sensitivity: "LOW",
      reason: "Strong wind gusts (>30 km/h) detected. Environmental wind movement may increase sensor noise and fence vibration, increasing the possibility of false alarms.",
      recommended_action: "Reduce sensor sensitivity to LOW and verify perimeter mechanical stability.",
      risk_factors: {
        wind_factor: 75,
        rain_factor: 0,
        humidity_factor: 45,
        storm_factor: 0,
        temp_factor: 15,
        primary_factor: "High Wind"
      },
      applied: false,
      created_at: new Date().toISOString()
    }
  },
  heavy_rain: {
    weather: {
      id: 3,
      latitude: 13.0827,
      longitude: 80.2707,
      temperature: 26.0,
      humidity: 88.0,
      wind_speed: 18.0,
      rainfall: 12.0,
      weather_code: 65,
      weather_description: "Heavy Rainfall",
      storm_status: false,
      timestamp: new Date().toISOString()
    },
    calibration: {
      id: 3,
      risk_score: 68,
      risk_level: "HIGH",
      sensitivity: "MEDIUM",
      reason: "Heavy rainfall (>7.5 mm) detected. Water impact droplets and acoustic interference may cause elevated sensor baseline readings.",
      recommended_action: "Adjust sensor sensitivity to MEDIUM to filter rain impact noise while keeping security active.",
      risk_factors: {
        wind_factor: 40,
        rain_factor: 78,
        humidity_factor: 80,
        storm_factor: 0,
        temp_factor: 15,
        primary_factor: "Heavy Rainfall"
      },
      applied: false,
      created_at: new Date().toISOString()
    }
  },
  storm: {
    weather: {
      id: 4,
      latitude: 13.0827,
      longitude: 80.2707,
      temperature: 25.0,
      humidity: 92.0,
      wind_speed: 45.0,
      rainfall: 15.0,
      weather_code: 95,
      weather_description: "Severe Thunderstorm",
      storm_status: true,
      timestamp: new Date().toISOString()
    },
    calibration: {
      id: 4,
      risk_score: 95,
      risk_level: "HIGH",
      sensitivity: "LOW",
      reason: "Severe storm conditions detected with electrical, wind, and severe atmospheric turbulence.",
      recommended_action: "Reduce sensor sensitivity to LOW and rely on auxiliary video surveillance to prevent storm-induced false alarms.",
      risk_factors: {
        wind_factor: 83,
        rain_factor: 86,
        humidity_factor: 86,
        storm_factor: 100,
        temp_factor: 15,
        primary_factor: "Storm Activity"
      },
      applied: false,
      created_at: new Date().toISOString()
    }
  },
  high_wind_heavy_rain: {
    weather: {
      id: 5,
      latitude: 13.0827,
      longitude: 80.2707,
      temperature: 24.0,
      humidity: 90.0,
      wind_speed: 42.0,
      rainfall: 15.0,
      weather_code: 82,
      weather_description: "Violent Rain & High Wind",
      storm_status: false,
      timestamp: new Date().toISOString()
    },
    calibration: {
      id: 5,
      risk_score: 90,
      risk_level: "HIGH",
      sensitivity: "LOW",
      reason: "High wind (>30 km/h) and heavy rainfall (>7.5 mm) detected simultaneously, generating strong fence vibration and acoustic noise.",
      recommended_action: "Lower sensor sensitivity to LOW and closely monitor perimeter zone video feeds.",
      risk_factors: {
        wind_factor: 80,
        rain_factor: 86,
        humidity_factor: 83,
        storm_factor: 0,
        temp_factor: 15,
        primary_factor: "High Wind"
      },
      applied: false,
      created_at: new Date().toISOString()
    }
  }
};
