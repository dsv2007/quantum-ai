import React from 'react';
import { Link } from 'react-router-dom';
import './GlowButton.css';

const GlowButton = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  onClick,
  disabled = false,
  icon = null,
  href = '',
  className = '',
  type = 'button'
}) => {
  const btnClassName = `glow-btn glow-btn-${variant} glow-btn-${size} ${icon ? 'has-icon' : ''} ${className}`;

  const buttonContent = (
    <>
      <span className="glow-btn-glow"></span>
      <span className="glow-btn-content">
        {icon && <span className="glow-btn-icon">{icon}</span>}
        {children}
      </span>
    </>
  );

  // If internal link
  if (href && href.startsWith('/')) {
    return (
      <Link to={href} className={btnClassName} style={{ textDecoration: 'none' }}>
        {buttonContent}
      </Link>
    );
  }

  // If external link
  if (href) {
    return (
      <a href={href} className={btnClassName} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={btnClassName}
      onClick={onClick}
      disabled={disabled}
    >
      {buttonContent}
    </button>
  );
};

export default GlowButton;
