import React, { useState, useEffect } from 'react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import './Dashboard.css';

const Dashboard = () => {
  const [logs, setLogs] = useState([]);
  const [systemHealth, setSystemHealth] = useState({
    cpu: 42,
    memory: 64,
    gpu: 88,
    status: 'ONLINE'
  });

  // Simulated log feed to show "full-stack activity" (SQL queries, API requests, training ticks)
  useEffect(() => {
    const logPool = [
      '[API] POST /api/v1/analyze - 200 OK - 52ms',
      '[SQL] SELECT * FROM datasets WHERE user_id = ? ORDER BY created_at DESC - Found 12 rows (4ms)',
      '[ML] XGBoost classifier training tick - Epoch 12/100 - loss: 0.142 - val_loss: 0.155',
      '[API] GET /api/v1/models/model_rf_984 - 200 OK - 12ms',
      '[SQL] UPDATE models SET status = \'ACTIVE\' WHERE model_id = \'model_rf_984\' (8ms)',
      '[SYSTEM] Cleaned temporary sandbox directory - 14.2 MB reclaimed',
      '[ML] Gradient Boosting hyperparameter validation - learning_rate=0.05 - score: 0.978',
      '[SQL] INSERT INTO query_history (dataset_id, execution_time) VALUES (?, 45) (6ms)',
      '[API] POST /api/v1/predict - Inputs verified - Class 1 predicted (confidence: 94.2%)',
    ];

    // Seed logs
    setLogs(logPool.slice(0, 5));

    const interval = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [`[${timestamp}] ${randomLog}`, ...prev.slice(0, 10)]);

      // Slight CPU/GPU variance
      setSystemHealth(prev => ({
        ...prev,
        cpu: Math.min(100, Math.max(10, prev.cpu + Math.floor(Math.random() * 11) - 5)),
        gpu: Math.min(100, Math.max(10, prev.gpu + Math.floor(Math.random() * 7) - 3)),
        memory: Math.min(100, Math.max(50, prev.memory + Math.floor(Math.random() * 3) - 1))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-page container">
      {/* Top Welcome Panel */}
      <div className="dashboard-welcome">
        <div>
          <h2>Analytics Control Center</h2>
          <p>Deploy models, inspect SQL logs, and monitor sandbox GPU nodes.</p>
        </div>
        <div className="welcome-actions" style={{ display: 'flex', gap: '1rem' }}>
          <GlowButton variant="primary" size="sm" href="/studio">
            Launch Data Studio
          </GlowButton>
          <GlowButton variant="secondary" size="sm" href="/resume">
            🔬 Resume Analyzer
          </GlowButton>
        </div>
      </div>

      {/* Grid of Stats Cards */}
      <div className="dashboard-stats-grid">
        <GlassCard glow="blue" className="stat-card">
          <div className="stat-card-header">
            <span>Datasets Analysed</span>
            <span className="stat-icon">📂</span>
          </div>
          <div className="stat-card-value">
            <AnimatedCounter end={12} suffix="" />
          </div>
          <div className="stat-card-desc">4.2 GB overall memory cached</div>
        </GlassCard>

        <GlassCard glow="violet" className="stat-card">
          <div className="stat-card-header">
            <span>Active Deployments</span>
            <span className="stat-icon">🚀</span>
          </div>
          <div className="stat-card-value">
            <AnimatedCounter end={3} suffix="" />
          </div>
          <div className="stat-card-desc">XGBoost, RandomForest, KNN</div>
        </GlassCard>

        <GlassCard glow="cyan" className="stat-card">
          <div className="stat-card-header">
            <span>Total API Queries</span>
            <span className="stat-icon">⚡</span>
          </div>
          <div className="stat-card-value">
            <AnimatedCounter end={4892} suffix="" />
          </div>
          <div className="stat-card-desc">Avg query speed: 45ms</div>
        </GlassCard>

        <GlassCard glow="green" className="stat-card">
          <div className="stat-card-header">
            <span>Core Model Accuracy</span>
            <span className="stat-icon">🎯</span>
          </div>
          <div className="stat-card-value">
            <AnimatedCounter end={98.4} suffix="%" decimals={1} />
          </div>
          <div className="stat-card-desc">Based on test verification matrix</div>
        </GlassCard>
      </div>

      {/* Main Grid: Visuals and Logs */}
      <div className="dashboard-main-grid">
        {/* Left Side: Mock Database ERD / Architecture View */}
        <div className="dashboard-column-left">
          <GlassCard className="arch-card" glow="blue">
            <h3>Automated ML Stack Architecture</h3>
            <p className="arch-sub">Recruiter Guide: High-level mock architecture mapping full-stack processes.</p>
            
            <div className="arch-diagram">
              {/* Frontend Node */}
              <div className="arch-node arch-frontend">
                <span className="node-badge">Web UI</span>
                <h4>React Client</h4>
                <p>Vite + Canvas Backgrounds</p>
              </div>

              <div className="arch-arrow-down">⬇️ REST API / JSON</div>

              {/* Server Node */}
              <div className="arch-node arch-server">
                <span className="node-badge">API Layer</span>
                <h4>Node / Spring Controller</h4>
                <p>Simulated Security & Token Verification</p>
              </div>

              <div className="arch-arrow-down">⬇️ Schema Queries / SQL</div>

              {/* Database Nodes */}
              <div className="arch-db-row">
                <div className="arch-node arch-db">
                  <span className="node-badge db-blue">PostgreSQL</span>
                  <h4>Database</h4>
                  <p>schema: user_data, models</p>
                </div>
                <div className="arch-node arch-ml">
                  <span className="node-badge db-purple">AI Engine</span>
                  <h4>Python Sandbox</h4>
                  <p>Inference: Scikit-Learn</p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* System Performance Gauges */}
          <GlassCard className="performance-card">
            <h3>Sandbox System Resources</h3>
            <div className="resource-bars">
              <div className="resource-item">
                <div className="resource-meta">
                  <span>GPU Core Allocation</span>
                  <span>{systemHealth.gpu}%</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill fill-violet" style={{ width: `${systemHealth.gpu}%` }}></div>
                </div>
              </div>

              <div className="resource-item">
                <div className="resource-meta">
                  <span>RAM Heap Space</span>
                  <span>{systemHealth.memory}%</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill fill-cyan" style={{ width: `${systemHealth.memory}%` }}></div>
                </div>
              </div>

              <div className="resource-item">
                <div className="resource-meta">
                  <span>CPU Node Cycles</span>
                  <span>{systemHealth.cpu}%</span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill fill-blue" style={{ width: `${systemHealth.cpu}%` }}></div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Right Side: SQL/API Activity logs */}
        <div className="dashboard-column-right">
          <GlassCard className="logs-card" glow="violet">
            <div className="logs-header">
              <h3>System Activity Feed</h3>
              <span className="system-status-indicator">
                <span className="status-dot green"></span> {systemHealth.status}
              </span>
            </div>
            <p className="logs-desc">Live pipeline debugger showing simulated SQL queries, training updates, and API routing logs.</p>
            
            <div className="logs-console">
              {logs.map((log, index) => (
                <div key={index} className="log-line">
                  <span className="log-line-num">{(index + 1).toString().padStart(2, '0')}</span>
                  <span className="log-content">{log}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
