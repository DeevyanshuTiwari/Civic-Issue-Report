import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { FiMapPin, FiCamera, FiBell } from 'react-icons/fi';
import { FiPlus } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <div className="home-container">
        <section className="hero-section-home">
          <h1 className="hero-title-home">See an issue? Report it.</h1>
          <p className="hero-subtitle-home">
            Help improve our city by reporting problems like potholes, broken streetlights, and overflowing bins. Your reports go directly to the municipal departments that can fix them.
          </p>
          <Link to="/report" className="report-btn-home">
            Report an Issue
          </Link>
        </section>

        <section className="how-it-works">
          <h2 className="section-title-home">How It Works</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon">
                <FiMapPin />
              </div>
              <h3 className="step-title">1. Set the Location</h3>
              <p className="step-description">
                Use your device's GPS for an automatic address, or enter the details manually.
              </p>
            </div>
            <div className="step-card">
              <div className="step-icon">
                <FiCamera />
              </div>
              <h3 className="step-title">2. Snap & Describe</h3>
              <p className="step-description">
                Take a photo, select a category, and add a brief description to provide clear details.
              </p>
            </div>
            <div className="step-card">
              <div className="step-icon">
                <FiBell />
              </div>
              <h3 className="step-title">3. Track Progress</h3>
              <p className="step-description">
                Receive notifications and track the status of your reported issues from "Submitted" to "Resolved".
              </p>
            </div>
          </div>
        </section>
      </div>
      <Link to="/report" className="fab">
        <FiPlus />
      </Link>
    </div>
  );
};

export default Home;

