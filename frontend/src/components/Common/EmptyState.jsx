import React from 'react';
import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ title = "No records found", message = "There is no environmental history matching your current search query." }) => {
  return (
    <div style={{
      textAlign: 'center',
      padding: '3rem 1.5rem',
      color: 'var(--text-muted)'
    }}>
      <FiInbox style={{ fontSize: '2.5rem', marginBottom: '0.75rem', opacity: 0.5 }} />
      <h4 style={{ color: 'var(--text-main)', margin: '0 0 0.25rem 0' }}>{title}</h4>
      <p style={{ fontSize: '0.85rem', margin: 0 }}>{message}</p>
    </div>
  );
};

export default EmptyState;
