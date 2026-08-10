import React, { useState, useEffect } from 'react';
import { 
  FiRefreshCw, 
  FiMapPin, 
  FiClock, 
  FiBell, 
  FiUser,
  FiZap,
  FiSliders
} from 'react-icons/fi';
import { useWeather } from '../../context/WeatherContext';
import { geocodeCity } from '../../services/api';
import NotificationPanel from '../Notifications/NotificationPanel';
import Modal from '../Common/Modal';

const Header = () => {
  const { 
    isLiveMode, 
    toggleMode, 
    location, 
    updateLocationSettings,
    lastUpdated, 
    refreshData, 
    isLoading,
    notifications,
    demoScenario,
    selectDemoScenario
  } = useWeather();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [locInput, setLocInput] = useState({ ...location });

  useEffect(() => {
    setLocInput({ ...location });
  }, [location]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSaveLocation = async (e) => {
    e.preventDefault();

    let resolvedLocation = {
      ...locInput,
      name: locInput.name.trim(),
      latitude: parseFloat(locInput.latitude),
      longitude: parseFloat(locInput.longitude)
    };

    if (resolvedLocation.name && (
      Number.isNaN(resolvedLocation.latitude) ||
      Number.isNaN(resolvedLocation.longitude) ||
      resolvedLocation.name !== location.name
    )) {
      try {
        const geocoded = await geocodeCity(resolvedLocation.name);
        resolvedLocation = {
          ...resolvedLocation,
          name: geocoded.name,
          latitude: geocoded.latitude,
          longitude: geocoded.longitude
        };
      } catch (err) {
        console.warn('City lookup failed, using entered coordinates:', err.message);
      }
    }

    updateLocationSettings(resolvedLocation);
    setShowLocationModal(false);
  };

  return (
    <header className="header">
      {/* Title & Subtitle */}
      <div>
        <h1 style={{ fontSize: '1.15rem', color: 'white', margin: 0, fontWeight: 700 }}>
          VIGIL PIDS
        </h1>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
          Perimeter Intrusion Detection & Weather Sensor Calibration System
        </p>
      </div>

      {/* Controls & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {/* Live / Demo Mode Toggle */}
        <div className="mode-toggle">
          <button 
            onClick={() => toggleMode('live')}
            className={`mode-toggle-btn ${isLiveMode ? 'active-live' : ''}`}
          >
            ● LIVE
          </button>
          <button 
            onClick={() => toggleMode('demo')}
            className={`mode-toggle-btn ${!isLiveMode ? 'active-demo' : ''}`}
          >
            <FiZap style={{ marginRight: '3px' }} /> DEMO
          </button>
        </div>

        {/* Location selector */}
        <button 
          onClick={() => setShowLocationModal(true)}
          className="btn btn-secondary btn-sm"
          title="Change location"
        >
          <FiMapPin style={{ color: 'var(--accent-cyan)' }} />
          <span>{location.name.split(',')[0]}</span>
        </button>

        {/* Last Updated */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          color: 'var(--text-dim)',
          fontFamily: 'var(--font-mono)'
        }}>
          <FiClock />
          <span>{lastUpdated ? lastUpdated.toLocaleTimeString() : '--:--:--'}</span>
        </div>

        {/* Refresh Button */}
        <button 
          onClick={refreshData}
          disabled={isLoading}
          className="btn btn-secondary btn-sm"
          title="Refresh Weather Data"
        >
          <FiRefreshCw style={{ animation: isLoading ? 'spin 1.2s linear infinite' : 'none' }} />
          <span>Refresh</span>
        </button>

        {/* Notifications Icon */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="btn btn-secondary btn-sm"
            style={{ position: 'relative', padding: '0.45rem 0.65rem' }}
          >
            <FiBell style={{ fontSize: '1rem' }} />
            {notifications.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: '#ef4444',
                color: 'white',
                fontSize: '0.65rem',
                fontWeight: 700,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {notifications.length}
              </span>
            )}
          </button>
          {showNotifications && (
            <NotificationPanel onClose={() => setShowNotifications(false)} />
          )}
        </div>

        {/* Operator Profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          paddingLeft: '0.5rem',
          borderLeft: '1px solid var(--bg-card-border)'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            border: '1px solid rgba(59, 130, 246, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-blue)'
          }}>
            <FiUser />
          </div>
          <div style={{ fontSize: '0.75rem' }}>
            <div style={{ color: 'white', fontWeight: 600 }}>Operator SOC</div>
            <div style={{ color: 'var(--text-dim)', fontSize: '0.65rem' }}>Zone 1 Command</div>
          </div>
        </div>
      </div>

      {/* Location Modal */}
      <Modal isOpen={showLocationModal} onClose={() => setShowLocationModal(false)} title="Perimeter Weather Location">
        <form onSubmit={handleSaveLocation} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Location Name
            </label>
            <input 
              type="text" 
              className="form-input"
              value={locInput.name}
              onChange={(e) => setLocInput({ ...locInput, name: e.target.value })}
              required
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Latitude
              </label>
              <input 
                type="number" 
                step="any"
                className="form-input"
                value={locInput.latitude}
                onChange={(e) => setLocInput({ ...locInput, latitude: e.target.value })}
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                Longitude
              </label>
              <input 
                type="number" 
                step="any"
                className="form-input"
                value={locInput.longitude}
                onChange={(e) => setLocInput({ ...locInput, longitude: e.target.value })}
                required
              />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setShowLocationModal(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Location
            </button>
          </div>
        </form>
      </Modal>
    </header>
  );
};

export default Header;
