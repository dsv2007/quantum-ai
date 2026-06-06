import React, { useState, useCallback } from 'react';
import Papa from 'papaparse';
import { useDropzone } from 'react-dropzone';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { analyzeDataset } from '../components/analysis/AnalysisEngine';
import './DataStudio.css';

const SAMPLE_CSV = `Age,Income,Experience,Sales,SatisfactionScore,Status
25,45000,2,120,4.2,Active
30,54000,5,150,3.8,Active
35,68000,8,220,4.5,Suspended
40,85000,12,310,4.7,Active
45,110000,15,420,4.9,Active
50,135000,20,530,3.2,Active
22,38000,1,90,4.0,Active
28,48000,4,140,4.1,Active
65,180000,38,820,2.1,Active
33,62000,7,180,4.3,Suspended
58,155000,25,610,4.6,Active
42,88000,13,290,4.2,Active
31,58000,6,160,3.9,Active
27,47000,3,130,4.0,Active
38,72000,9,240,4.4,Active
29,52000,4,140,4.2,Active
44,92000,14,320,4.5,Active
48,120000,17,460,4.8,Active
32,60000,6,170,4.1,Active
36,70000,8,210,4.3,Active`;

const DataStudio = () => {
  const [data, setData] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedCol, setSelectedCol] = useState('');

  const processCSVContent = (csvText, fileName = 'dataset.csv') => {
    setLoading(true);
    setTimeout(() => {
      Papa.parse(csvText, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.data && results.data.length > 0) {
            const keys = Object.keys(results.data[0]);
            setData(results.data);
            setHeaders(keys);
            
            // Run numerical and categorical statistical analysis
            const res = analyzeDataset(results.data, keys);
            setAnalysis(res);
            
            // Default select column for detailed histograms
            const firstNumCol = res.numericColumns[0] || keys[0];
            setSelectedCol(firstNumCol);
            setActiveTab('overview');
          }
          setLoading(false);
        },
        error: (err) => {
          alert('Error parsing CSV: ' + err.message);
          setLoading(false);
        }
      });
    }, 1500); // Simulated computation delay for wow spinner
  };

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        processCSVContent(e.target.result, file.name);
      };
      reader.readAsText(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    multiple: false
  });

  const loadDemoData = () => {
    processCSVContent(SAMPLE_CSV, 'demo_metrics.csv');
  };

  const resetData = () => {
    setData(null);
    setHeaders([]);
    setAnalysis(null);
  };

  return (
    <div className="datastudio-page container">
      {/* Title */}
      <div className="studio-header">
        <div>
          <h2>Automated Data Studio</h2>
          <p>Inspect distributions, correlation matrices, outlier metrics, and AI recommendations.</p>
        </div>
        {data && (
          <GlowButton variant="secondary" size="sm" onClick={resetData}>
            Clear Workspace
          </GlowButton>
        )}
      </div>

      {!data && !loading && (
        <div className="studio-dropzone-container">
          <div {...getRootProps()} className={`dropzone ${isDragActive ? 'drag-active' : ''}`}>
            <input {...getInputProps()} />
            <div className="dropzone-visual">📁</div>
            {isDragActive ? (
              <p className="dropzone-text primary">Drop the CSV file here...</p>
            ) : (
              <div>
                <p className="dropzone-text primary">Drag & Drop dataset CSV here</p>
                <p className="dropzone-text secondary">or click to browse local folders</p>
              </div>
            )}
            <span className="dropzone-limit">Supports standard tables up to 10MB</span>
          </div>

          <div className="studio-demo-invitation">
            <p>Don't have a dataset ready? Try our simulated recruiter demo data:</p>
            <GlowButton variant="outline" size="md" onClick={loadDemoData}>
              ⚡ Load Recruiter Demo Dataset
            </GlowButton>
          </div>
        </div>
      )}

      {loading && (
        <GlassCard className="studio-loading-card" glow="blue">
          <LoadingSpinner size="lg" text="Executing statistical engines, outlier calculations, and correlation algorithms..." />
        </GlassCard>
      )}

      {data && analysis && (
        <div className="studio-workspace">
          {/* Top Overview Badges */}
          <div className="workspace-overview-row">
            <GlassCard className="workspace-badge-card" hover={false}>
              <span className="w-badge-lbl">Total Samples</span>
              <span className="w-badge-val">{analysis.summary.totalRows.toLocaleString()}</span>
            </GlassCard>
            
            <GlassCard className="workspace-badge-card" hover={false}>
              <span className="w-badge-lbl">Features Matrix</span>
              <span className="w-badge-val">{analysis.summary.totalColumns}</span>
            </GlassCard>

            <GlassCard className="workspace-badge-card" hover={false}>
              <span className="w-badge-lbl">Quality Index</span>
              <span className="w-badge-val color-green">{analysis.summary.qualityScore.score}%</span>
            </GlassCard>

            <GlassCard className="workspace-badge-card" hover={false}>
              <span className="w-badge-lbl">Inference Columns</span>
              <span className="w-badge-val color-blue">{analysis.numericColumns.length} Num / {analysis.categoricalColumns.length} Cat</span>
            </GlassCard>
          </div>

          {/* Navigation Tabs */}
          <div className="workspace-tabs">
            <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
            <button className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}>Column Profiler</button>
            <button className={`tab-btn ${activeTab === 'correlations' ? 'active' : ''}`} onClick={() => setActiveTab('correlations')}>Correlations</button>
            <button className={`tab-btn ${activeTab === 'outliers' ? 'active' : ''}`} onClick={() => setActiveTab('outliers')}>Outliers</button>
            <button className={`tab-btn ${activeTab === 'insights' ? 'active' : ''}`} onClick={() => setActiveTab('insights')}>AI Insights</button>
            <button className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')}>Raw Preview</button>
          </div>

          {/* Tab Contents */}
          <GlassCard className="workspace-content-card" hover={false}>
            {/* 1. Overview Tab */}
            {activeTab === 'overview' && (
              <div className="tab-overview">
                <h3>Statistical Summary Profiles</h3>
                <p>Metrics computed using client mathematical algorithms. Data completeness meets validation criteria.</p>
                <div className="quality-breakdown">
                  <div className="quality-progress-item">
                    <span className="q-label">Data Completeness (Missing values checking)</span>
                    <div className="progress-bar-container">
                      <div className="progress-fill" style={{ width: `${analysis.summary.qualityScore.breakdown.completeness}%` }}></div>
                    </div>
                  </div>
                  <div className="quality-progress-item">
                    <span className="q-label">Format Consistency (DataType alignment)</span>
                    <div className="progress-bar-container">
                      <div className="progress-fill fill-purple" style={{ width: `${analysis.summary.qualityScore.breakdown.consistency}%` }}></div>
                    </div>
                  </div>
                  <div className="quality-progress-item">
                    <span className="q-label">Row Uniqueness (Duplicate entries scoring)</span>
                    <div className="progress-bar-container">
                      <div className="progress-fill fill-cyan" style={{ width: `${analysis.summary.qualityScore.breakdown.uniqueness}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Stats Column Profiler Tab */}
            {activeTab === 'stats' && (
              <div className="tab-stats">
                <h3>Mathematical Column Profiles</h3>
                <div className="table-responsive">
                  <table className="stats-table">
                    <thead>
                      <tr>
                        <th>Feature</th>
                        <th>Type</th>
                        <th>Mean</th>
                        <th>Median</th>
                        <th>Std Dev</th>
                        <th>Min</th>
                        <th>Max</th>
                        <th>Nulls (%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {headers.map(col => {
                        const stats = analysis.statistics[col];
                        return (
                          <tr key={col}>
                            <td className="font-bold">{col}</td>
                            <td><span className={`type-tag ${analysis.columnTypes[col]}`}>{analysis.columnTypes[col]}</span></td>
                            <td>{stats.type === 'numeric' ? stats.mean : 'N/A'}</td>
                            <td>{stats.type === 'numeric' ? stats.median : stats.mode}</td>
                            <td>{stats.type === 'numeric' ? stats.stdDev : 'N/A'}</td>
                            <td>{stats.type === 'numeric' ? stats.min : 'N/A'}</td>
                            <td>{stats.type === 'numeric' ? stats.max : 'N/A'}</td>
                            <td>{stats.missingPct}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. Correlations Tab */}
            {activeTab === 'correlations' && (
              <div className="tab-correlations">
                <h3>Pearson Correlation Coefficients</h3>
                <p>Grid representation of numerical features relationship matrix. (r ranges from -1.0 to +1.0)</p>
                {analysis.numericColumns.length < 2 ? (
                  <div className="no-data-warning">At least two numerical columns are required to calculate correlation scores.</div>
                ) : (
                  <div className="correlation-grid-wrapper">
                    <div className="correlation-grid" style={{ gridTemplateColumns: `120px repeat(${analysis.numericColumns.length}, 1fr)` }}>
                      {/* Header row */}
                      <div className="corr-cell corr-header-corner"></div>
                      {analysis.numericColumns.map(col => (
                        <div key={col} className="corr-cell corr-header">{col}</div>
                      ))}

                      {/* Matrix content */}
                      {analysis.numericColumns.map((rowCol, rIdx) => (
                        <React.Fragment key={rowCol}>
                          <div className="corr-cell corr-row-lbl">{rowCol}</div>
                          {analysis.numericColumns.map((colCol, cIdx) => {
                            const val = analysis.correlationMatrix.matrix[rIdx][cIdx];
                            const absVal = Math.abs(val);
                            let color = 'rgba(255,255,255,0.02)';
                            if (val > 0.5) color = `rgba(0, 212, 255, ${absVal * 0.4})`;
                            if (val < -0.5) color = `rgba(239, 68, 68, ${absVal * 0.4})`;
                            
                            return (
                              <div 
                                key={colCol} 
                                className="corr-cell corr-value" 
                                style={{ backgroundColor: color }}
                                title={`r = ${val}`}
                              >
                                {val.toFixed(2)}
                              </div>
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. Outliers Tab */}
            {activeTab === 'outliers' && (
              <div className="tab-outliers">
                <h3>Outliers / Anomalous Boundaries</h3>
                <p>Calculated using the IQR formula: Outlier &lt; Q1 - 1.5*IQR or Outlier &gt; Q3 + 1.5*IQR.</p>
                <div className="outliers-grid">
                  {analysis.numericColumns.map(col => {
                    const out = analysis.outliers[col];
                    return (
                      <div key={col} className="outlier-column-card">
                        <div className="outlier-card-header">
                          <span className="outlier-col-name">{col}</span>
                          <span className={`outlier-count-tag ${out.count > 0 ? 'alert' : ''}`}>
                            {out.count} flagged
                          </span>
                        </div>
                        <div className="outlier-bounds-row">
                          <div>
                            <span>Lower Limit</span>
                            <strong>{out.bounds.lower}</strong>
                          </div>
                          <div>
                            <span>Upper Limit</span>
                            <strong>{out.bounds.upper}</strong>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. AI Insights Tab */}
            {activeTab === 'insights' && (
              <div className="tab-insights">
                <h3>AI Recommendation Engine</h3>
                <p className="insights-subtitle">Rule-based analytical predictions parsed from column features.</p>
                <div className="insights-list">
                  {analysis.insights.map((ins, idx) => (
                    <div key={idx} className={`insight-card type-${ins.type}`}>
                      <div className="insight-card-header">
                        <span className="insight-icon">{ins.icon}</span>
                        <h4>{ins.title}</h4>
                        <span className="insight-confidence">{ins.confidence}% confidence</span>
                      </div>
                      <p>{ins.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Raw Preview Tab */}
            {activeTab === 'preview' && (
              <div className="tab-preview">
                <h3>Raw Sample Preview (First 20 rows)</h3>
                <div className="table-responsive">
                  <table className="preview-table">
                    <thead>
                      <tr>
                        {headers.map(h => <th key={h}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {data.slice(0, 20).map((row, idx) => (
                        <tr key={idx}>
                          {headers.map(h => (
                            <td key={h}>{row[h] !== null && row[h] !== undefined ? row[h].toString() : 'null'}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </GlassCard>
        </div>
      )}
    </div>
  );
};

export default DataStudio;
