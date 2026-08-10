import React from 'react';
import { getRiskColor } from '../../utils/riskUtils';

const StatusBadge = ({ level = 'NORMAL', text }) => {
  const colorInfo = getRiskColor(level);
  return (
    <span className={`badge ${colorInfo.badgeClass}`}>
      <span style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: colorInfo.text
      }} />
      {text || level}
    </span>
  );
};

export default StatusBadge;
