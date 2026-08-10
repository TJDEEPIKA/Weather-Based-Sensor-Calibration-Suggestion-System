import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiShield, 
  FiGrid, 
  FiCloudRain, 
  FiSliders, 
  FiBarChart2, 
  FiFileText, 
  FiSettings,
  FiActivity
} from 'react-icons/fi';
import { useWeather } from '../../context/WeatherContext';

const Sidebar = () => {
  const { isLiveMode, backendStatus } = useWeather();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <FiGrid /> },
    { path: '/weather-history', label: 'Weather History', icon: <FiCloudRain /> },
    { path: '/calibration', label: 'Calibration', icon: <FiSliders /> },
    { path: '/analytics', label: 'Analytics', icon: <FiBarChart2 /> },
    { path: '/reports', label: 'Reports', icon: <FiFileText /> },
    { path: '/settings', label: 'Settings', icon: <FiSettings /> },
  ];

  return (
    <aside className="sidebar">
      <div>
        {/* Brand Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          paddingBottom: '1.5rem',
          marginBottom: '1.5rem',
          borderBottom: '1px solid var(--bg-card-border)'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '1.3rem',
            boxShadow: '0 0 15px rgba(6, 182, 212, 0.4)'
          }}>
            <FiShield />
          </div>
          <div className="sidebar-text">
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '0.05em', color: 'white', margin: 0 }}>
              VIGIL PIDS
            </h2>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Sensor Calibration
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--border-radius-md)',
                color: isActive ? 'white' : 'var(--text-muted)',
                backgroundColor: isActive ? 'rgba(37, 99, 235, 0.2)' : 'transparent',
                border: isActive ? '1px solid rgba(59, 130, 246, 0.4)' : '1px solid transparent',
                textDecoration: 'none',
                fontWeight: isActive ? 600 : 400,
                fontSize: '0.9rem',
                transition: 'all 0.2s ease'
              })}
            >
              <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
              <span className="sidebar-text">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* System Status Footer */}
      <div style={{
        paddingTop: '1rem',
        borderTop: '1px solid var(--bg-card-border)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: backendStatus.status === 'healthy' ? '#10b981' : '#f59e0b'
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            backgroundColor: backendStatus.status === 'healthy' ? '#10b981' : '#f59e0b',
            boxShadow: `0 0 8px ${backendStatus.status === 'healthy' ? '#10b981' : '#f59e0b'}`
          }} />
          <span className="sidebar-text">
            {backendStatus.status === 'healthy' ? 'SYSTEM ONLINE' : 'BACKEND CONNECTING'}
          </span>
        </div>
        <div className="sidebar-text" style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
          Mode: {isLiveMode ? 'LIVE Open-Meteo' : 'DEMO Simulation'}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
