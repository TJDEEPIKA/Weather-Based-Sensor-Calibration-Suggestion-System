import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  ReferenceLine 
} from 'recharts';

const RiskTrendChart = ({ data = [] }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="glass-card" style={{ width: '100%', height: '360px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, fontSize: '0.95rem', color: 'white' }}>ENVIRONMENTAL RISK SCORE TREND</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Score (0-100)</span>
      </div>

      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={data} margin={{ top: 10, right: 20, bottom: 20, left: 0 }}>
          <defs>
            <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6}/>
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
          <XAxis dataKey="timestamp" stroke="var(--text-dim)" fontSize={11} />
          <YAxis domain={[0, 100]} stroke="var(--text-dim)" fontSize={11} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px', color: '#fff' }}
          />
          <ReferenceLine y={60} label={{ value: 'HIGH THRESHOLD (60)', fill: '#ef4444', fontSize: 10 }} stroke="#ef4444" strokeDasharray="4 4" />
          <ReferenceLine y={30} label={{ value: 'MED THRESHOLD (30)', fill: '#f59e0b', fontSize: 10 }} stroke="#f59e0b" strokeDasharray="4 4" />
          <Area type="monotone" dataKey="risk_score" name="Risk Score" stroke="#ef4444" strokeWidth={2.5} fillOpacity={1} fill="url(#riskGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RiskTrendChart;
