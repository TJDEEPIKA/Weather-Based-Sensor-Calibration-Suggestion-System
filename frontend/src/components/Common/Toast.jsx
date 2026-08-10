import React from 'react';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

const Toast = ({ type = 'info', title, message, onClose }) => {
  const getIcon = () => {
    switch (type) {
      case 'success': return <FiCheckCircle style={{ color: '#10b981' }} />;
      case 'critical':
      case 'error': return <FiAlertCircle style={{ color: '#ef4444' }} />;
      default: return <FiInfo style={{ color: '#3b82f6' }} />;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      backgroundColor: 'var(--bg-card)',
      border: '1px solid var(--bg-card-border)',
      boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
      borderRadius: 'var(--border-radius-md)',
      padding: '0.85rem 1.25rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      maxWidth: '400px',
      zIndex: 1000
    }}>
      <div style={{ fontSize: '1.25rem' }}>{getIcon()}</div>
      <div style={{ flex: 1 }}>
        <h5 style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-main)' }}>{title}</h5>
        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{message}</p>
      </div>
      {onClose && (
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <FiX />
        </button>
      )}
    </div>
  );
};

export default Toast;
