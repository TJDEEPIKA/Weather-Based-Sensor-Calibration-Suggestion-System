import React from 'react';

const RiskFactors = ({ factors }) => {
  if (!factors) return null;

  const items = [
    { label: 'Wind', val: factors.wind_factor || 0, weight: '30%' },
    { label: 'Rain', val: factors.rain_factor || 0, weight: '25%' },
    { label: 'Storm', val: factors.storm_factor || 0, weight: '25%' },
    { label: 'Humidity', val: factors.humidity_factor || 0, weight: '10%' },
    { label: 'Temperature', val: factors.temp_factor || 0, weight: '10%' },
  ];

  const getBarColor = (val) => {
    if (val >= 67) return '#ef4444';
    if (val >= 34) return '#f59e0b';
    return '#10b981';
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.78rem',
        fontWeight: 600,
        color: 'var(--text-muted)',
        marginBottom: '0.25rem'
      }}>
        <span>FACTOR CONTRIBUTION</span>
        <span>WEIGHT</span>
      </div>

      {items.map((item) => (
        <div key={item.label}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.2rem' }}>
            <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>{item.label}</span>
            <span style={{ color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
              {item.val}% <span style={{ fontSize: '0.68rem', opacity: 0.7 }}>({item.weight})</span>
            </span>
          </div>
          <div style={{
            height: '6px',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              width: `${item.val}%`,
              backgroundColor: getBarColor(item.val),
              borderRadius: '3px',
              transition: 'width 0.6s ease'
            }} />
          </div>
        </div>
      ))}

      {factors.primary_factor && (
        <div style={{
          marginTop: '0.75rem',
          padding: '0.6rem 0.85rem',
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--bg-card-border)',
          borderRadius: 'var(--border-radius-md)',
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{ color: 'var(--text-muted)' }}>Primary Risk Factor:</span>
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>{factors.primary_factor}</span>
        </div>
      )}
    </div>
  );
};

export default RiskFactors;
