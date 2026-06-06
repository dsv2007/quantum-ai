import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import './Reports.css';

const REPORTS_DATABASE = [
  {
    id: 'rep_001',
    title: 'Customer Churn Analytics Profile',
    date: '2026-06-05',
    records: 45000,
    features: 14,
    qualityScore: 92,
    analyst: 'Sandbox Admin',
    summary: 'Data profile details moderate right-skewness in customer tenure, coupled with highly correlated monthly charges and contract durations. An IQR scan flags 142 outlier samples within the total sales range.'
  },
  {
    id: 'rep_002',
    title: 'Housing Valuation Coefficient Model',
    date: '2026-06-02',
    records: 125000,
    features: 28,
    qualityScore: 97,
    analyst: 'Sandbox Admin',
    summary: 'Statistical checks confirm normal distributions across core target pricing, with extreme positive correlations to square footage metrics. Type consistency checks meet validation thresholds.'
  },
  {
    id: 'rep_003',
    title: 'Biometric Health Indicator Matrix',
    date: '2026-05-28',
    records: 18500,
    features: 8,
    qualityScore: 78,
    analyst: 'Sandbox Admin',
    summary: 'Analysis flags significant null rates (14%) within cholesterol columns. Heartbeat ranges indicate high skewness values, showing anomalous bounds outside Tukey IQR parameters.'
  }
];

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState(REPORTS_DATABASE[0]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadJSON = (report) => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(report, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `${report.id}_executive_report.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="reports-page container">
      {/* Printable Area - Hide other elements during print */}
      <div className="no-print">
        <div className="reports-header">
          <h2>Analytical Reports</h2>
          <p>Browse detailed records, export statistics, or print executive summaries.</p>
        </div>
      </div>

      <div className="reports-layout-grid">
        {/* Left Side: Report Selector */}
        <div className="reports-sidebar no-print">
          <h3>Generated Archives</h3>
          <div className="reports-list">
            {REPORTS_DATABASE.map(r => (
              <GlassCard 
                key={r.id} 
                onClick={() => setSelectedReport(r)}
                className={`report-selection-card ${selectedReport.id === r.id ? 'active' : ''}`}
                hover={true}
              >
                <div className="report-sel-meta">
                  <span className="report-sel-date">{r.date}</span>
                  <span className="report-sel-score">Quality: {r.qualityScore}%</span>
                </div>
                <h4>{r.title}</h4>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Right Side: Detailed Report Preview */}
        <div className="reports-main-panel">
          <GlassCard className="report-viewer-card" hover={false}>
            {/* Executive Report Header */}
            <div className="executive-report-header">
              <div className="report-top-meta">
                <span className="rep-id">REPORT ID: {selectedReport.id}</span>
                <span className="rep-date">GENERATED: {selectedReport.date}</span>
              </div>
              <h2 className="report-main-title">{selectedReport.title}</h2>
              <div className="report-author-meta">
                <span>Analyst: {selectedReport.analyst}</span>
                <span>System Node: Node-West-GPU-04</span>
              </div>
            </div>

            {/* Print Specific Title (Visible only when printing) */}
            <div className="print-only-title">
              <h1>QuantumAI Analytics Executive Report</h1>
              <p>Report ID: {selectedReport.id} | Generated: {selectedReport.date}</p>
              <hr />
            </div>

            {/* Profile Statistics Grid */}
            <div className="report-meta-grid">
              <div className="rep-meta-box">
                <span>Row Volume</span>
                <strong>{selectedReport.records.toLocaleString()}</strong>
              </div>
              <div className="rep-meta-box">
                <span>Column Features</span>
                <strong>{selectedReport.features}</strong>
              </div>
              <div className="rep-meta-box">
                <span>Quality Score</span>
                <strong>{selectedReport.qualityScore}%</strong>
              </div>
              <div className="rep-meta-box">
                <span>Validation Code</span>
                <strong>PASS-LEVEL-A</strong>
              </div>
            </div>

            {/* Executive Findings */}
            <div className="report-findings-section">
              <h3>I. Executive Findings</h3>
              <p>{selectedReport.summary}</p>
            </div>

            {/* Statistical Model Validation Table */}
            <div className="report-findings-section">
              <h3>II. Workspace Quality Verification</h3>
              <table className="report-print-table">
                <thead>
                  <tr>
                    <th>Verification Check</th>
                    <th>Status</th>
                    <th>Confidence Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Completeness Scan</td>
                    <td className="color-green font-bold">VERIFIED</td>
                    <td>99.2%</td>
                  </tr>
                  <tr>
                    <td>DataType Consistency</td>
                    <td className="color-green font-bold">VERIFIED</td>
                    <td>98.5%</td>
                  </tr>
                  <tr>
                    <td>Duplication Limit Check</td>
                    <td className="color-green font-bold">VERIFIED</td>
                    <td>100.0%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="report-disclaimer">
              <p>
                Disclaimer: This report summarizes data profiles processed client-side by the QuantumAI platform. Predictions and anomalous limits are computed using standard statistical packages in sandboxed environments.
              </p>
            </div>

            {/* Controls (Hidden during print) */}
            <div className="report-controls no-print">
              <GlowButton variant="primary" size="md" onClick={handlePrint}>
                🖨️ Print Executive Report
              </GlowButton>
              <GlowButton variant="secondary" size="md" onClick={() => handleDownloadJSON(selectedReport)}>
                📥 Download JSON Schema
              </GlowButton>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Reports;
