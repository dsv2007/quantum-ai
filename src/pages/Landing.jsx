import React from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import TypeWriter from '../components/ui/TypeWriter';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import SectionHeader from '../components/ui/SectionHeader';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container container">
          <div className="hero-content">
            <span className="hero-badge">
              <span className="hero-badge-pulse"></span> Platform Release v2.4
            </span>
            <h1 className="hero-title">
              Transform Raw Data Into <br />
              <span className="gradient-text">
                <TypeWriter 
                  texts={['Actionable Intelligence', 'Machine Learning Models', 'Statistical Insights', 'Data Visualizations']} 
                  speed={80} 
                  deleteSpeed={40} 
                  pauseTime={2500} 
                />
              </span>
            </h1>
            <p className="hero-subtitle">
              Upload complex datasets and instantly unlock deep statistical profiles, Pearson correlation matrix heatmaps, IQR outlier detection, and natural language AI recommendations.
            </p>
            <div className="hero-ctas">
              <GlowButton variant="primary" size="lg" href="/signup">
                Start Analyzing Free
              </GlowButton>
              <GlowButton variant="secondary" size="lg" href="/pricing">
                Explore Pricing
              </GlowButton>
            </div>
            
            {/* Stats Row */}
            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="hero-stat-value">
                  <AnimatedCounter end={142} suffix="k+" />
                </span>
                <span className="hero-stat-label">Datasets Processed</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-value">
                  <AnimatedCounter end={99.8} suffix="%" decimals={1} />
                </span>
                <span className="hero-stat-label">Model Accuracy</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-value">
                  <AnimatedCounter end={50} suffix="ms" />
                </span>
                <span className="hero-stat-label">Analysis Latency</span>
              </div>
            </div>
          </div>

          {/* Hero Mockup Visual */}
          <div className="hero-visual">
            <GlassCard className="hero-mockup-card" glow="blue">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <div className="mockup-address">https://quantum.ai/studio</div>
              </div>
              <div className="mockup-body">
                <div className="mockup-sidebar">
                  <span className="mockup-side-item active"></span>
                  <span className="mockup-side-item"></span>
                  <span className="mockup-side-item"></span>
                </div>
                <div className="mockup-main">
                  <div className="mockup-chart-container">
                    <div className="mockup-bar" style={{ height: '40%' }}></div>
                    <div className="mockup-bar" style={{ height: '70%' }}></div>
                    <div className="mockup-bar" style={{ height: '55%' }}></div>
                    <div className="mockup-bar" style={{ height: '90%' }}></div>
                    <div className="mockup-bar" style={{ height: '80%' }}></div>
                  </div>
                  <div className="mockup-stats-grid">
                    <div className="mockup-stat-box">
                      <span className="mockup-stat-t">Rows</span>
                      <span className="mockup-stat-v">142,500</span>
                    </div>
                    <div className="mockup-stat-box">
                      <span className="mockup-stat-t">Accuracy</span>
                      <span className="mockup-stat-v">98.4%</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hero-card-glow-overlay"></div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section section-padding">
        <div className="container">
          <SectionHeader 
            badge="Features"
            title="State-of-the-Art ML Workspace"
            subtitle="Everything you need to inspect, analyze, and translate datasets into enterprise machine learning pipelines."
          />
          
          <div className="features-grid">
            <GlassCard hover={true} glow="blue" className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Automated Profiling</h3>
              <p>Compute mathematical metrics including mean, median, standard deviations, variance, Q1, Q3, and skewness automatically.</p>
            </GlassCard>

            <GlassCard hover={true} glow="violet" className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3>Correlation Heatmaps</h3>
              <p>Discover relationships between fields using Pearson correlation matrices computed directly within your web browser sandbox.</p>
            </GlassCard>

            <GlassCard hover={true} glow="cyan" className="feature-card">
              <div className="feature-icon">⚠️</div>
              <h3>Outlier Detection</h3>
              <p>Locate anomalous rows instantly using standard Interquartile Range (IQR) boundary limits and Tukey box plot metrics.</p>
            </GlassCard>

            <GlassCard hover={true} glow="green" className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>Model Simulation</h3>
              <p>Train and tune ML models (Linear Regression, XGBoost, Random Forests) right in the web client, complete with dynamic loss curves.</p>
            </GlassCard>

            <GlassCard hover={true} glow="orange" className="feature-card">
              <div className="feature-icon">📝</div>
              <h3>AI-Generated Reports</h3>
              <p>Download fully structured executive reports compiled automatically with summary tables, statistics, and descriptive findings.</p>
            </GlassCard>

            <GlassCard hover={true} glow="blue" className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Export API Endpoints</h3>
              <p>Simulate deploying models to production with functional mockup API queries, ready for standard cURL requests.</p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works-section section-padding">
        <div className="container">
          <SectionHeader 
            badge="Workflow"
            title="How QuantumAI Works"
            subtitle="Get detailed statistics and AI insights in three simple steps."
          />
          
          <div className="steps-container">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Upload Dataset</h4>
              <p>Drag & drop any CSV or JSON data format. File contents are parsed fully client-side protecting data security.</p>
            </div>
            
            <div className="step-arrow"></div>
            
            <div className="step-card">
              <div className="step-num">2</div>
              <h4>Auto-Engine Analytics</h4>
              <p>Our client algorithms calculate distributions, correlation coefficients, anomalies, and quality score matrices instantly.</p>
            </div>
            
            <div className="step-arrow"></div>
            
            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Generate AI Insights</h4>
              <p>Inspect custom charts, download printable reports, and deploy trained pipeline models directly from the Hub.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiter Showcase Highlight Panel */}
      <section className="showcase-banner section-padding">
        <div className="container">
          <GlassCard className="showcase-glass-banner" glow="violet">
            <div className="showcase-banner-content">
              <h3>Portfolio Showcase Details</h3>
              <p>
                This application represents a <strong>production-grade architectural portfolio piece</strong> demonstrating:
              </p>
              <ul className="showcase-list">
                <li>✨ Complete client-side statistical analysis and type inference engine.</li>
                <li>📊 WebGL and HTML5 Canvas interactive charts with custom dark neon UI themes.</li>
                <li>🛡️ Secure sandboxed authentication, session verification, and simulated database schemas.</li>
                <li>🎯 Dynamic ML model hyperparameter tuners with live canvas learning progress charts.</li>
              </ul>
              <div className="showcase-actions">
                <GlowButton variant="outline" size="md" href="https://github.com/dsv2007">
                  View Source Code on GitHub
                </GlowButton>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section section-padding">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Unlock Your Data's Potential?</h2>
            <p>Upload a sample file and test the automated analyzer workspace right now.</p>
            <GlowButton variant="primary" size="lg" href="/signup">
              Get Started for Free
            </GlowButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
