import React from 'react';
import { FiCheck, FiTarget, FiGlobe } from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb, FaUniversity } from 'react-icons/fa';
import Logo from '../../components/Common/Logo';
import './AboutSection.css';

export default function AboutSection() {
  return (
    <section id="about-section" className="bm-about-section">
      <div className="container-wide">
        {/* Top Grid: Text + Visual */}
        <div className="bm-about-grid">
          {/* Left Column */}
          <div className="bm-about-left">
            <span className="section-badge">
              <FaUniversity style={{ fontSize: '0.7rem' }} />
              ABOUT BRIDGE MAKER
            </span>

            <h2 className="bm-about-heading">
              Building Bridges Between<br />
              Talent and Opportunity
            </h2>

            <p className="bm-about-text">
              Bridge Maker is a unified platform that connects students, academicians and industries to learn, collaborate and create real-world opportunities. We aim to bridge the gap between academic learning and industry needs, empowering individuals and institutions to grow together.
            </p>

            <div className="bm-about-stats-row">
              <div className="bm-about-stat">
                <div className="bm-about-stat-icon blue"><FaGraduationCap /></div>
                <div>
                  <span className="bm-about-stat-num">10K+</span>
                  <span className="bm-about-stat-lbl">Students</span>
                </div>
              </div>
              <div className="bm-about-stat">
                <div className="bm-about-stat-icon purple"><FaBuilding /></div>
                <div>
                  <span className="bm-about-stat-num">500+</span>
                  <span className="bm-about-stat-lbl">Academic Institutions</span>
                </div>
              </div>
              <div className="bm-about-stat">
                <div className="bm-about-stat-icon green"><FaUsers /></div>
                <div>
                  <span className="bm-about-stat-num">300+</span>
                  <span className="bm-about-stat-lbl">Industry Partners</span>
                </div>
              </div>
              <div className="bm-about-stat">
                <div className="bm-about-stat-icon amber"><FaLightbulb /></div>
                <div>
                  <span className="bm-about-stat-num">1K+</span>
                  <span className="bm-about-stat-lbl">Opportunities</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Composite */}
          <div className="bm-about-right">
            <div className="bm-about-visual-card">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&auto=format&fit=crop&q=80"
                alt="Students collaborating"
                className="bm-about-main-img"
              />
              <div className="bm-about-visual-overlay">
                {/* Left floating list */}
                <div className="bm-about-float-card">
                  <ul className="bm-about-float-list">
                    <li><span className="dot" style={{ background: '#0062FF' }}></span> Students</li>
                    <li><span className="dot" style={{ background: '#7C3AED' }}></span> Academicians</li>
                    <li><span className="dot" style={{ background: '#D97706' }}></span> Industries</li>
                  </ul>
                </div>

                {/* Right logo + checks card */}
                <div className="bm-about-logo-badge">
                  <Logo size="small" linkTo={null} />
                  <ul className="bm-about-logo-checks">
                    <li><FiCheck style={{ color: '#0062FF' }} /> More Opportunities</li>
                    <li><FiCheck style={{ color: '#059669' }} /> Stronger Collaboration</li>
                    <li><FiCheck style={{ color: '#7C3AED' }} /> Real-World Impact</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Books / Tags visual row */}
            <div className="bm-about-books-visual" style={{ background: '#F4F8FF', borderRadius: '16px', border: '1px solid #E2E8F0' }}>
              <div className="bm-about-books-stack">
                <div className="bm-about-book" style={{ background: '#0062FF' }}>Learn</div>
                <div className="bm-about-book" style={{ background: '#059669' }}>Collaborate</div>
                <div className="bm-about-book" style={{ background: '#7C3AED' }}>Grow</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Mission & Vision Cards */}
        <div className="bm-about-mv-row">
          {/* Our Mission */}
          <div className="bm-mv-card">
            <div className="bm-mv-card-header">
              <div className="bm-mv-icon mission"><FiTarget /></div>
              <span className="bm-mv-tag">OUR MISSION</span>
            </div>
            <h3 className="bm-mv-title">
              Empower Through<br />Connection
            </h3>
            <p className="bm-mv-desc">
              To create a collaborative ecosystem that empowers students, academicians and industry partners by providing access to opportunities, resources and real-world experiences, helping them unlock their full potential.
            </p>
          </div>

          {/* Our Vision */}
          <div className="bm-mv-card">
            <div className="bm-mv-card-header">
              <div className="bm-mv-icon vision"><FiGlobe /></div>
              <span className="bm-mv-tag" style={{ color: '#7C3AED' }}>OUR VISION</span>
            </div>
            <h3 className="bm-mv-title">
              A Brighter, More<br />Connected Tomorrow
            </h3>
            <p className="bm-mv-desc">
              To be the leading platform that bridges the gap between education and industry, fostering a future where talent, innovation and collaboration drive meaningful impact in society.
            </p>
            <div className="bm-mv-visual">
              <span className="bm-mv-float-pill">Opportunities for All</span>
              <span className="bm-mv-float-pill">Stronger Communities</span>
              <span className="bm-mv-float-pill">Real-World Impact</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
