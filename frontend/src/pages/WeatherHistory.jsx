import React, { useState, useEffect, useMemo } from 'react';
import { 
  FiSearch, 
  FiFilter, 
  FiDownload, 
  FiChevronLeft, 
  FiChevronRight,
  FiRefreshCw 
} from 'react-icons/fi';
import { getWeatherHistory, getCalibrationHistory } from '../services/api';
import { formatDate } from '../utils/formatters';
import { exportToCSV } from '../utils/csvExport';
import StatusBadge from '../components/Common/StatusBadge';
import Loading from '../components/Common/Loading';
import EmptyState from '../components/Common/EmptyState';

const WeatherHistory = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [stormFilter, setStormFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const loadHistoryData = async () => {
    setIsLoading(true);
    try {
      const weatherList = await getWeatherHistory(100);
      const calList = await getCalibrationHistory(null, null, 100);
      
      // Combine weather and calibration by index or timestamp
      const combined = weatherList.map((w, idx) => {
        const matchingCal = calList.find(c => c.weather_record_id === w.id) || calList[idx] || {};
        return {
          ...w,
          risk_score: matchingCal.risk_score || 0,
          risk_level: matchingCal.risk_level || 'LOW',
          sensitivity: matchingCal.sensitivity || 'HIGH'
        };
      });
      setHistory(combined);
    } catch (err) {
      console.error("Error loading weather history:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadHistoryData();
  }, []);

  const filteredData = useMemo(() => {
    return history.filter(item => {
      const matchSearch = (
        (item.weather_description || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(item.temperature).includes(searchQuery) ||
        String(item.wind_speed).includes(searchQuery)
      );

      const matchStorm = (
        stormFilter === 'ALL' ||
        (stormFilter === 'STORM' && item.storm_status) ||
        (stormFilter === 'NO_STORM' && !item.storm_status)
      );

      return matchSearch && matchStorm;
    });
  }, [history, searchQuery, stormFilter]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  const handleExportCSV = () => {
    const headers = [
      { label: 'Record ID', key: 'id' },
      { label: 'Timestamp', key: 'timestamp' },
      { label: 'Temperature (°C)', key: 'temperature' },
      { label: 'Humidity (%)', key: 'humidity' },
      { label: 'Wind Speed (km/h)', key: 'wind_speed' },
      { label: 'Rainfall (mm)', key: 'rainfall' },
      { label: 'Condition', key: 'weather_description' },
      { label: 'Storm Status', key: 'storm_status' },
      { label: 'Risk Score', key: 'risk_score' },
      { label: 'Risk Level', key: 'risk_level' }
    ];
    exportToCSV(`Vigil_PIDS_Weather_History_${new Date().toISOString().split('T')[0]}.csv`, filteredData, headers);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header & Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', color: 'white', margin: 0, fontWeight: 700 }}>
            ENVIRONMENTAL WEATHER HISTORY
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
            Historical atmospheric sensor records and calculated intrusion risk factors
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={loadHistoryData} className="btn btn-secondary btn-sm">
            <FiRefreshCw /> Refresh History
          </button>
          <button onClick={handleExportCSV} className="btn btn-primary btn-sm">
            <FiDownload /> Download CSV
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-card" style={{ padding: '0.85rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, minWidth: '220px' }}>
          <FiSearch style={{ color: 'var(--text-dim)' }} />
          <input 
            type="text"
            className="form-input"
            placeholder="Search weather description or value..."
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          />
        </div>

        {/* Filter Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FiFilter style={{ color: 'var(--text-dim)' }} />
          <select 
            className="form-select"
            value={stormFilter}
            onChange={(e) => { setStormFilter(e.target.value); setCurrentPage(1); }}
            style={{ width: '160px' }}
          >
            <option value="ALL">All Conditions</option>
            <option value="STORM">Storm Only</option>
            <option value="NO_STORM">No Storm</option>
          </select>
        </div>
      </div>

      {/* Table Content */}
      {isLoading ? (
        <Loading message="Loading historical weather records..." />
      ) : paginatedData.length === 0 ? (
        <EmptyState title="No history found" message="Try relaxing your search filter criteria." />
      ) : (
        <>
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date & Time</th>
                  <th>Temperature</th>
                  <th>Humidity</th>
                  <th>Wind Speed</th>
                  <th>Rainfall</th>
                  <th>Condition</th>
                  <th>Storm</th>
                  <th>Risk Score</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((row) => (
                  <tr key={row.id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                      #{row.id}
                    </td>
                    <td style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                      {formatDate(row.timestamp)}
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                      {row.temperature}°C
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>
                      {row.humidity}%
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: row.wind_speed > 30 ? '#ef4444' : 'inherit' }}>
                      {row.wind_speed} km/h
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: row.rainfall > 7.5 ? '#f59e0b' : 'inherit' }}>
                      {row.rainfall} mm
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      {row.weather_description}
                    </td>
                    <td>
                      {row.storm_status ? (
                        <span className="badge badge-high">STORM</span>
                      ) : (
                        <span className="badge badge-low">CLEAR</span>
                      )}
                    </td>
                    <td>
                      <StatusBadge level={row.risk_level} text={`${row.risk_score}/100 ${row.risk_level}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Showing {paginatedData.length} of {filteredData.length} records
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="btn btn-secondary btn-sm"
              >
                <FiChevronLeft /> Prev
              </button>
              <span style={{ fontSize: '0.8rem', color: 'white', fontFamily: 'var(--font-mono)', padding: '0 0.5rem' }}>
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="btn btn-secondary btn-sm"
              >
                Next <FiChevronRight />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default WeatherHistory;
