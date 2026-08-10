import React from 'react';
import { 
  FiZap, 
  FiWind, 
  FiCloudRain, 
  FiSun, 
  FiActivity,
  FiSliders
} from 'react-icons/fi';
import { useWeather as useWeatherHook } from '../context/WeatherContext';
import WeatherOverview from '../components/Weather/WeatherOverview';
import WeatherStatus from '../components/Weather/WeatherStatus';
import RiskCard from '../components/Risk/RiskCard';
import CalibrationCard from '../components/Calibration/CalibrationCard';
import Loading from '../components/Common/Loading';
import ErrorMessage from '../components/Common/ErrorMessage';

const Dashboard = () => {
  const { 
    weatherData, 
    calibrationData, 
    location, 
    isLiveMode, 
    demoScenario, 
    selectDemoScenario,
    isLoading,
    error,
    refreshData
  } = useWeatherHook();

  const scenarios = [
    { key: 'normal', label: 'NORMAL WEATHER', icon: <FiSun />, desc: 'Calm & clear' },
    { key: 'high_wind', label: 'HIGH WIND', icon: <FiWind />, desc: 'Gusts >30 km/h' },
    { key: 'heavy_rain', label: 'HEAVY RAIN', icon: <FiCloudRain />, desc: 'Rainfall >7.5 mm' },
    { key: 'storm', label: 'STORM', icon: <FiZap />, desc: 'Active thunderstorm' },
    { key: 'high_wind_heavy_rain', label: 'WIND + RAIN', icon: <FiActivity />, desc: 'Combined severe' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Demo Quick Scenario Bar */}
      <div className="glass-card" style={{ padding: '0.85rem 1.25rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.65rem',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
            <FiSliders />
            <span>QUICK SIMULATION SCENARIO SELECTOR</span>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
            Mode: {isLiveMode ? 'LIVE WEATHER (Click scenario to simulate)' : 'DEMO MODE ACTIVE'}
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '0.65rem'
        }}>
          {scenarios.map((sc) => {
            const isSelected = !isLiveMode && demoScenario === sc.key;
            return (
              <button
                key={sc.key}
                onClick={() => selectDemoScenario(sc.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--border-radius-md)',
                  backgroundColor: isSelected ? 'rgba(37, 99, 235, 0.25)' : 'rgba(255, 255, 255, 0.03)',
                  border: isSelected ? '1px solid #3b82f6' : '1px solid var(--bg-card-border)',
                  color: isSelected ? 'white' : 'var(--text-muted)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ fontSize: '1.1rem', color: isSelected ? 'var(--accent-cyan)' : 'var(--text-dim)' }}>
                  {sc.icon}
                </div>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.04em' }}>{sc.label}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>{sc.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {error && <ErrorMessage message={error} onRetry={refreshData} />}

      {isLoading && !weatherData ? (
        <Loading message="Fetching Open-Meteo live weather & computing environmental risk..." />
      ) : (
        <>
          {/* Weather Status Header */}
          <WeatherStatus weather={weatherData} locationName={location.name} isLive={isLiveMode} />

          {/* Primary Cards Grid: Risk & Recommendation */}
          <div className="dashboard-grid">
            <div className="col-span-6 col-span-12-lg" style={{ gridColumn: 'span 6' }}>
              <RiskCard calibration={calibrationData} />
            </div>
            <div className="col-span-6 col-span-12-lg" style={{ gridColumn: 'span 6' }}>
              <CalibrationCard calibration={calibrationData} />
            </div>
          </div>

          {/* Detailed Weather Overview Cards */}
          <div>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
              REAL-TIME ENVIRONMENTAL MEASUREMENTS
            </h3>
            <WeatherOverview weather={weatherData} />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
