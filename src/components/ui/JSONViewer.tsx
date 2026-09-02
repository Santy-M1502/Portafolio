import React from 'react';

interface JSONViewerProps {
  data: any;
}

export const JSONViewer: React.FC<JSONViewerProps> = ({ data }) => {
  const renderValue = (value: any, key: string, indent: number = 0) => {
    const spacing = '  '.repeat(indent);
    
    if (typeof value === 'string') {
      return (
        <span key={key}>
          <span style={{ color: 'var(--accent-lavender)' }}>"{key}"</span>: <span style={{ color: 'var(--status-ok)' }}>"{value}"</span>
        </span>
      );
    }
    
    if (typeof value === 'number' || typeof value === 'boolean') {
      return (
        <span key={key}>
          <span style={{ color: 'var(--accent-lavender)' }}>"{key}"</span>: <span style={{ color: 'var(--status-warning)' }}>{String(value)}</span>
        </span>
      );
    }

    if (Array.isArray(value)) {
      return (
        <span key={key}>
          <span style={{ color: 'var(--accent-lavender)' }}>"{key}"</span>: {'[\n'}
          {value.map((item, index) => (
            <div key={index} style={{ paddingLeft: `${(indent + 1) * 16}px` }}>
              {typeof item === 'object' ? renderObject(item, indent + 1) : renderValue(item, String(index), indent + 1)}
              {index < value.length - 1 ? ',' : ''}
            </div>
          ))}
          {spacing}{']'}
        </span>
      );
    }

    if (typeof value === 'object' && value !== null) {
      return (
        <span key={key}>
          <span style={{ color: 'var(--accent-lavender)' }}>"{key}"</span>: {'{\n'}
          <div style={{ paddingLeft: `${(indent + 1) * 16}px` }}>
            {renderObject(value, indent + 1)}
          </div>
          {spacing}{'}'}
        </span>
      );
    }
  };

  const renderObject = (obj: any, indent: number = 0) => {
    const keys = Object.keys(obj);
    return keys.map((key, index) => (
      <div key={key}>
        {renderValue(obj[key], key, indent)}
        {index < keys.length - 1 ? ',' : ''}
      </div>
    ));
  };

  return (
    <div className="json-viewer-wrapper" style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.875rem',
      color: 'var(--text-primary)',
      backgroundColor: 'var(--bg-secondary)',
      padding: 'var(--space-6)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-color)',
      whiteSpace: 'pre-wrap',
      lineHeight: '1.7',
      overflowX: 'auto',
      wordBreak: 'break-word'
    }}>
      {`{\n`}
      <div style={{ paddingLeft: '16px' }}>
        {renderObject(data, 1)}
      </div>
      {`}`}
    </div>
  );
};
