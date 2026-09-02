import React from 'react';

type Status = 'success' | 'warning' | 'error' | 'offline';

interface StatusBadgeProps {
  status: Status;
  text: string;
  pulse?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, text, pulse = false }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'success': return 'var(--status-ok)';
      case 'warning': return 'var(--status-warning)';
      case 'error': return 'var(--status-error)';
      case 'offline': return 'var(--status-offline)';
      default: return 'var(--text-tertiary)';
    }
  };

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-2)',
      fontSize: '0.75rem',
      fontWeight: 500,
      fontFamily: 'var(--font-mono)',
      color: 'var(--text-secondary)',
      backgroundColor: 'var(--bg-tertiary)',
      padding: '4px 8px',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid var(--border-color)'
    }}>
      <span 
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: getStatusColor(),
          boxShadow: pulse ? `0 0 8px ${getStatusColor()}` : 'none',
          animation: pulse ? 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none',
        }} 
      />
      {text}
      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}
      </style>
    </div>
  );
};
