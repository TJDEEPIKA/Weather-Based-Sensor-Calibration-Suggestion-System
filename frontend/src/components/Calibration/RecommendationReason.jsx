import React from 'react';
import { FiInfo, FiSliders } from 'react-icons/fi';

const RecommendationReason = ({ reason, recommendedAction }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        borderLeft: '3px solid var(--accent-cyan)',
        padding: '0.75rem 1rem',
        borderRadius: '0 var(--border-radius-md) var(--border-radius-md) 0'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'var(--accent-cyan)',
          textTransform: 'uppercase',
          marginBottom: '0.25rem'
        }}>
          <FiInfo /> Operational Reason
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', margin: 0, lineHeight: 1.5 }}>
          {reason || "Analyzing weather baseline and risk matrix..."}
        </p>
      </div>

      <div style={{
        backgroundColor: 'rgba(37, 99, 235, 0.08)',
        borderLeft: '3px solid var(--accent-blue)',
        padding: '0.75rem 1rem',
        borderRadius: '0 var(--border-radius-md) var(--border-radius-md) 0'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'var(--accent-blue)',
          textTransform: 'uppercase',
          marginBottom: '0.25rem'
        }}>
          <FiSliders /> Recommended Operator Action
        </div>
        <p style={{ fontSize: '0.85rem', color: 'white', margin: 0, fontWeight: 500, lineHeight: 1.5 }}>
          {recommendedAction || "Maintain standard operational monitoring."}
        </p>
      </div>
    </div>
  );
};

export default RecommendationReason;
