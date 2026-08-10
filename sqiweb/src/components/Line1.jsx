import React from 'react'
import { FaGraduationCap, FaStar, FaShieldAlt } from 'react-icons/fa';
import './Line1.css';

function line1() {
  return (
    <div className="line1-container">
      <div className="line1-content">
        {/* Left Section: Branding & Tagline */}
        <div className="line1-left">
          <span className="line1-subtitle">SQI COLLEGE OF ICT</span>
          <h1 className="line1-title">
            Making Africa a Tech Continent.
          </h1>
          <p className="line-accent">One Mind at a Time.</p>
        </div>

        {/* Right Section: Key Metrics & Highlights */}
        <div className="line1-right">
          <div className="metric-item">
            <FaGraduationCap className="metric-icon" />
            <span className="metric-highlight">80k+</span>
            <span className="metric-label">Graduates</span>
          </div>

          <div className="metric-divider" />

          <div className="metric-item">
            <FaStar className="metric-icon" />
            <span className="metric-label">Google Rated 4.9/5</span>
          </div>

          <div className="metric-divider" />

          <div className="metric-item">
            <FaShieldAlt className="metric-icon" />
            <span className="metric-label">NBTE Accredited</span>
          </div>
        </div>
      </div>
    </div>

  )
}

export default line1
