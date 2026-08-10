export const getRiskColor = (level) => {
  switch (String(level).toUpperCase()) {
    case 'HIGH':
    case 'CRITICAL':
      return {
        text: '#ef4444',
        bg: 'rgba(239, 68, 68, 0.15)',
        border: 'rgba(239, 68, 68, 0.3)',
        badgeClass: 'badge-high',
        gradient: 'from-red-500 to-rose-700'
      };
    case 'MEDIUM':
    case 'WARNING':
      return {
        text: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.15)',
        border: 'rgba(245, 158, 11, 0.3)',
        badgeClass: 'badge-medium',
        gradient: 'from-amber-500 to-orange-600'
      };
    case 'LOW':
    case 'NORMAL':
    default:
      return {
        text: '#10b981',
        bg: 'rgba(16, 185, 129, 0.15)',
        border: 'rgba(16, 185, 129, 0.3)',
        badgeClass: 'badge-low',
        gradient: 'from-emerald-500 to-teal-700'
      };
  }
};

export const getSensitivityBadge = (sensitivity) => {
  switch (String(sensitivity).toUpperCase()) {
    case 'LOW':
      return {
        label: 'LOW SENSITIVITY',
        color: '#ef4444',
        bg: 'rgba(239, 68, 68, 0.15)',
        badgeClass: 'badge-high'
      };
    case 'MEDIUM':
      return {
        label: 'MEDIUM SENSITIVITY',
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.15)',
        badgeClass: 'badge-medium'
      };
    case 'HIGH':
    default:
      return {
        label: 'HIGH SENSITIVITY',
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.15)',
        badgeClass: 'badge-low'
      };
  }
};
