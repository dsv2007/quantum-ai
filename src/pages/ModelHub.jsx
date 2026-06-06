import React, { useState, useEffect } from 'react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import './ModelHub.css';

const MODELS_DATA = [
  { id: 'xgb', name: 'XGBoost Classifier', icon: '🚀', category: 'Supervised', defaultAccuracy: 98.4, defaultLoss: 0.05, desc: 'Optimized gradient boosting framework. Best for tabular classifications.' },
  { id: 'rf', name: 'Random Forest Regressor', icon: '🌲', category: 'Supervised', defaultAccuracy: 96.2, defaultLoss: 0.08, desc: 'Ensemble forest modeling. Highly robust against tabular overfitting.' },
  { id: 'nn', name: 'Deep Neural Network', icon: '🧠', category: 'Supervised', defaultAccuracy: 99.1, defaultLoss: 0.02, desc: 'Multi-layer perceptron. Optimal for complex high-dimensionality patterns.' },
  { id: 'kmeans', name: 'K-Means Clusterer', icon: '🎯', category: 'Unsupervised', defaultAccuracy: 89.5, defaultLoss: 0.18, desc: 'Lloyds distance algorithm. Groups data points into cohesive clusters.' },
  { id: 'linear', name: 'ElasticNet Regression', icon: '📈', category: 'Supervised', defaultAccuracy: 85.1, defaultLoss: 0.25, desc: 'Combined L1 & L2 penalties. Predicts continuous values with feature selection.' }
];

