import React, { useState, useEffect } from 'react';
import { 
  FiSettings, 
  FiSave, 
  FiMapPin, 
  FiClock, 
  FiSliders, 
  FiBell,
  FiCheckCircle 
} from 'react-icons/fi';
import { useWeather } from '../context/WeatherContext';
import { geocodeCity } from '../services/api';

const Settings = () => {
  const { 
    location, 
    updateLocationSettings, 
    refreshInterval, 
    updateRefreshInterval,
    isLiveMode,
    toggleMode,
    addNotification
  } = useWeather();

  const [locState, setLocState] = useState({ ...location });
  const [intervalState, setIntervalState] = useState(refreshInterval);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setLocState({ ...location });
  }, [location]);

  // Configurable thresholds stored locally
  const [thresholds, setThresholds] = useState(() => {
    const saved = localStorage.getItem('vigil_thresholds');
    return saved ? JSON.parse(saved) : {
      windLow: 15,
      windHigh: 30,
      rainLow: 2.5,
      rainHigh: 7.5,
      humidityHigh: 80
    };
  });

  const handleSave = async (e) => {
    e.preventDefault();

    let resolvedLocation = {
      name: locState.name.trim(),
      latitude: parseFloat(locState.latitude),
      longitude: parseFloat(locState.longitude)
    };

    if (resolvedLocation.name && (
      Number.isNaN(resolvedLocation.latitude) ||
      Number.isNaN(resolvedLocation.longitude) ||
      resolvedLocation.name !== location.name
    )) {
      try {
        const geocoded = await geocodeCity(resolvedLocation.name);
        resolvedLocation = {
          name: geocoded.name,
          latitude: geocoded.latitude,
          longitude: geocoded.longitude
        };
      } catch (err) {
        console.warn('City geocode lookup failed, using entered coordinates:', err.message);
      }
    }

    updateLocationSettings(resolvedLocation);
    updateRefreshInterval(Number(intervalState));
    localStorage.setItem('vigil_thresholds', JSON.stringify(thresholds));

    setIsSaved(true);
    addNotification('success', 'Settings Saved', 'System configuration updated successfully.');
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', maxWidth: '800px' }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0, fontWeight: 700 }}>
          SYSTEM & SENSOR CONFIGURATION
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
          Manage perimeter coordinates, weather refresh rates, and risk evaluation parameters
        </p>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Location Settings */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FiMapPin style={{ color: 'var(--accent-cyan)', fontSize: '1.1rem' }} />
            <h3 style={{ margin: 0, fontSize: '0.95rem', color: 'white' }}>PERIMETER LOCATION SETTINGS</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Location Label
              </label>
              <input 
                type="text"
                className="form-input"
                value={locState.name}
                onChange={(e) => setLocState({ ...locState, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Latitude Degree
              </label>
              <input 
                type="number"
                step="any"
                className="form-input"
                value={locState.latitude}
                onChange={(e) => setLocState({ ...locState, latitude: e.target.value })}
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Longitude Degree
              </label>
              <input 
                type="number"
                step="any"
                className="form-input"
                value={locState.longitude}
                onChange={(e) => setLocState({ ...locState, longitude: e.target.value })}
                required
              />
            </div>
          </div>
        </div>

        {/* Refresh & System Mode Settings */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FiClock style={{ color: 'var(--accent-blue)', fontSize: '1.1rem' }} />
            <h3 style={{ margin: 0, fontSize: '0.95rem', color: 'white' }}>AUTO-REFRESH & OPERATIONAL MODE</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Weather Polling Interval
              </label>
              <select 
                className="form-select"
                value={intervalState}
                onChange={(e) => setIntervalState(Number(e.target.value))}
              >
                <option value={1}>1 minute</option>
                <option value={5}>5 minutes (Default)</option>
                <option value={10}>10 minutes</option>
                <option value={30}>30 minutes</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Default System Mode
              </label>
              <select 
                className="form-select"
                value={isLiveMode ? 'live' : 'demo'}
                onChange={(e) => toggleMode(e.target.value)}
              >
                <option value="live">LIVE Open-Meteo API</option>
                <option value="demo">DEMO Scenario Engine</option>
              </select>
            </div>
          </div>
        </div>

        {/* Environmental Thresholds */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <FiSliders style={{ color: '#10b981', fontSize: '1.1rem' }} />
            <h3 style={{ margin: 0, fontSize: '0.95rem', color: 'white' }}>ENVIRONMENTAL RISK THRESHOLDS</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Wind High Threshold (km/h)
              </label>
              <input 
                type="number"
                className="form-input"
                value={thresholds.windHigh}
                onChange={(e) => setThresholds({ ...thresholds, windHigh: Number(e.target.value) })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Rain High Threshold (mm)
              </label>
              <input 
                type="number"
                step="0.1"
                className="form-input"
                value={thresholds.rainHigh}
                onChange={(e) => setThresholds({ ...thresholds, rainHigh: Number(e.target.value) })}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Humidity High Threshold (%)
              </label>
              <input 
                type="number"
                className="form-input"
                value={thresholds.humidityHigh}
                onChange={(e) => setThresholds({ ...thresholds, humidityHigh: Number(e.target.value) })}
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', alignItems: 'center' }}>
          {isSaved && (
            <span style={{ color: '#10b981', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              <FiCheckCircle /> Settings Saved!
            </span>
          )}
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.75rem' }}>
            <FiSave /> Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
