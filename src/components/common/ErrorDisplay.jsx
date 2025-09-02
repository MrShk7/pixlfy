import React from 'react';

export const ErrorDisplay = ({ error, onClose, type = 'error' }) => {
  if (!error) return null;

  const getErrorStyles = () => {
    const baseStyles = {
      padding: '12px 16px',
      borderRadius: '8px',
      margin: '10px 0',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      border: '1px solid',
    };

    switch (type) {
      case 'warning':
        return {
          ...baseStyles,
          backgroundColor: '#fff3cd',
          borderColor: '#ffeaa7',
          color: '#856404',
        };
      case 'info':
        return {
          ...baseStyles,
          backgroundColor: '#d1ecf1',
          borderColor: '#bee5eb',
          color: '#0c5460',
        };
      case 'success':
        return {
          ...baseStyles,
          backgroundColor: '#d4edda',
          borderColor: '#c3e6cb',
          color: '#155724',
        };
      default: // error
        return {
          ...baseStyles,
          backgroundColor: '#f8d7da',
          borderColor: '#f5c6cb',
          color: '#721c24',
        };
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      case 'success':
        return '✅';
      default: // error
        return '❌';
    }
  };

  return (
    <div style={getErrorStyles()}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>{getIcon()}</span>
        <span>{error}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
            padding: '0',
            marginLeft: '8px',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default ErrorDisplay;
