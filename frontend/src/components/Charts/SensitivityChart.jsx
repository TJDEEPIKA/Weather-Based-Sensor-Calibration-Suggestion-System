import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';

const SensitivityChart = ({ data = [] }) => {
  const COLORS = {
    HIGH: '#10b981',
    MEDIUM: '#f59e0b',
    LOW: '#ef4444'
  };

  return (
    <div className="glass-card" style={{ width: '100%', height: '320px' }}>
      <div style={{ marginBottom: '0.75rem' }}>
        <h3 style={{ margin: 0, fontSize: '0.95rem', color: 'white' }}>RECOMMENDED SENSITIVITY BREAKDOWN</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Historical Calibration Output</span>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <BarChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
          <XAxis dataKey="name" stroke="var(--text-dim)" fontSize={11} />
          <YAxis stroke="var(--text-dim)" fontSize={11} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px', color: '#fff' }}
          />
          <Bar dataKey="count" name="Recommendations" radius={[6, 6, 0, 0]} barSize={40}>
            {data.map((entry, index) => (
              <Cell key={`cell-sens-${index}`} fill={COLORS[entry.name] || '#3b82f6'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SensitivityChart;
