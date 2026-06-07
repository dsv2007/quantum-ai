import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import GlowButton from '../ui/GlowButton';
import './Navbar.css';

const Navbar = ({ isAuthenticated = false, onLogout }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <svg className="navbar-logo-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
            <defs>
              <linearGradient id="navG" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#00d4ff"/>
                <stop offset="100%" stop-color="#7c3aed"/>
              </linearGradient>
            </defs>
            <circle cx="32" cy="16" r="4" fill="url(#navG)"/>
            <circle cx="16" cy="32" r="4" fill="url(#navG)"/>
            <circle cx="48" cy="32" r="4" fill="url(#navG)"/>
            <circle cx="32" cy="32" r="6" fill="url(#navG)"/>
            <circle cx="24" cy="48" r="4" fill="url(#navG)"/>
            <circle cx="40" cy="48" r="4" fill="url(#navG)"/>
            <line x1="32" y1="16" x2="32" y2="32" stroke="url(#navG)" stroke-width="1.5"/>
            <line x1="16" y1="32" x2="32" y2="32" stroke="url(#navG)" stroke-width="1.5"/>
            <line x1="48" y1="32" x2="32" y2="32" stroke="url(#navG)" stroke-width="1.5"/>
            <line x1="24" y1="48" x2="32" y2="32" stroke="url(#navG)" stroke-width="1.5"/>
            <line x1="40" y1="48" x2="32" y2="32" stroke="url(#navG)" stroke-width="1.5"/>
          </svg>
          <span className="navbar-logo-text">Quantum<span className="gradient-text">AI</span></span>
        </Link>

        {/* Desktop Links */}
        <ul className="nav-links">
          <li>
            <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
          </li>
          {isAuthenticated && (
            <>
              <li>
                <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
              </li>
              <li>
                <Link to="/studio" className={`nav-link ${isActive('/studio')}`}>Data Studio</Link>
              </li>
              <li>
                <Link to="/models" className={`nav-link ${isActive('/models')}`}>Model Hub</Link>
              </li>
              <li>
                <Link to="/reports" className={`nav-link ${isActive('/reports')}`}>Reports</Link>
              </li>
              <li>
                <Link to="/resume" className={`nav-link ${isActive('/resume')}`}>Resume Analyzer</Link>
              </li>
            </>
          )}
          <li>
            <Link to="/pricing" className={`nav-link ${isActive('/pricing')}`}>Pricing</Link>
          </li>
        </ul>

        {/* Desktop CTAs */}
        <div className="nav-actions">
          {isAuthenticated ? (
            <>
              <span className="nav-user-badge">
                <span className="user-dot"></span> Sandbox Admin
              </span>
              <GlowButton variant="secondary" size="sm" onClick={onLogout}>
                Log Out
              </GlowButton>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-signin">Sign In</Link>
              <GlowButton variant="primary" size="sm" href="/signup">
                Get Started
              </GlowButton>
            </>
          )}
        </div>

        {/* Hamburger */}
        <button 
          className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li>
            <Link to="/" className={`mobile-nav-link ${isActive('/')}`}>Home</Link>
          </li>
          {isAuthenticated && (
            <>
              <li>
                <Link to="/dashboard" className={`mobile-nav-link ${isActive('/dashboard')}`}>Dashboard</Link>
              </li>
              <li>
                <Link to="/studio" className={`mobile-nav-link ${isActive('/studio')}`}>Data Studio</Link>
              </li>
              <li>
                <Link to="/models" className={`mobile-nav-link ${isActive('/models')}`}>Model Hub</Link>
              </li>
              <li>
                <Link to="/reports" className={`mobile-nav-link ${isActive('/reports')}`}>Reports</Link>
              </li>
              <li>
                <Link to="/resume" className={`mobile-nav-link ${isActive('/resume')}`}>Resume Analyzer</Link>
              </li>
            </>
          )}
          <li>
            <Link to="/pricing" className={`mobile-nav-link ${isActive('/pricing')}`}>Pricing</Link>
          </li>
          
          <li className="mobile-nav-divider"></li>
          
          {isAuthenticated ? (
            <li className="mobile-actions-wrapper">
              <span className="nav-user-badge" style={{ marginBottom: '1rem' }}>
                <span className="user-dot"></span> Sandbox Admin
              </span>
              <GlowButton variant="secondary" size="md" onClick={onLogout} className="mobile-cta">
                Log Out
              </GlowButton>
            </li>
          ) : (
            <li className="mobile-actions-wrapper">
              <Link to="/login" className="mobile-signin">Sign In</Link>
              <GlowButton variant="primary" size="md" href="/signup" className="mobile-cta">
                Get Started
              </GlowButton>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
