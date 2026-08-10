# VIGIL PIDS — Video Demonstration Script (3-5 Minutes)

**Target Duration**: 3:30 Minutes
**Speaker**: Lead Software Engineer / Solution Architect

---

## Timeline & Scene Sequence

### Scene 1: Introduction & Problem Context (0:00 - 0:35)
- **Visual**: Screen recording showing VIGIL PIDS Dashboard with Dark SOC Industrial Theme.
- **Narration**: "Hello everyone! Today we are presenting VIGIL PIDS — a Weather-Based Sensor Calibration Suggestion System. Perimeter Intrusion Detection Systems installed outdoors suffer from high rates of false intrusion alarms caused by severe weather like high wind, heavy rain, and thunderstorms. When wind causes fence vibrations, operators receive nuisance alarms that cause alarm fatigue. VIGIL PIDS solves this by analyzing live weather conditions and suggesting real-time sensor sensitivity calibrations."

---

### Scene 2: Live Weather & Risk Engine (0:35 - 1:15)
- **Visual**: Hovering over Weather Cards (Temp, Humidity, Wind Speed, Rainfall, Storm Status) and Environmental Risk Gauge.
- **Narration**: "Here on our main SOC dashboard, VIGIL fetches live weather data from Open-Meteo API. Currently, for Chennai perimeter Zone 1, our risk engine normalizes wind, rain, humidity, temperature, and storm status into a unified Environmental Risk Score of 78 out of 100, placing the environment in HIGH risk."

---

### Scene 3: Sensor Calibration Recommendation (1:15 - 1:55)
- **Visual**: Pointing out the RECOMMENDED SENSOR SENSITIVITY card, explaining the reason and clicking 'Apply Recommendation'.
- **Narration**: "Based on the high wind speed of 34 km/h and rainfall of 8.2 mm, the VIGIL recommendation engine automatically suggests reducing sensor sensitivity to LOW. It clearly explains the reason to the operator: 'Strong wind and heavy rainfall may cause movement and noise.' The operator simply clicks 'Apply Recommendation', updating the SOC status and logging the decision."

---

### Scene 4: Demo Mode & Scenario Testing (1:55 - 2:35)
- **Visual**: Clicking through Quick Demo Scenario buttons: Normal, High Wind, Heavy Rain, Storm, Combined.
- **Narration**: "VIGIL also includes a full Demo Mode for offline evaluation and training. Let's switch to 'NORMAL WEATHER' — notice how the risk drops to 18/100 and recommended sensitivity rises back to HIGH. Now let's trigger 'STORM' mode — the risk score immediately jumps to 95/100, setting sensitivity to LOW with a storm warning alert."

---

### Scene 5: Analytics & Exportable Reports (2:35 - 3:15)
- **Visual**: Navigating to Analytics page, scrolling through Recharts trend graphs, opening Reports page and clicking 'Download CSV'.
- **Narration**: "In the Analytics tab, security managers can review 48-hour trend graphs for wind, rain, temperature, and risk distributions. The Reports page aggregates executive summary statistics and allows instant CSV downloads for false alarm audit compliance."

---

### Scene 6: Conclusion & Future Scope (3:15 - 3:30)
- **Visual**: Returning to Dashboard and showing green Backend System Online status.
- **Narration**: "VIGIL PIDS empowers security operators to proactively eliminate weather false alarms while keeping intruder detection active. Thank you for watching!"
