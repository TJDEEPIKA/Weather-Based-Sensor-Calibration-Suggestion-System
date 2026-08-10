import React, { useState, useEffect } from 'react';
import { 
  FiBarChart2, 
  FiRefreshCw, 
  FiTrendingUp, 
  FiWind, 
  FiCloudRain,
  FiThermometer
} from 'react-icons/fi';
import { getAnalyticsSummary, getAnalyticsTrends } from '../services/api';
import WeatherTrendChart from '../components/Charts/WeatherTrendChart';
import RiskTrendChart from '../components/Charts/RiskTrendChart';
import DistributionChart from '../components/Charts/DistributionChart';
import SensitivityChart from '../components/Charts/SensitivityChart';
import Loading from '../components/Common/Loading';

const Analytics = () => {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadAnalytics = async () => {
    setIsLoading(true);
    try {
      const sumRes = await getAnalyticsSummary();
      const trendRes = await getAnalyticsTrends();
      setSummary(sumRes);
      setTrends(trendRes.trends || []);
    } catch (err) {
      console.error("Failed to fetch analytics:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (isLoading) {
    return <Loading message="Computing environmental risk analytics & trends..." />;
  }

  const riskDistData = [
    { name: 'LOW', count: summary?.low_risk_count || 0 },
    { name: 'MEDIUM', count: summary?.medium_risk_count || 0 },
    { name: 'HIGH', count: summary?.high_risk_count || 0 },
  ];

  const sensDistData = [
    { name: 'HIGH', count: summary?.high_sensitivity_count || 0 },
    { name: 'MEDIUM', count: summary?.medium_sensitivity_count || 0 },
    { name: 'LOW', count: summary?.low_sensitivity_count || 0 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0, fontWeight: 700 }}>
            ENVIRONMENTAL ANALYTICS & METRICS
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
            Statistical trends, risk distributions, and sensor calibration metrics
          </p>
        </div>
        <button onClick={loadAnalytics} className="btn btn-secondary btn-sm">
          <FiRefreshCw /> Refresh Metrics
        </button>
      </div>

      {/* Summary Metric Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '1rem'
      }}>
        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            AVG WIND SPEED
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-mono)' }}>
            {summary?.avg_wind} <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>km/h</span>
          </div>
          <div style={{ fontSize: '0.72rem', color: '#f59e0b', marginTop: '0.25rem' }}>
            Max: {summary?.max_wind} km/h
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            AVG RAINFALL
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-mono)' }}>
            {summary?.avg_rainfall} <span style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>mm</span>
          </div>
          <div style={{ fontSize: '0.72rem', color: '#3b82f6', marginTop: '0.25rem' }}>
            Max: {summary?.max_rainfall} mm
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            HIGH RISK EVENTS
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ef4444', fontFamily: 'var(--font-mono)' }}>
            {summary?.high_risk_count}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
            Out of {summary?.total_records} samples
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1rem' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            LOW SENSITIVITY SUGGESTIONS
          </div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f59e0b', fontFamily: 'var(--font-mono)' }}>
            {summary?.low_sensitivity_count}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
            False alarm prevention triggers
          </div>
        </div>
      </div>

      {/* Main Trend Charts Grid */}
      <div className="dashboard-grid">
        <div style={{ gridColumn: 'span 12' }}>
          <RiskTrendChart data={trends} />
        </div>
        <div style={{ gridColumn: 'span 12' }}>
          <WeatherTrendChart data={trends} />
        </div>
        <div style={{ gridColumn: 'span 6' }}>
          <DistributionChart data={riskDistData} />
        </div>
        <div style={{ gridColumn: 'span 6' }}>
          <SensitivityChart data={sensDistData} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
