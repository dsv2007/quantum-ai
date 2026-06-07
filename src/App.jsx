import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ParticleCanvas from './components/backgrounds/ParticleCanvas';
import NeuralGrid from './components/backgrounds/NeuralGrid';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DataStudio from './pages/DataStudio';
import ModelHub from './pages/ModelHub';
import Reports from './pages/Reports';
import Pricing from './pages/Pricing';
import ResumeAnalyzer from './pages/ResumeAnalyzer';

// Styles
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('quantum_token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('quantum_token');
    localStorage.removeItem('quantum_user');
    setIsAuthenticated(false);
  };

  // Private Route Guard
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <Router>
      <div className="app-wrapper">
        {/* Animated Backgrounds */}
        <ParticleCanvas />
        <NeuralGrid />

        {/* Global Navigation */}
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />

        {/* Page Switcher */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            
            <Route 
              path="/login" 
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Login onLoginSuccess={handleLoginSuccess} />
                )
              } 
            />
            
            <Route 
              path="/signup" 
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Signup onLoginSuccess={handleLoginSuccess} />
                )
              } 
            />

            <Route path="/pricing" element={<Pricing />} />

            {/* Protected Workspace Pages */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/studio" 
              element={
                <ProtectedRoute>
                  <DataStudio />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/models" 
              element={
                <ProtectedRoute>
                  <ModelHub />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/reports" 
              element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/resume" 
              element={
                <ProtectedRoute>
                  <ResumeAnalyzer />
                </ProtectedRoute>
              } 
            />

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
