import React from 'react';

const WeatherCard = ({ title, value, unit, description, icon: Icon, status, level = 'LOW' }) => {
  const getStatusColor = () => {
    switch (level.toUpperCase()) {
      case 'HIGH': return '#ef4444';
      case 'MEDIUM': return '#f59e0b';
      default: return '#10b981';
    }
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '140px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {title}
        </span>
        {Icon && (
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--bg-card-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: getStatusColor(),
            fontSize: '1.2rem'
          }}>
            <Icon />
          </div>
        )}
      </div>

      <div style={{ margin: '0.75rem 0 0.5rem 0' }}>
        <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-mono)', lineHeight: 1 }}>
          {value}
          {unit && <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginLeft: '0.25rem', fontWeight: 500 }}>{unit}</span>}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
        <span style={{ color: 'var(--text-dim)' }}>{description}</span>
        {status && (
          <span style={{
            fontWeight: 700,
            color: getStatusColor(),
            fontSize: '0.7rem',
            letterSpacing: '0.05em'
          }}>
            {status}
          </span>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
