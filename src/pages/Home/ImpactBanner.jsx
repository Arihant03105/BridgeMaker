import React from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb } from 'react-icons/fa';
import './HowItWorks.css';

export default function ImpactBanner() {
  const { openAuthModal } = useAuth();

  return (
    <section className="bm-impact-banner-section">
      <div className="container-wide">
        <div className="bm-impact-banner">
          {/* Left: Heading & Stats */}
          <div className="bm-impact-left">
            <h3 className="bm-impact-heading">
              Together, We Are Building Impact
            </h3>
            <div className="bm-impact-stats-row">
              <div className="bm-impact-stat-item">
                <FaGraduationCap className="bm-impact-stat-icon" />
                <span className="bm-impact-stat-val">10K+</span>
                <span className="bm-impact-stat-lbl">Students</span>
              </div>
              <div className="bm-impact-stat-item">
                <FaBuilding className="bm-impact-stat-icon" />
                <span className="bm-impact-stat-val">500+</span>
                <span className="bm-impact-stat-lbl">Industries</span>
              </div>
              <div className="bm-impact-stat-item">
                <FaUsers className="bm-impact-stat-icon" />
                <span className="bm-impact-stat-val">300+</span>
                <span className="bm-impact-stat-lbl">Academic Partners</span>
              </div>
              <div className="bm-impact-stat-item">
                <FaLightbulb className="bm-impact-stat-icon" />
                <span className="bm-impact-stat-val">5K+</span>
                <span className="bm-impact-stat-lbl">Opportunities</span>
              </div>
            </div>
          </div>

          {/* Middle: Statement */}
          <div className="bm-impact-middle">
            <span className="bm-impact-quote-line">Real Connections.</span>
            <span className="bm-impact-quote-line">Real Opportunities.</span>
            <span className="bm-impact-quote-line highlight">A Stronger Tomorrow.</span>
          </div>

          {/* Right: Action & Image */}
          <div className="bm-impact-right">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&auto=format&fit=crop&q=80"
              alt="Modern Campus Architecture"
              className="bm-impact-campus-img"
            />
            <button
              type="button"
              className="bm-impact-cta-btn"
              onClick={() => openAuthModal('signup', ROLES.STUDENT)}
            >
              <div className="bm-impact-cta-circle">
                <FiArrowRight />
              </div>
              <span>Be a Part of the Change</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
