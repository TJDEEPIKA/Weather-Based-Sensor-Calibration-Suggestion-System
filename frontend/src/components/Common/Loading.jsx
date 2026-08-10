import React from 'react';
import { FiRefreshCw } from 'react-icons/fi';

const Loading = ({ message = "Analyzing environmental conditions..." }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem',
      gap: '1rem',
      color: 'var(--text-muted)'
    }}>
      <FiRefreshCw style={{ fontSize: '2rem', animation: 'spin 1.2s linear infinite', color: 'var(--accent-blue)' }} />
      <p style={{ fontSize: '0.9rem', fontWeight: 500 }}>{message}</p>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loading;
