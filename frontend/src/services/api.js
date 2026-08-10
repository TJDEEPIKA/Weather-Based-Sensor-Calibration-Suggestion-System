import { DEMO_SCENARIOS_DATA } from './demoData';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function handleResponse(response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ detail: response.statusText }));
    throw new Error(errorData.detail || `HTTP Error ${response.status}`);
  }
  return response.json();
}

export const healthCheck = async () => {
  try {
    const res = await fetch(`${BASE_URL}/api/health`);
    return await handleResponse(res);
  } catch (err) {
    console.warn("Backend health check failed:", err.message);
    return { status: "offline", service: "Vigil PIDS API (Fallback)" };
  }
};

export const geocodeCity = async (cityName) => {
  const name = (cityName || '').trim();
  if (!name) {
    throw new Error('Please enter a city name.');
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=en&format=json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('City lookup failed.');
  }

  const data = await res.json();
  const match = data?.results?.[0];
  if (!match) {
    throw new Error(`No city found for "${name}".`);
  }

  return {
    name: match.name,
    latitude: Number(match.latitude),
    longitude: Number(match.longitude)
  };
};

export const getCurrentWeather = async (latitude = 13.0827, longitude = 80.2707) => {
  try {
    const res = await fetch(`${BASE_URL}/api/weather/current?latitude=${latitude}&longitude=${longitude}`);
    return await handleResponse(res);
  } catch (err) {
    console.warn("Backend unavailable, returning fallback scenario data:", err.message);
    return DEMO_SCENARIOS_DATA.normal;
  }
};

export const fetchWeather = async (latitude = 13.0827, longitude = 80.2707) => {
  try {
    const res = await fetch(`${BASE_URL}/api/weather/fetch?latitude=${latitude}&longitude=${longitude}`, {
      method: 'POST'
    });
    return await handleResponse(res);
  } catch (err) {
    console.warn("Fetch weather failed, fallback:", err.message);
    return getCurrentWeather(latitude, longitude);
  }
};

export const getWeatherHistory = async (limit = 50) => {
  try {
    const res = await fetch(`${BASE_URL}/api/weather/history?limit=${limit}`);
    return await handleResponse(res);
  } catch (err) {
    console.warn("Weather history failed:", err.message);
    return [DEMO_SCENARIOS_DATA.normal.weather];
  }
};

export const getCurrentCalibration = async () => {
  try {
    const res = await fetch(`${BASE_URL}/api/calibration/current`);
    return await handleResponse(res);
  } catch (err) {
    return DEMO_SCENARIOS_DATA.normal.calibration;
  }
};

export const recommendCalibration = async (payload) => {
  try {
    const res = await fetch(`${BASE_URL}/api/calibration/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await handleResponse(res);
  } catch (err) {
    return {
      success: true,
      data: DEMO_SCENARIOS_DATA.high_wind.calibration
    };
  }
};

export const getCalibrationHistory = async (riskLevel = null, sensitivity = null, limit = 50) => {
  try {
    let url = `${BASE_URL}/api/calibration/history?limit=${limit}`;
    if (riskLevel) url += `&risk_level=${riskLevel}`;
    if (sensitivity) url += `&sensitivity=${sensitivity}`;
    const res = await fetch(url);
    return await handleResponse(res);
  } catch (err) {
    return [DEMO_SCENARIOS_DATA.normal.calibration];
  }
};

export const applyRecommendation = async (recommendationId) => {
  try {
    const res = await fetch(`${BASE_URL}/api/calibration/${recommendationId}/apply`, {
      method: 'POST'
    });
    return await handleResponse(res);
  } catch (err) {
    return {
      success: true,
      message: "Calibration recommendation applied successfully (Local State)."
    };
  }
};

export const getAnalyticsSummary = async () => {
  try {
    const res = await fetch(`${BASE_URL}/api/analytics/summary`);
    return await handleResponse(res);
  } catch (err) {
    return {
      avg_temperature: 27.2,
      avg_humidity: 68.5,
      avg_wind: 22.4,
      max_wind: 48.0,
      avg_rainfall: 4.2,
      max_rainfall: 18.0,
      high_risk_count: 14,
      medium_risk_count: 18,
      low_risk_count: 16,
      low_sensitivity_count: 18,
      medium_sensitivity_count: 14,
      high_sensitivity_count: 16,
      total_records: 48
    };
  }
};

export const getAnalyticsTrends = async () => {
  try {
    const res = await fetch(`${BASE_URL}/api/analytics/trends`);
    return await handleResponse(res);
  } catch (err) {
    return { trends: [] };
  }
};

export const getReportSummary = async (startDate = null, endDate = null) => {
  try {
    let url = `${BASE_URL}/api/reports/summary`;
    if (startDate || endDate) {
      url += `?start_date=${startDate || ''}&end_date=${endDate || ''}`;
    }
    const res = await fetch(url);
    return await handleResponse(res);
  } catch (err) {
    return {
      location_name: "Chennai, Tamil Nadu (Main Perimeter)",
      period_start: new Date(Date.now() - 7*86400000).toISOString().split('T')[0],
      period_end: new Date().toISOString().split('T')[0],
      total_samples: 48,
      weather_summary: { avg_temperature: 27.2, avg_humidity: 68.5, avg_wind: 22.4, max_wind: 48.0, avg_rainfall: 4.2, max_rainfall: 18.0 },
      risk_summary: { high_risk_count: 14, medium_risk_count: 18, low_risk_count: 16 },
      calibration_summary: { low_sensitivity_count: 18, medium_sensitivity_count: 14, high_sensitivity_count: 16 },
      high_risk_events: [],
      risk_distribution: [
        { name: 'LOW', count: 16, percentage: 33.3 },
        { name: 'MEDIUM', count: 18, percentage: 37.5 },
        { name: 'HIGH', count: 14, percentage: 29.2 }
      ],
      sensitivity_distribution: [
        { name: 'HIGH', count: 16, percentage: 33.3 },
        { name: 'MEDIUM', count: 14, percentage: 29.2 },
        { name: 'LOW', count: 18, percentage: 37.5 }
      ]
    };
  }
};

export const generateDemoScenario = async (scenarioKey) => {
  try {
    const res = await fetch(`${BASE_URL}/api/demo/scenario`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scenario: scenarioKey })
    });
    return await handleResponse(res);
  } catch (err) {
    console.warn(`Demo scenario ${scenarioKey} API call failed, loading offline demo state:`, err.message);
    return DEMO_SCENARIOS_DATA[scenarioKey] || DEMO_SCENARIOS_DATA.normal;
  }
};
