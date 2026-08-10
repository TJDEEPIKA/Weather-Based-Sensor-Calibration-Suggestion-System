import React from 'react';
import { FiBell, FiTrash2, FiAlertCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi';
import { useWeather } from '../../context/WeatherContext';
import { formatShortDate } from '../../utils/formatters';

const NotificationPanel = ({ onClose }) => {
  const { notifications, clearNotifications, dismissNotification } = useWeather();

  const getIcon = (type) => {
    switch (type) {
      case 'critical': return <FiAlertCircle style={{ color: '#ef4444' }} />;
      case 'warning': return <FiAlertTriangle style={{ color: '#f59e0b' }} />;
      default: return <FiInfo style={{ color: '#3b82f6' }} />;
    }
  };

  return (
    <div style={{
      position: 'absolute',
      top: '120%',
      right: 0,
      width: '360px',
      maxHeight: '450px',
      backgroundColor: '#0f172a',
      border: '1px solid var(--bg-card-border)',
      boxShadow: '0 15px 35px rgba(0,0,0,0.8)',
      borderRadius: 'var(--border-radius-md)',
      zIndex: 200,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '0.85rem 1rem',
        borderBottom: '1px solid var(--bg-card-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(15, 23, 42, 0.95)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white', fontWeight: 600, fontSize: '0.875rem' }}>
          <FiBell style={{ color: 'var(--accent-cyan)' }} />
          <span>System Notifications ({notifications.length})</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {notifications.length > 0 && (
            <button 
              onClick={clearNotifications}
              style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}
              title="Clear all"
            >
              <FiTrash2 />
            </button>
          )}
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <FiX />
          </button>
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
        {notifications.length === 0 ? (
          <div style={{ padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
            No new weather or calibration notifications
          </div>
        ) : (
          notifications.map((n) => (
            <div 
              key={n.id}
              style={{
                padding: '0.75rem',
                borderRadius: 'var(--border-radius-sm)',
                marginBottom: '0.4rem',
                backgroundColor: n.type === 'critical' ? 'rgba(239, 68, 68, 0.08)' : n.type === 'warning' ? 'rgba(245, 158, 11, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                borderLeft: `3px solid ${n.type === 'critical' ? '#ef4444' : n.type === 'warning' ? '#f59e0b' : '#3b82f6'}`,
                display: 'flex',
                gap: '0.65rem',
                alignItems: 'flex-start',
                position: 'relative'
              }}
            >
              <div style={{ fontSize: '1.1rem', marginTop: '0.1rem' }}>{getIcon(n.type)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'white' }}>{n.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0.2rem 0' }}>{n.message}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>{formatShortDate(n.timestamp)}</div>
              </div>
              <button 
                onClick={() => dismissNotification(n.id)}
                style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', fontSize: '0.75rem' }}
              >
                <FiX />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