const ModelHub = () => {
  const [selectedModel, setSelectedModel] = useState(MODELS_DATA[0]);
  const [learningRate, setLearningRate] = useState(0.01);
  const [estimators, setEstimators] = useState(100);
  const [maxDepth, setMaxDepth] = useState(6);
  const [isTraining, setIsTraining] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [loss, setLoss] = useState(0.8);
  const [history, setHistory] = useState([]);
  const [trainComplete, setTrainComplete] = useState(false);

  const handleTrain = () => {
    setIsTraining(true);
    setTrainComplete(false);
    setEpoch(0);
    setAccuracy(0.1);
    setLoss(0.9);
    setHistory([]);
  };

  useEffect(() => {
    if (!isTraining) return;

    if (epoch >= 20) {
      setIsTraining(false);
      setTrainComplete(true);
      return;
    }

    const timer = setTimeout(() => {
      setEpoch(prev => prev + 1);
      
      // Compute mathematical curves based on epochs and hyperparams
      // Learning rate affects training speed, maxDepth increases final accuracy, estimators reduce noise
      const lrMultiplier = Math.min(1.5, Math.max(0.5, learningRate * 100));
      const depthMultiplier = Math.min(1.05, 0.9 + (maxDepth / 40));
      
      const targetAccuracy = selectedModel.defaultAccuracy * depthMultiplier;
      const targetLoss = selectedModel.defaultLoss / depthMultiplier;

      const progress = (epoch + 1) / 20;
      
      // Easing curves
      const currentAcc = 0.1 + (targetAccuracy - 0.1) * (1 - Math.pow(1 - progress, 2));
      const currentLoss = 0.9 - (0.9 - targetLoss) * (1 - Math.pow(1 - progress, 3));

      const finalAcc = Math.min(100, currentAcc);
      const finalLoss = Math.max(0.001, currentLoss);

      setAccuracy(finalAcc);
      setLoss(finalLoss);

      setHistory(prev => [...prev, { epoch: epoch + 1, accuracy: finalAcc, loss: finalLoss }]);
    }, 300); // 300ms per epoch -> 6 seconds total training time

    return () => clearTimeout(timer);
  }, [isTraining, epoch, learningRate, maxDepth, estimators, selectedModel]);

  // Convert training history to SVG path points
  const getSvgPath = (key) => {
    if (history.length < 2) return '';
    const width = 300;
    const height = 150;
    const points = history.map((h, idx) => {
      const x = (idx / 19) * width;
      let y;
      if (key === 'accuracy') {
        y = height - (h.accuracy / 100) * height;
      } else {
        y = (h.loss / 1) * height; // Assuming max loss is 1.0
      }
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
  };

  return (
    <div className="modelhub-page container">
      <div className="hub-header">
        <h2>Neural Model Hub</h2>
        <p>Fine-tune model hyperparameters and monitor learning curves in real-time.</p>
      </div>

      <div className="hub-grid">
        {/* Left Column: Model List */}
        <div className="hub-column-left">
          <h3>Available Architectures</h3>
          <div className="models-list">
            {MODELS_DATA.map(m => (
              <GlassCard 
                key={m.id} 
                onClick={() => !isTraining && setSelectedModel(m)}
                className={`model-selection-card ${selectedModel.id === m.id ? 'active' : ''} ${isTraining ? 'disabled' : ''}`}
                hover={!isTraining}
              >
                <div className="model-sel-meta">
                  <span className="model-sel-icon">{m.icon}</span>
                  <div>
                    <h4>{m.name}</h4>
                    <span className="model-sel-cat">{m.category}</span>
                  </div>
                </div>
                <p className="model-sel-desc">{m.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Right Column: Hyperparameters & Visual Training Terminal */}
        <div className="hub-column-right">
          {/* Hyperparameters Config */}
          <GlassCard className="hyperparams-card" glow="blue">
            <h3>Hyperparameter Configurations</h3>
            <p className="arch-sub">Adjust parameters to influence the convergence speed and loss minimization curves.</p>
            
            <div className="params-form">
              <div className="param-group">
                <label>Learning Rate (eta): {learningRate}</label>
                <input 
                  type="range" 
                  min="0.001" 
                  max="0.1" 
                  step="0.005"
                  value={learningRate} 
                  onChange={(e) => setLearningRate(parseFloat(e.target.value))}
                  disabled={isTraining}
                />
                <span className="param-info">Controls step sizes during gradient optimization.</span>
              </div>

              <div className="params-row">
                <div className="param-group">
                  <label>Max Depth: {maxDepth}</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="15" 
                    value={maxDepth} 
                    onChange={(e) => setMaxDepth(parseInt(e.target.value) || 6)}
                    disabled={isTraining}
                  />
                </div>
                <div className="param-group">
                  <label>Estimators: {estimators}</label>
                  <input 
                    type="number" 
                    min="10" 
                    max="500" 
                    value={estimators} 
                    onChange={(e) => setEstimators(parseInt(e.target.value) || 100)}
                    disabled={isTraining}
                  />
                </div>
              </div>

              <GlowButton 
                variant="primary" 
                size="lg" 
                onClick={handleTrain} 
                disabled={isTraining}
                className="btn-train"
              >
                {isTraining ? `Training (Epoch ${epoch}/20)...` : '⚡ Fit Model on Workspace Data'}
              </GlowButton>
            </div>
          </GlassCard>

          {/* Visual Training Monitor */}
          {(isTraining || trainComplete || history.length > 0) && (
            <GlassCard className="training-monitor-card" glow="violet">
              <div className="monitor-header">
                <h3>Live Convergence Charts</h3>
                {isTraining && <span className="monitor-status pulsing">Training Node Active</span>}
                {trainComplete && <span className="monitor-status complete">Fitted Successful</span>}
              </div>

              <div className="monitor-metrics-row">
                <div className="mon-met-box">
                  <span>Epoch</span>
                  <strong>{epoch}/20</strong>
                </div>
                <div className="mon-met-box">
                  <span>Accuracy</span>
                  <strong className="color-green">{accuracy.toFixed(2)}%</strong>
                </div>
                <div className="mon-met-box">
                  <span>Log-Loss</span>
                  <strong className="color-orange">{loss.toFixed(4)}</strong>
                </div>
              </div>

              {/* Dynamic SVG Charts */}
              <div className="monitor-charts">
                <div className="mon-chart-box">
                  <h4>Accuracy Progress</h4>
                  <div className="chart-svg-wrapper">
                    <svg width="100%" height="150" viewBox="0 0 300 150">
                      <rect width="300" height="150" fill="rgba(0,0,0,0.2)" rx="4"/>
                      {/* Grid Lines */}
                      <line x1="0" y1="37.5" x2="300" y2="37.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      <line x1="0" y1="112.5" x2="300" y2="112.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      {/* Plot path */}
                      {history.length > 1 && (
                        <path 
                          d={getSvgPath('accuracy')} 
                          fill="none" 
                          stroke="var(--success)" 
                          strokeWidth="2"
                        />
                      )}
                    </svg>
                  </div>
                </div>

                <div className="mon-chart-box">
                  <h4>Loss Minimization</h4>
                  <div className="chart-svg-wrapper">
                    <svg width="100%" height="150" viewBox="0 0 300 150">
                      <rect width="300" height="150" fill="rgba(0,0,0,0.2)" rx="4"/>
                      {/* Grid Lines */}
                      <line x1="0" y1="37.5" x2="300" y2="37.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      <line x1="0" y1="112.5" x2="300" y2="112.5" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                      {/* Plot path */}
                      {history.length > 1 && (
                        <path 
                          d={getSvgPath('loss')} 
                          fill="none" 
                          stroke="var(--accent-orange)" 
                          strokeWidth="2"
                        />
                      )}
                    </svg>
                  </div>
                </div>
              </div>

              {/* cURL production deploy simulation */}
              {trainComplete && (
                <div className="api-deploy-simulation">
                  <h4>Production Integration Endpoint</h4>
                  <p>Incorporate the fitted classifier into any external pipeline using JSON REST protocol:</p>
                  <pre className="code-block">
                    <code>
{`curl -X POST https://api.quantum.ai/v1/predict \\
  -H "Authorization: Bearer ${localStorage.getItem('quantum_token') || 'USER_SECURE_TOKEN'}" \\
  -H "Content-Type: application/json" \\
  -d '{"model_id": "${selectedModel.id}_fitted", "data": [25, 45000, 2, 120, 4.2]}'`}
                    </code>
                  </pre>
                </div>
              )}
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModelHub;
