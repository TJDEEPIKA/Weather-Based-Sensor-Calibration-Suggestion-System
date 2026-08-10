import React, { useState, useEffect } from 'react';
import { 
  FiSliders, 
  FiFilter, 
  FiRefreshCw, 
  FiPlayCircle, 
  FiCheckCircle 
} from 'react-icons/fi';
import { useWeather } from '../context/WeatherContext';
import { getCalibrationHistory, recommendCalibration } from '../services/api';
import CalibrationCard from '../components/Calibration/CalibrationCard';
import CalibrationTable from '../components/Calibration/CalibrationTable';
import Loading from '../components/Common/Loading';

const Calibration = () => {
  const { calibrationData } = useWeather();
  const [history, setHistory] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [riskFilter, setRiskFilter] = useState('');
  const [sensFilter, setSensFilter] = useState('');

  // Manual Test Simulation Form
  const [simForm, setSimForm] = useState({
    temperature: 28,
    humidity: 82,
    wind_speed: 34,
    rainfall: 8.2,
    storm: false
  });
  const [simResult, setSimResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const loadHistory = async () => {
    setIsLoadingHistory(true);
    try {
      const data = await getCalibrationHistory(riskFilter || null, sensFilter || null, 100);
      setHistory(data);
    } catch (err) {
      console.error("Failed to load calibration history:", err);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [riskFilter, sensFilter]);

  const handleSimulate = async (e) => {
    e.preventDefault();
    setIsSimulating(true);
    try {
      const res = await recommendCalibration({
        temperature: parseFloat(simForm.temperature),
        humidity: parseFloat(simForm.humidity),
        wind_speed: parseFloat(simForm.wind_speed),
        rainfall: parseFloat(simForm.rainfall),
        storm: Boolean(simForm.storm)
      });
      if (res && res.data) {
        setSimResult(res.data);
      }
    } catch (err) {
      console.error("Simulation error:", err);
    } finally {
      setIsSimulating(false);
      loadHistory();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0, fontWeight: 700 }}>
          SENSOR CALIBRATION & RECOMMENDATIONS
        </h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
          Real-time perimeter intrusion sensor sensitivity suggestion engine
        </p>
      </div>

      {/* Current Active Recommendation */}
      <div>
        <h3 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
          CURRENT REAL-TIME SUGGESTION
        </h3>
        <CalibrationCard calibration={calibrationData} />
      </div>

      {/* Interactive Sensor Sensitivity Simulator */}
      <div className="glass-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <FiPlayCircle style={{ color: 'var(--accent-cyan)', fontSize: '1.2rem' }} />
          <h3 style={{ margin: 0, fontSize: '1rem', color: 'white' }}>INTERACTIVE CALIBRATION SIMULATOR</h3>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Manually input environmental parameters to verify how the VIGIL recommendation engine behaves under specific weather conditions.
        </p>

        <form onSubmit={handleSimulate} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1rem',
          alignItems: 'end'
        }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Temp (°C)
            </label>
            <input 
              type="number" 
              step="any"
              className="form-input"
              value={simForm.temperature}
              onChange={(e) => setSimForm({ ...simForm, temperature: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Humidity (%)
            </label>
            <input 
              type="number" 
              step="any"
              className="form-input"
              value={simForm.humidity}
              onChange={(e) => setSimForm({ ...simForm, humidity: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Wind Speed (km/h)
            </label>
            <input 
              type="number" 
              step="any"
              className="form-input"
              value={simForm.wind_speed}
              onChange={(e) => setSimForm({ ...simForm, wind_speed: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Rainfall (mm)
            </label>
            <input 
              type="number" 
              step="any"
              className="form-input"
              value={simForm.rainfall}
              onChange={(e) => setSimForm({ ...simForm, rainfall: e.target.value })}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
              Storm Condition
            </label>
            <select 
              className="form-select"
              value={simForm.storm ? 'true' : 'false'}
              onChange={(e) => setSimForm({ ...simForm, storm: e.target.value === 'true' })}
            >
              <option value="false">No Storm</option>
              <option value="true">Active Storm</option>
            </select>
          </div>
          <div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSimulating}>
              <FiPlayCircle /> {isSimulating ? 'Evaluating...' : 'Simulate Algorithm'}
            </button>
          </div>
        </form>

        {simResult && (
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            borderRadius: 'var(--border-radius-md)'
          }}>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-cyan)', fontSize: '0.9rem' }}>
              SIMULATION RESULT SUMMARY
            </h4>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.85rem' }}>
              <div>Risk Score: <strong>{simResult.risk_score}/100 ({simResult.risk_level})</strong></div>
              <div>Sensitivity: <strong>{simResult.sensitivity} SENSITIVITY</strong></div>
            </div>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-main)' }}>
              {simResult.reason}
            </p>
          </div>
        )}
      </div>

      {/* Historical Calibration Log */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
            RECOMMENDATION LOG HISTORY
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <select 
              className="form-select"
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              style={{ width: '140px' }}
            >
              <option value="">All Risks</option>
              <option value="HIGH">HIGH Risk</option>
              <option value="MEDIUM">MEDIUM Risk</option>
              <option value="LOW">LOW Risk</option>
            </select>
            <select 
              className="form-select"
              value={sensFilter}
              onChange={(e) => setSensFilter(e.target.value)}
              style={{ width: '150px' }}
            >
              <option value="">All Sensitivity</option>
              <option value="LOW">LOW Sensitivity</option>
              <option value="MEDIUM">MEDIUM Sensitivity</option>
              <option value="HIGH">HIGH Sensitivity</option>
            </select>
            <button onClick={loadHistory} className="btn btn-secondary btn-sm">
              <FiRefreshCw />
            </button>
          </div>
        </div>

        {isLoadingHistory ? (
          <Loading message="Loading calibration history..." />
        ) : (
          <CalibrationTable items={history} />
        )}
      </div>
    </div>
  );
};

export default Calibration;
