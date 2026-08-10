import React from 'react';
import { FiCloud, FiMapPin, FiActivity } from 'react-icons/fi';
import StatusBadge from '../Common/StatusBadge';

const WeatherStatus = ({ weather, locationName, isLive }) => {
  if (!weather) return null;

  return (
    <div className="glass-card" style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem 1.25rem',
      gap: '1rem',
      flexWrap: 'wrap'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div style={{
          fontSize: '1.8rem',
          color: 'var(--accent-cyan)',
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          padding: '0.6rem',
          borderRadius: '10px'
        }}>
          <FiCloud />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'white' }}>
              {weather.weather_description || 'Clear Sky'}
            </h3>
            <StatusBadge 
              level={weather.storm_status ? 'HIGH' : weather.wind_speed > 30 || weather.rainfall > 7.5 ? 'MEDIUM' : 'LOW'} 
              text={weather.storm_status ? 'STORM' : 'LIVE FEED'} 
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <FiMapPin style={{ color: 'var(--accent-cyan)' }} /> {locationName} ({weather.latitude}°N, {weather.longitude}°E)
            </span>
            <span>•</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <FiActivity /> Source: {isLive ? 'Open-Meteo Weather API' : 'Demo Simulation Engine'}
            </span>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Condition Rating
        </div>
        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>
          WMO Code {weather.weather_code}
        </div>
      </div>
    </div>
  );
};

export default WeatherStatus;
