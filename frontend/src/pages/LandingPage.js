import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiCamera, FiBell } from 'react-icons/fi';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="header-container">
          <h1 className="logo">Civic Reporter</h1>
          <Link to="/login" className="login-btn">Login</Link>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Your City, Your Voice.</h1>
          <p className="hero-subtitle">
            Empowering communities to report and resolve local issues together. See a problem? Report it in seconds.
          </p>
          <Link to="/login" className="cta-button">Report an Issue</Link>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">A Better Way to Build a Better City</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FiMapPin />
            </div>
            <h3 className="feature-title">Pinpoint Problems</h3>
            <p className="feature-description">
              Use our interactive map to drop a pin on the exact location of a civic issue, from potholes to faulty streetlights.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FiCamera />
            </div>
            <h3 className="feature-title">Provide Proof</h3>
            <p className="feature-description">
              Snap a photo directly from your phone and attach it to your report to give city officials a clear view of the problem.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FiBell />
            </div>
            <h3 className="feature-title">Track to Resolution</h3>
            <p className="feature-description">
              Get real-time updates as your report is received, reviewed, and resolved. See the direct impact of your contribution.
            </p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2 className="section-title">For the People, By the People</h2>
        <p className="about-text">
          Civic Reporter was born from a simple idea: that citizens are the true experts of their neighborhoods. We provide the platform to bridge the gap between residents and municipal services, creating a more responsive, transparent, and collaborative government. Every report you make helps build a stronger, safer, and more beautiful community for everyone.
        </p>
      </section>

      <footer className="landing-footer">
        <p>© 2024 Civic Reporter. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;

