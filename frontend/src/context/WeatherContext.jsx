import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  getCurrentWeather, 
  generateDemoScenario, 
  healthCheck,
  applyRecommendation 
} from '../services/api';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [isLiveMode, setIsLiveMode] = useState(() => {
    return localStorage.getItem('vigil_mode') !== 'demo';
  });

  const [demoScenario, setDemoScenarioState] = useState('normal');

  const [location, setLocation] = useState(() => {
    const saved = localStorage.getItem('vigil_location');
    return saved ? JSON.parse(saved) : {
      name: "Chennai, Tamil Nadu",
      latitude: 13.0827,
      longitude: 80.2707
    };
  });

  const [refreshInterval, setRefreshInterval] = useState(() => {
    return Number(localStorage.getItem('vigil_refresh_interval')) || 5;
  });

  const [weatherData, setWeatherData] = useState(null);
  const [calibrationData, setCalibrationData] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState({ status: 'checking', service: 'Checking backend...' });

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      timestamp: new Date().toISOString(),
      type: 'info',
      title: 'VIGIL PIDS Initialized',
      message: 'System monitoring online. Baseline calibration active.'
    }
  ]);

  // Check health on mount
  useEffect(() => {
    healthCheck().then(status => setBackendStatus(status));
  }, []);

  const addNotification = (type, title, message) => {
    const newNotif = {
      id: Date.now() + Math.random(),
      timestamp: new Date().toISOString(),
      type,
      title,
      message,
      read: false
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 25)]);
  };

  const loadData = useCallback(async (nextLocation = location, nextMode = isLiveMode, nextScenario = demoScenario) => {
    setIsLoading(true);
    setError(null);
    try {
      let result;
      if (nextMode) {
        result = await getCurrentWeather(nextLocation.latitude, nextLocation.longitude);
      } else {
        result = await generateDemoScenario(nextScenario);
      }

      if (result && result.weather && result.calibration) {
        setWeatherData(result.weather);
        setCalibrationData(result.calibration);
        setLastUpdated(new Date());

        // Check for triggers for notification
        const c = result.calibration;
        const w = result.weather;

        if (c.risk_level === 'HIGH') {
          addNotification('critical', 'High Environmental Risk Detected', `Risk score reached ${c.risk_score}/100. ${c.reason}`);
        } else if (w.wind_speed > 30) {
          addNotification('warning', 'High Wind Alert', `Wind speed measured at ${w.wind_speed} km/h. Recommended sensitivity: LOW.`);
        } else if (w.rainfall > 7.5) {
          addNotification('warning', 'Heavy Rain Alert', `Rainfall measured at ${w.rainfall} mm. Recommended sensitivity: MEDIUM.`);
        } else if (w.storm_status) {
          addNotification('critical', 'Thunderstorm Active', `Severe storm weather detected. Recommended sensitivity: LOW.`);
        }
      } else {
        throw new Error("Invalid data format received from API");
      }
    } catch (err) {
      console.error("Error loading weather data:", err);
      setError(err.message || "Failed to load live weather.");
    } finally {
      setIsLoading(false);
    }
  }, [isLiveMode, demoScenario, location]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto Refresh Interval
  useEffect(() => {
    if (!refreshInterval || refreshInterval <= 0) return;
    const intervalMs = refreshInterval * 60 * 1000;
    const timer = setInterval(() => {
      loadData();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [refreshInterval, loadData]);

  const toggleMode = (mode) => {
    const isLive = mode === 'live';
    setIsLiveMode(isLive);
    localStorage.setItem('vigil_mode', isLive ? 'live' : 'demo');
    addNotification('info', 'System Mode Changed', `Switched to ${isLive ? 'LIVE Open-Meteo Weather' : 'DEMO Simulation Mode'}.`);
  };

  const selectDemoScenario = (scenarioKey) => {
    setIsLiveMode(false);
    localStorage.setItem('vigil_mode', 'demo');
    setDemoScenarioState(scenarioKey);
    addNotification('info', 'Demo Scenario Applied', `Triggered scenario: ${scenarioKey.replace('_', ' ').toUpperCase()}`);
  };

  const updateLocationSettings = (newLoc) => {
    const nextLocation = {
      ...newLoc,
      latitude: Number(newLoc.latitude),
      longitude: Number(newLoc.longitude)
    };

    setLocation(nextLocation);
    localStorage.setItem('vigil_location', JSON.stringify(nextLocation));
    addNotification('info', 'Location Updated', `Monitoring location set to ${nextLocation.name} (${nextLocation.latitude}, ${nextLocation.longitude})`);

    if (isLiveMode) {
      loadData(nextLocation, true, demoScenario);
    }
  };

  const updateRefreshInterval = (minutes) => {
    setRefreshInterval(minutes);
    localStorage.setItem('vigil_refresh_interval', String(minutes));
  };

  const applyCurrentRecommendation = async () => {
    if (!calibrationData) return;
    try {
      await applyRecommendation(calibrationData.id);
      setCalibrationData(prev => ({ ...prev, applied: true, applied_at: new Date().toISOString() }));
      addNotification('success', 'Recommendation Applied', `Calibration updated: Sensitivity set to ${calibrationData.sensitivity}.`);
      return true;
    } catch (err) {
      addNotification('critical', 'Application Failed', err.message);
      return false;
    }
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <WeatherContext.Provider value={{
      isLiveMode,
      toggleMode,
      demoScenario,
      selectDemoScenario,
      location,
      updateLocationSettings,
      refreshInterval,
      updateRefreshInterval,
      weatherData,
      calibrationData,
      lastUpdated,
      isLoading,
      error,
      backendStatus,
      notifications,
      addNotification,
      clearNotifications,
      dismissNotification,
      refreshData: loadData,
      applyCurrentRecommendation
    }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => useContext(WeatherContext);
