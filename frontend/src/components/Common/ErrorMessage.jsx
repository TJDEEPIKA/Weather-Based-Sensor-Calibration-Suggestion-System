import React from 'react';
import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

const ErrorMessage = ({ message, onRetry, actionText = "Retry Analysis" }) => {
  return (
    <div className="glass-card" style={{
      borderColor: 'rgba(239, 68, 68, 0.3)',
      backgroundColor: 'rgba(239, 68, 68, 0.05)',
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1.25rem',
      justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <FiAlertTriangle style={{ color: '#ef4444', fontSize: '1.5rem', flexShrink: 0 }} />
        <div>
          <h4 style={{ color: '#f87171', margin: 0, fontSize: '0.95rem' }}>Environmental Data Error</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0 }}>{message}</p>
        </div>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn btn-secondary btn-sm" style={{ flexShrink: 0 }}>
          <FiRefreshCw /> {actionText}
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
