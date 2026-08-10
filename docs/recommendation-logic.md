# VIGIL PIDS — Environmental Risk & Calibration Logic

## Risk Score Formula
Weights:
- Wind Speed: **30%**
- Rainfall: **25%**
- Storm Status: **25%**
- Relative Humidity: **10%**
- Temperature: **10%**

```text
risk_score = round(
    wind_factor * 0.30 +
    rain_factor * 0.25 +
    storm_factor * 0.25 +
    humidity_factor * 0.10 +
    temp_factor * 0.10
)
```

## Threshold Ranges
- **0 - 30**: LOW Risk -> HIGH Sensor Sensitivity
- **31 - 60**: MEDIUM Risk -> MEDIUM Sensor Sensitivity
- **61 - 100**: HIGH Risk -> LOW Sensor Sensitivity

## Priority Rule Overrides
1. **Active Storm**: Mandatory LOW Sensitivity.
2. **High Wind (>30 km/h) + Heavy Rain (>7.5 mm)**: Mandatory LOW Sensitivity.
3. **High Wind (>30 km/h)**: Mandatory LOW Sensitivity due to mechanical fence vibration.
4. **Heavy Rain (>7.5 mm)**: MEDIUM Sensitivity due to acoustic water impact noise.
5. **Normal Weather**: HIGH Sensitivity to maximize detection capabilities.
