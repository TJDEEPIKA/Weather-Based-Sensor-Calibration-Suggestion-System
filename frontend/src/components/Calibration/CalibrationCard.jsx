import React, { useState } from 'react';
import { FiSliders, FiCheckCircle, FiCheck, FiCpu } from 'react-icons/fi';
import RecommendationReason from './RecommendationReason';
import { useWeather } from '../../context/WeatherContext';

const CalibrationCard = ({ calibration }) => {
  const { applyCurrentRecommendation } = useWeather();
  const [isApplying, setIsApplying] = useState(false);

  if (!calibration) return null;

  const sensitivity = calibration.sensitivity || 'HIGH';
  const isApplied = calibration.applied;

  const handleApply = async () => {
    setIsApplying(true);
    await applyCurrentRecommendation();
    setIsApplying(false);
  };

  const getSensitivityColor = () => {
    switch (sensitivity.toUpperCase()) {
      case 'LOW': return { text: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.4)' };
      case 'MEDIUM': return { text: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', border: 'rgba(245, 158, 11, 0.4)' };
      default: return { text: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.4)' };
    }
  };

  const sensColor = getSensitivityColor();

  return (
    <div className="glass-card" style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      borderColor: sensColor.border
    }}>
      <div>
        {/* Card Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FiSliders style={{ color: sensColor.text, fontSize: '1.2rem' }} />
            <h3 style={{ margin: 0, fontSize: '1rem', color: 'white' }}>RECOMMENDED SENSOR SENSITIVITY</h3>
          </div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            PIDS ALGORITHM OUTPUT
          </span>
        </div>

        {/* Highlight Banner */}
        <div style={{
          backgroundColor: sensColor.bg,
          border: `1px solid ${sensColor.border}`,
          borderRadius: 'var(--border-radius-md)',
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem'
        }}>
          <div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
              RECOMMENDED LEVEL
            </div>
            <div style={{
              fontSize: '2rem',
              fontWeight: 800,
              color: sensColor.text,
              fontFamily: 'var(--font-mono)',
              lineHeight: 1.1
            }}>
              {sensitivity} SENSITIVITY
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase' }}>
              ENVIRONMENTAL NOISE
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>
              {calibration.risk_level === 'HIGH' ? 'HIGH INTERFERENCE' : calibration.risk_level === 'MEDIUM' ? 'MODERATE INTERFERENCE' : 'LOW INTERFERENCE'}
            </div>
          </div>
        </div>

        {/* Reason & Recommended Action */}
        <RecommendationReason reason={calibration.reason} recommendedAction={calibration.recommended_action} />
      </div>

      {/* Footer & Apply Action Button */}
      <div style={{
        marginTop: '1.25rem',
        paddingTop: '1rem',
        borderTop: '1px solid var(--bg-card-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <FiCpu />
          <span>Software recommendation suggestion system only. Physical sensors require approval.</span>
        </div>

        <button 
          onClick={handleApply}
          disabled={isApplied || isApplying}
          className={`btn ${isApplied ? 'btn-success' : 'btn-primary'}`}
          style={{ opacity: isApplied ? 0.9 : 1 }}
        >
          {isApplied ? (
            <>
              <FiCheckCircle /> Calibration Recommendation Applied
            </>
          ) : (
            <>
              <FiCheck /> {isApplying ? 'Applying...' : 'Apply Recommendation'}
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CalibrationCard;
