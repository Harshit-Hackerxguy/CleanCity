import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiLocationMarker, HiMap, HiLightningBolt, HiShieldCheck, HiChartBar } from 'react-icons/hi';
import ParticleBackground from '../components/ui/ParticleBackground';
import { api } from '../utils/api';
import './LandingPage.css';

export default function LandingPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.getStats().then(res => setStats(res.data)).catch(() => {});
  }, []);

  const steps = [
    { icon: <HiLocationMarker />, title: 'Spot & Report', description: 'See garbage? Mark the location on the map and upload a photo to create an instant report.' },
    { icon: <HiShieldCheck />, title: 'Claim & Clean', description: 'Volunteers browse the map, claim dirty spots, and take action to clean them up.' },
    { icon: <HiChartBar />, title: 'Track & Earn', description: 'Watch real-time progress on the dashboard. Earn points and badges for every contribution.' }
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <ParticleBackground />
        <div className="hero-gradient" />
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="hero-badge-dot"></span>
            Real-time • Community Driven
          </motion.div>
          
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Make Your City{' '}
            <span className="hero-highlight">Cleaner</span>,{' '}
            <br />
            One Report at a Time
          </motion.h1>
          
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            A real-time platform connecting citizens, volunteers, and authorities 
            to identify, track, and clean garbage spots across the city.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Link to="/map" className="btn btn-primary btn-lg" id="hero-report-btn">
              <HiLocationMarker /> Report Now
            </Link>
            <Link to="/map" className="btn btn-secondary btn-lg" id="hero-map-btn">
              <HiMap /> View Map
            </Link>
          </motion.div>
        </div>

        {/* Stats Ticker */}
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="hero-stat">
            <span className="hero-stat-value">{stats?.total || '—'}</span>
            <span className="hero-stat-label">Total Reports</span>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <span className="hero-stat-value">{stats?.inProgress || '—'}</span>
            <span className="hero-stat-label">In Progress</span>
          </div>
          <div className="hero-stat-divider"></div>
          <div className="hero-stat">
            <span className="hero-stat-value">{stats?.cleaned || '—'}</span>
            <span className="hero-stat-label">Cleaned</span>
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="how-it-works section" id="how-it-works">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">How it works</span>
            <h2 className="section-title">Three Steps to a Cleaner City</h2>
            <p className="section-subtitle">
              It all starts with one person noticing. It ends with an entire community taking action.
            </p>
          </motion.div>

          <div className="steps-grid">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="step-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">{step.icon}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-tag">Features</span>
            <h2 className="section-title">Built for Impact</h2>
          </motion.div>

          <div className="features-grid">
            {[
              { icon: '🗺️', title: 'Interactive Map', desc: 'See all reports on a real-time map with severity-colored markers and clustering.' },
              { icon: '⚡', title: 'Real-Time Updates', desc: 'Instant notifications via WebSocket. No page refresh needed.' },
              { icon: '🏆', title: 'Gamification', desc: 'Earn points and badges for reporting and cleaning up spots.' },
              { icon: '🔥', title: 'Heatmap View', desc: 'Visualize the most polluted areas with a dynamic heat overlay.' },
              { icon: '📊', title: 'Live Dashboard', desc: 'Track community progress with real-time stats and charts.' },
              { icon: '📱', title: 'Mobile Ready', desc: 'Fully responsive design that works beautifully on any device.' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card glass-card-light"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
              >
                <span className="feature-icon">{feature.icon}</span>
                <h4 className="feature-title">{feature.title}</h4>
                <p className="feature-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <motion.div
            className="cta-card glass-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <HiLightningBolt className="cta-bolt" />
            <h2 className="cta-title">Ready to Make a Difference?</h2>
            <p className="cta-text">
              Join the growing community of citizens taking action against garbage pollution.
            </p>
            <Link to="/map" className="btn btn-primary btn-lg">
              <HiMap /> Open Map & Start
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="footer-logo">🌿</span>
              <span className="footer-name">CleanCity</span>
            </div>
            <p className="footer-tagline">Making cities cleaner, one report at a time.</p>
            <p className="footer-copy">© 2026 CleanCity. Built for a cleaner future.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
