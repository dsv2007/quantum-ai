import React from 'react';

const SectionHeader = ({
  badge = '',
  title = '',
  subtitle = '',
  align = 'center', // 'center' | 'left'
  className = ''
}) => {
  const isCenter = align === 'center';

  return (
    <div 
      className={`section-header ${className}`} 
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isCenter ? 'center' : 'flex-start',
        textAlign: isCenter ? 'center' : 'left',
        marginBottom: 'var(--space-2xl)',
        maxWidth: isCenter ? '720px' : '100%',
        marginLeft: isCenter ? 'auto' : '0',
        marginRight: isCenter ? 'auto' : '0',
      }}
    >
      {badge && (
        <span style={{
          display: 'inline-block',
          padding: '0.35rem 0.85rem',
          borderRadius: 'var(--radius-full)',
          background: 'rgba(124, 58, 237, 0.08)',
          border: '1px solid rgba(124, 58, 237, 0.2)',
          color: 'var(--accent-purple)',
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          marginBottom: 'var(--space-sm)',
          boxShadow: '0 0 10px rgba(124, 58, 237, 0.1)',
        }}>
          {badge}
        </span>
      )}

      {title && (
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'var(--text-3xl)',
          fontWeight: 800,
          lineHeight: 1.2,
          letterSpacing: '-0.5px',
          marginBottom: 'var(--space-md)',
          color: '#ffffff',
        }}>
          {title}
        </h2>
      )}

      {subtitle && (
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-md)',
          lineHeight: 1.6,
          color: 'var(--text-secondary)',
          margin: 0,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
