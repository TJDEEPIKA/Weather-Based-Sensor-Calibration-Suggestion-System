import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import RiskGauge from './RiskGauge';
import RiskFactors from './RiskFactors';
import StatusBadge from '../Common/StatusBadge';

const RiskCard = ({ calibration }) => {
  if (!calibration) return null;

  const score = calibration.risk_score || 0;
  const level = calibration.risk_level || 'LOW';

  return (
    <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FiAlertTriangle style={{ color: level === 'HIGH' ? '#ef4444' : level === 'MEDIUM' ? '#f59e0b' : '#10b981', fontSize: '1.2rem' }} />
          <h3 style={{ margin: 0, fontSize: '1rem', color: 'white' }}>ENVIRONMENTAL RISK</h3>
        </div>
        <StatusBadge level={level} text={`${level} RISK`} />
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '170px 1fr',
        gap: '1.5rem',
        alignItems: 'center',
        margin: '0.5rem 0'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <RiskGauge score={score} level={level} />
        </div>
        <div>
          <RiskFactors factors={calibration.risk_factors} />
        </div>
      </div>

      <div style={{
        marginTop: '0.75rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--bg-card-border)',
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '0.75rem',
        color: 'var(--text-dim)'
      }}>
        <span>Threshold scale: 0-30 LOW | 31-60 MED | 61-100 HIGH</span>
        <span style={{ color: 'var(--text-muted)' }}>Formula Weighting Active</span>
      </div>
    </div>
  );
};

export default RiskCard;
