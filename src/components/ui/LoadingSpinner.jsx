import React from 'react';

const LoadingSpinner = ({ size = 'md', text = '' }) => {
  const sizeMap = {
    sm: { width: '40px', height: '40px', borderWidth: '2px' },
    md: { width: '80px', height: '80px', borderWidth: '3px' },
    lg: { width: '120px', height: '120px', borderWidth: '4px' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-md)',
      padding: 'var(--space-xl)',
    }}>
      <div style={{
        position: 'relative',
        width: currentSize.width,
        height: currentSize.height,
      }}>
        {/* Outer Ring */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          border: `${currentSize.borderWidth} solid transparent`,
          borderTopColor: 'var(--accent-blue)',
          borderBottomColor: 'var(--accent-violet)',
          borderRadius: '50%',
          animation: 'rotate-slow 1.5s linear infinite'
        }}></div>

        {/* Inner Ring */}
        <div style={{
          position: 'absolute',
          top: '12%',
          left: '12%',
          width: '76%',
          height: '76%',
          border: `${currentSize.borderWidth} solid transparent`,
          borderLeftColor: 'var(--accent-cyan)',
          borderRightColor: 'var(--accent-orange)',
          borderRadius: '50%',
          animation: 'rotate-slow 1s linear infinite reverse'
        }}></div>

        {/* Core Pulsing Node */}
        <div style={{
          position: 'absolute',
          top: '35%',
          left: '35%',
          width: '30%',
          height: '30%',
          backgroundColor: 'var(--accent-violet)',
          borderRadius: '50%',
          boxShadow: '0 0 15px var(--accent-purple)',
          animation: 'pulse-glow 1.2s ease-in-out infinite'
        }}></div>
      </div>
      
      {text && (
        <div style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'var(--text-sm)',
          fontWeight: 500,
          color: 'var(--text-secondary)',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          textAlign: 'center',
          animation: 'pulse-glow 1.5s ease-in-out infinite'
        }}>
          {text}
        </div>
      )}

      {/* Embedded CSS keyframe animations in case they aren't globally loaded */}
      <style>{`
        @keyframes rotate-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { transform: scale(0.9); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 1; filter: brightness(1.2); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
