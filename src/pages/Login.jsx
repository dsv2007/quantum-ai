import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import './Auth.css';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate login verification
    setTimeout(() => {
      if (email.trim() === '' || password.trim() === '') {
        setError('Please fill in all credentials.');
        setLoading(false);
        return;
      }
      
      // Sandbox credentials or any credentials will accept for demo
      // Save simulated JWT token
      localStorage.setItem('quantum_token', 'simulated_jwt_token_xxxx_yyyy');
      localStorage.setItem('quantum_user', JSON.stringify({ email, role: 'Sandbox Admin' }));
      
      onLoginSuccess();
      setLoading(false);
      navigate('/dashboard');
    }, 1200);
  };

  const handleQuickLogin = () => {
    setEmail('recruiter@sandbox.ai');
    setPassword('demo1234');
  };

  return (
    <div className="auth-page container">
      <GlassCard className="auth-card" glow="blue">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your QuantumAI sandbox profile</p>
        </div>

        {error && <div className="auth-error-box">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com" 
              required
            />
          </div>

          <div className="auth-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required
            />
          </div>

          <div className="auth-options">
            <label className="checkbox-container">
              <input type="checkbox" defaultChecked />
              <span className="checkmark"></span>
              Remember active session
            </label>
            <a href="#reset" className="forgot-password">Forgot password?</a>
          </div>

          <GlowButton variant="primary" size="lg" type="submit" disabled={loading} className="auth-submit">
            {loading ? 'Decrypting Session...' : 'Authenticate Access'}
          </GlowButton>
        </form>

        <div className="auth-quick-fill">
          <button type="button" onClick={handleQuickLogin} className="quick-fill-btn">
            ⚡ Quick-Fill Recruiter Demo Credentials
          </button>
        </div>

        <p className="auth-footer">
          Don't have a secure token? <Link to="/signup">Register Here</Link>
        </p>
      </GlassCard>
    </div>
  );
};

export default Login;
