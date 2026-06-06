import React from 'react';
import './GlassCard.css';

const GlassCard = ({ 
  children, 
  className = '', 
  hover = true, 
  glow = '', // 'blue', 'violet', 'cyan', 'green', 'orange', or empty
  onClick, 
  style = {} 
}) => {
  const cardClassName = `glass-card ${hover ? 'glass-card-hover' : ''} ${glow ? `glow-${glow}` : ''} ${className}`;
  
  return (
    <div 
      className={cardClassName} 
      onClick={onClick} 
      style={style}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="glass-card-shine"></div>
      <div className="glass-card-content">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
