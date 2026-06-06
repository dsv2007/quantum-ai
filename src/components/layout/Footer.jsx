import React from 'react';
import { Link } from 'react-router-dom';
import GlowButton from '../ui/GlowButton';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing! In sandbox mode, no emails will be sent.');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <svg className="footer-logo-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
              <defs>
                <linearGradient id="footG" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#00d4ff"/>
                  <stop offset="100%" stop-color="#7c3aed"/>
                </linearGradient>
              </defs>
              <circle cx="32" cy="16" r="4" fill="url(#footG)"/>
              <circle cx="16" cy="32" r="4" fill="url(#footG)"/>
              <circle cx="48" cy="32" r="4" fill="url(#footG)"/>
              <circle cx="32" cy="32" r="6" fill="url(#footG)"/>
              <circle cx="24" cy="48" r="4" fill="url(#footG)"/>
              <circle cx="40" cy="48" r="4" fill="url(#footG)"/>
              <line x1="32" y1="16" x2="32" y2="32" stroke="url(#footG)" stroke-width="1.5"/>
              <line x1="16" y1="32" x2="32" y2="32" stroke="url(#footG)" stroke-width="1.5"/>
            </svg>
            <span className="footer-logo-text">Quantum<span className="gradient-text">AI</span></span>
          </Link>
          <p className="footer-description">
            Next-generation AI/ML SaaS platform providing automated statistics, correlation engines, and outlier analysis inside your browser.
          </p>
          <div className="footer-socials">
            <a href="https://github.com/dsv2007" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://twitter.com" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
            <a href="https://linkedin.com" className="footer-social-link" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="footer-column">
          <h4>Platform</h4>
          <ul>
            <li><Link to="/studio">Data Studio</Link></li>
            <li><Link to="/models">Model Hub</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Resources</h4>
          <ul>
            <li><a href="#docs">API Docs</a></li>
            <li><a href="#guide">ML Guide</a></li>
            <li><a href="#support">Support Hub</a></li>
            <li><a href="#security">Security Core</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-newsletter">
          <h4>Stay Updated</h4>
          <p>Get the latest updates on browser-based AI analytics engines.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required 
              className="newsletter-input"
            />
            <GlowButton variant="primary" size="sm" type="submit">
              Subscribe
            </GlowButton>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; {currentYear} QuantumAI Analytics. All rights reserved.</p>
          <div className="footer-badges">
            <span className="footer-badge">Built for Portfolio Showcase</span>
            <span className="footer-badge badge-green">Production Grade</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
