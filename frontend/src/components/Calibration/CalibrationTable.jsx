import React from 'react';
import { formatDate } from '../../utils/formatters';
import StatusBadge from '../Common/StatusBadge';
import EmptyState from '../Common/EmptyState';

const CalibrationTable = ({ items = [] }) => {
  if (!items || items.length === 0) {
    return <EmptyState title="No Calibration History" message="No recommendation history has been logged yet." />;
  }

  return (
    <div className="custom-table-container">
      <table className="custom-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Date & Time</th>
            <th>Risk Score</th>
            <th>Risk Level</th>
            <th>Sensitivity</th>
            <th>Reason Summary</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                #{item.id}
              </td>
              <td style={{ fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                {formatDate(item.created_at)}
              </td>
              <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                {item.risk_score} / 100
              </td>
              <td>
                <StatusBadge level={item.risk_level} />
              </td>
              <td>
                <span className={`badge badge-${item.sensitivity.toLowerCase()}`}>
                  {item.sensitivity} SENSITIVITY
                </span>
              </td>
              <td style={{ fontSize: '0.8rem', maxWidth: '300px', color: 'var(--text-muted)' }}>
                {item.reason}
              </td>
              <td>
                {item.applied ? (
                  <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}>APPLIED</span>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>SUGGESTED</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CalibrationTable;
