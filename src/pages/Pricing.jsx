import React, { useState } from 'react';
import GlassCard from '../components/ui/GlassCard';
import GlowButton from '../components/ui/GlowButton';
import SectionHeader from '../components/ui/SectionHeader';
import './Pricing.css';

const FAQ_DATA = [
  { q: 'Is my dataset secure in your workspace?', a: 'Yes. All file uploads are parsed fully client-side inside your local browser memory using papa-parse compilation. Your dataset values are never sent to external servers, guaranteeing corporate data confidentiality.' },
  { q: 'How does the model simulator run model fitting?', a: 'We compile convergence paths inside your local client thread using relative training curves computed from hyperparameter values (learning rates, trees, estimators). This simulates production modeling pipelines without heavy infrastructure weights.' },
  { q: 'Can I hook up my fitted model directly to a production API?', a: 'Yes. The Model Hub provides simulated API endpoints complete with custom JSON request schemas and cURL templates, allowing you to mock integrations in enterprise systems.' },
  { q: 'How does the PDF reporting tool work?', a: 'Reports compile summaries into an executive layout. Clicking Print opens browser system printer outputs styled via CSS media print directives, allowing clean exports to paper or PDF files.' }
];

const Pricing = () => {
  const [annualBilling, setAnnualBilling] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="pricing-page container">
      {/* Title */}
      <SectionHeader 
        badge="Pricing Plans"
        title="Enterprise Packages"
        subtitle="Scale your data pipelines, automate statistics, and deploy sandboxed ML models."
      />

      {/* Toggle */}
      <div className="billing-toggle-container">
        <span className={!annualBilling ? 'active' : ''}>Monthly</span>
        <button 
          className={`billing-toggle-btn ${annualBilling ? 'checked' : ''}`}
          onClick={() => setAnnualBilling(!annualBilling)}
          aria-label="Toggle annual billing"
        >
          <span className="toggle-slider"></span>
        </button>
        <span className={annualBilling ? 'active' : ''}>
          Annually <span className="save-badge">Save 20%</span>
        </span>
      </div>

      {/* Pricing Grids */}
      <div className="pricing-grid">
        {/* Starter Plan */}
        <GlassCard className="pricing-card" hover={true}>
          <div className="p-card-header">
            <h3>Starter Node</h3>
            <p>For independent developers exploring automated analytics.</p>
          </div>
          <div className="p-card-price">
            <strong>$0</strong>
            <span>/ forever</span>
          </div>
          <ul className="p-card-features">
            <li>✨ 5 client-side dataset uploads / month</li>
            <li>📊 Basic statistical profiling metrics</li>
            <li>🔗 Pearson correlation matrix overview</li>
            <li>❌ Model Hub hyperparameter training</li>
            <li>❌ Printable executive report summaries</li>
          </ul>
          <GlowButton variant="secondary" size="md" href="/signup" className="p-btn">
            Get Started Free
          </GlowButton>
        </GlassCard>

        {/* Professional Plan */}
        <GlassCard className="pricing-card featured" hover={true} glow="violet">
          <div className="featured-banner">Most Popular</div>
          <div className="p-card-header">
            <h3>Professional Sandbox</h3>
            <p>For data engineers seeking rapid model validation sandboxes.</p>
          </div>
          <div className="p-card-price">
            <strong>${annualBilling ? '39' : '49'}</strong>
            <span>/ month</span>
          </div>
          <ul className="p-card-features">
            <li>✨ Unlimited CSV / JSON dataset parses</li>
            <li>📊 Full statistical profiles & Sparklines</li>
            <li>🔗 Pearson matrix correlation heatmaps</li>
            <li>⚠️ Tukey box plot IQR outlier scanners</li>
            <li>⚡ Model Hub training simulations & API hooks</li>
            <li>📝 PDF executive report formatting</li>
          </ul>
          <GlowButton variant="primary" size="md" href="/signup" className="p-btn">
            Unlock Pro Access
          </GlowButton>
        </GlassCard>

        {/* Enterprise Plan */}
        <GlassCard className="pricing-card" hover={true}>
          <div className="p-card-header">
            <h3>Enterprise Matrix</h3>
            <p>For corporate organizations requiring scale infrastructure.</p>
          </div>
          <div className="p-card-price">
            <strong>${annualBilling ? '159' : '199'}</strong>
            <span>/ month</span>
          </div>
          <ul className="p-card-features">
            <li>✨ All Professional sandbox tools</li>
            <li>🏢 Multi-user workspace synchronization</li>
            <li>🛡️ Simulated single sign-on (SSO)</li>
            <li>📞 Dedicated developer SLA support channels</li>
            <li>🔒 Encrypted localStorage session vaults</li>
          </ul>
          <GlowButton variant="secondary" size="md" href="/signup" className="p-btn">
            Contact Enterprise Sales
          </GlowButton>
        </GlassCard>
      </div>

      {/* FAQ Section */}
      <section className="faq-section section-padding">
        <SectionHeader 
          title="Frequently Answered Inquiries"
          subtitle="Answers to common architectural questions regarding our sandboxed ML platform."
          align="center"
        />

        <div className="faq-list">
          {FAQ_DATA.map((faq, idx) => (
            <div key={idx} className="faq-item">
              <button className="faq-question" onClick={() => toggleFaq(idx)}>
                <span>{faq.q}</span>
                <span className={`faq-arrow ${openFaq === idx ? 'open' : ''}`}>▼</span>
              </button>
              <div className={`faq-answer ${openFaq === idx ? 'open' : ''}`}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Pricing;
