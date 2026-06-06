import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import './Auth.css';

const Signup = ({ onLoginSuccess }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!agree) {
      setError('You must agree to the data processing policy.');
      return;
    }

    setLoading(true);

    // Simulate account setup and security token generation
    setTimeout(() => {
      if (email.trim() === '' || name.trim() === '' || password.trim() === '') {
        setError('Please complete all fields.');
        setLoading(false);
        return;
      }

      localStorage.setItem('quantum_token', 'simulated_jwt_token_xxxx_yyyy');
      localStorage.setItem('quantum_user', JSON.stringify({ email, name, role: 'Sandbox Admin' }));

      onLoginSuccess();
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="auth-page container">
      <GlassCard className="auth-card" glow="violet">
        <div className="auth-header">
          <h2>Create Sandbox</h2>
          <p>Register an automated analytics environment</p>
        </div>

        {error && <div className="auth-error-box">{error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-group">
            <label htmlFor="name">Full Name / Organization</label>
            <input 
              type="text" 
              id="name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dr. Grace Hopper" 
              required
            />
          </div>

          <div className="auth-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="grace@navalcomp.org" 
              required
            />
          </div>

          <div className="auth-group">
            <label htmlFor="password">Security Password</label>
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
              <input 
                type="checkbox" 
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <span className="checkmark"></span>
              I agree to local client-side processing
            </label>
          </div>

          <GlowButton variant="primary" size="lg" type="submit" disabled={loading} className="auth-submit">
            {loading ? 'Configuring Sandbox Workspace...' : 'Initialize Environment'}
          </GlowButton>
        </form>

        <p className="auth-footer">
          Already verified? <Link to="/login">Authenticate Here</Link>
        </p>
      </GlassCard>
    </div>
  );
};

export default Signup;
