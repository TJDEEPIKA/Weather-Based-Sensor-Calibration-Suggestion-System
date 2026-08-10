import React, { useState, useEffect } from 'react';
import { 
  FiFileText, 
  FiDownload, 
  FiPrinter, 
  FiCheckCircle, 
  FiAlertTriangle,
  FiMapPin,
  FiCalendar
} from 'react-icons/fi';
import { getReportSummary } from '../services/api';
import { exportToCSV } from '../utils/csvExport';
import Loading from '../components/Common/Loading';

const Reports = () => {
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadReport = async () => {
    setIsLoading(true);
    try {
      const data = await getReportSummary();
      setReport(data);
    } catch (err) {
      console.error("Failed to load report:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, []);

  const handleDownloadCSV = () => {
    if (!report || !report.high_risk_events) return;
    const headers = [
      { label: 'Event ID', key: 'id' },
      { label: 'Timestamp', key: 'timestamp' },
      { label: 'Risk Score', key: 'risk_score' },
      { label: 'Sensitivity Level', key: 'sensitivity' },
      { label: 'Reason Summary', key: 'reason' },
      { label: 'Recommended Action', key: 'recommended_action' },
      { label: 'Wind Speed (km/h)', key: 'wind_speed' },
      { label: 'Rainfall (mm)', key: 'rainfall' }
    ];
    exportToCSV(`Vigil_PIDS_Environmental_Calibration_Report_${report.period_end}.csv`, report.high_risk_events, headers);
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return <Loading message="Generating environmental calibration report..." />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Action Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0, fontWeight: 700 }}>
            ENVIRONMENTAL CALIBRATION REPORT
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
            Executive compliance & false alarm reduction operational summary
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={handlePrint} className="btn btn-secondary btn-sm">
            <FiPrinter /> Print Printable View
          </button>
          <button onClick={handleDownloadCSV} className="btn btn-primary btn-sm">
            <FiDownload /> Download CSV
          </button>
        </div>
      </div>

      {/* Report Document Frame */}
      <div className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Document Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderBottom: '2px solid var(--bg-card-border)',
          paddingBottom: '1.25rem'
        }}>
          <div>
            <span className="badge badge-low" style={{ marginBottom: '0.5rem' }}>CONFIDENTIAL SECURITY REPORT</span>
            <h1 style={{ fontSize: '1.5rem', color: 'white', margin: '0.25rem 0' }}>
              VIGIL PIDS — Perimeter Environmental Analysis Report
            </h1>
            <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <FiMapPin style={{ color: 'var(--accent-cyan)' }} /> Location: {report.location_name}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <FiCalendar style={{ color: 'var(--accent-blue)' }} /> Period: {report.period_start} to {report.period_end}
              </span>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>TOTAL SAMPLES</div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'white', fontFamily: 'var(--font-mono)' }}>
              {report.total_samples}
            </div>
          </div>
        </div>

        {/* Section 1: Weather & Risk Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem'
        }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            padding: '1rem',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid var(--bg-card-border)'
          }}>
            <h4 style={{ margin: '0 0 0.75rem 0', color: 'var(--accent-cyan)', fontSize: '0.85rem' }}>
              WEATHER AVERAGES
            </h4>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div>Avg Temp: <strong>{report.weather_summary?.avg_temperature}°C</strong></div>
              <div>Avg Humidity: <strong>{report.weather_summary?.avg_humidity}%</strong></div>
              <div>Avg Wind: <strong>{report.weather_summary?.avg_wind} km/h</strong></div>
              <div>Max Wind Gust: <strong style={{ color: '#f59e0b' }}>{report.weather_summary?.max_wind} km/h</strong></div>
            </div>
          </div>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            padding: '1rem',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid var(--bg-card-border)'
          }}>
            <h4 style={{ margin: '0 0 0.75rem 0', color: 'var(--accent-blue)', fontSize: '0.85rem' }}>
              RISK BREAKDOWN
            </h4>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div>High Risk Events: <strong style={{ color: '#ef4444' }}>{report.risk_summary?.high_risk_count}</strong></div>
              <div>Medium Risk Events: <strong style={{ color: '#f59e0b' }}>{report.risk_summary?.medium_risk_count}</strong></div>
              <div>Low Risk Events: <strong style={{ color: '#10b981' }}>{report.risk_summary?.low_risk_count}</strong></div>
            </div>
          </div>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            padding: '1rem',
            borderRadius: 'var(--border-radius-md)',
            border: '1px solid var(--bg-card-border)'
          }}>
            <h4 style={{ margin: '0 0 0.75rem 0', color: '#10b981', fontSize: '0.85rem' }}>
              CALIBRATION ACTION SUMMARY
            </h4>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div>LOW Sensitivity (High Noise): <strong>{report.calibration_summary?.low_sensitivity_count}</strong></div>
              <div>MEDIUM Sensitivity: <strong>{report.calibration_summary?.medium_sensitivity_count}</strong></div>
              <div>HIGH Sensitivity (Baseline): <strong>{report.calibration_summary?.high_sensitivity_count}</strong></div>
            </div>
          </div>
        </div>

        {/* Section 2: High Risk Incident Log */}
        <div>
          <h3 style={{ fontSize: '0.95rem', color: 'white', marginBottom: '0.75rem' }}>
            HIGH-RISK ENVIRONMENTAL INCIDENT LOG
          </h3>
          {report.high_risk_events.length === 0 ? (
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No high-risk environmental events were logged during this period.</p>
          ) : (
            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Risk Score</th>
                    <th>Sensitivity</th>
                    <th>Reason</th>
                    <th>Recommended Action</th>
                  </tr>
                </thead>
                <tbody>
                  {report.high_risk_events.map((ev) => (
                    <tr key={ev.id}>
                      <td style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>{ev.timestamp}</td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#ef4444' }}>{ev.risk_score}/100</td>
                      <td>
                        <span className="badge badge-high">{ev.sensitivity}</span>
                      </td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '280px' }}>{ev.reason}</td>
                      <td style={{ fontSize: '0.8rem', color: 'white' }}>{ev.recommended_action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
