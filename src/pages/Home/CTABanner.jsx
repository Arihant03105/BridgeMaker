import React from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiArrowRight,
  FiBriefcase,
  FiBookOpen,
  FiUsers,
  FiBarChart2,
  FiAward,
  FiCheckCircle,
  FiTrendingUp
} from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaHandshake } from 'react-icons/fa';
import './FeaturesSection.css';

export default function CTABanner({ activeTab }) {
  const { openAuthModal } = useAuth();

  // Tab 1: Student CTA (Screenshot 3)
  if (activeTab === 'students') {
    return (
      <div className="bm-cta-student-banner">
        <div className="bm-cta-student-left">
          <span className="bm-cta-tag">READY TO BUILD YOUR FUTURE?</span>
          <h3 className="bm-cta-heading">
            Start Your Journey with <span className="highlight">Bridge Maker</span>
          </h3>
          <p className="bm-cta-subtext">
            Gain skills, find opportunities, connect with the right people and become industry-ready.
          </p>

          <div className="bm-cta-btns-row">
            <button
              type="button"
              className="bm-btn-cta-primary"
              onClick={() => openAuthModal('signup', ROLES.STUDENT)}
            >
              <span>Get Started</span>
              <FiArrowRight />
            </button>

            <button
              type="button"
              className="bm-btn-cta-secondary"
              onClick={() => {
                const el = document.getElementById('portal-cards');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Explore Opportunities</span>
            </button>
          </div>
        </div>

        <div className="bm-cta-student-right">
          <img
            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=450&auto=format&fit=crop&q=80"
            alt="Student on Bridge Maker"
            className="bm-cta-student-img"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=450&auto=format&fit=crop&q=80';
            }}
          />

          {/* Floating Pill 1 */}
          <div className="bm-cta-floating-badge badge-top-left">
            <div style={{ color: '#059669', fontSize: '1rem', display: 'flex' }}>
              <FiBriefcase />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800 }}>New Opportunities</div>
              <div style={{ fontSize: '0.65rem', color: '#64748B' }}>Added Daily</div>
            </div>
          </div>

          {/* Floating Pill 2 */}
          <div className="bm-cta-floating-badge badge-bottom-left">
            <div style={{ color: '#0062FF', fontSize: '1rem', display: 'flex' }}>
              <FiBookOpen />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800 }}>Learn</div>
              <div style={{ fontSize: '0.65rem', color: '#64748B' }}>New Skills</div>
            </div>
          </div>

          {/* Floating Pill 3 */}
          <div className="bm-cta-floating-badge badge-top-right">
            <div style={{ color: '#7C3AED', fontSize: '1rem', display: 'flex' }}>
              <FiUsers />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800 }}>Build</div>
              <div style={{ fontSize: '0.65rem', color: '#64748B' }}>Your Network</div>
            </div>
          </div>

          {/* Handwritten accent */}
          <div className="bm-cta-handwriting">
            Better<br />
            Skills<br />
            Brighter<br />
            Tomorrow
          </div>
        </div>
      </div>
    );
  }

  // Tab 2: Academic CTA (Screenshot 4)
  if (activeTab === 'academics') {
    return (
      <div className="bm-cta-academic-banner">
        <div className="bm-cta-academic-left">
          <div className="bm-cta-academic-icon-box">
            <FiBarChart2 />
          </div>
          <div>
            <span className="bm-cta-tag">EMPOWERING EDUCATORS</span>
            <h3 className="bm-cta-heading" style={{ fontSize: '2rem', marginBottom: '8px' }}>
              Shape <span className="highlight">Future-Ready Talent</span>
            </h3>
            <p className="bm-cta-subtext" style={{ marginBottom: 0 }}>
              With the right tools and insights, drive academic growth and create real-world impact.
            </p>
          </div>
        </div>

        <div className="bm-cta-academic-right">
          <button
            type="button"
            className="bm-btn-cta-primary"
            onClick={() => openAuthModal('signup', ROLES.ACADEMIC)}
          >
            <span>Get Started</span>
            <FiArrowRight />
          </button>

          <img
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=350&auto=format&fit=crop&q=80"
            alt="Educators collaboration"
            className="bm-cta-academic-img"
          />
        </div>
      </div>
    );
  }

  // Tab 3 & 4: Industry & Platform CTA (Screenshot 5)
  return (
    <div className="bm-cta-industry-banner">
      <div className="bm-cta-industry-top">
        <div>
          <span className="bm-cta-tag">LET'S BUILD TOGETHER</span>
          <h3 className="bm-cta-heading">
            Partner for a <span className="highlight">Skilled Tomorrow</span>
          </h3>
          <p className="bm-cta-subtext">
            Connect with bright minds, drive innovation and create real-world impact.
          </p>
        </div>

        <div>
          <button
            type="button"
            className="bm-btn-cta-primary"
            style={{ padding: '14px 32px', fontSize: '1rem' }}
            onClick={() => openAuthModal('signup', ROLES.INSTITUTION)}
          >
            <span>Become a Partner</span>
            <FiArrowRight />
          </button>
        </div>
      </div>

      {/* Stats Bottom Row */}
      <div className="bm-cta-industry-stats-bottom">
        <div className="bm-industry-stat-box">
          <FaGraduationCap className="bm-industry-stat-icon" />
          <div>
            <span className="bm-industry-stat-num">10K+</span>
            <span className="bm-industry-stat-name">Skilled Students</span>
          </div>
        </div>

        <div className="bm-industry-stat-box">
          <FaBuilding className="bm-industry-stat-icon" />
          <div>
            <span className="bm-industry-stat-num">500+</span>
            <span className="bm-industry-stat-name">Academic Partners</span>
          </div>
        </div>

        <div className="bm-industry-stat-box">
          <FiAward className="bm-industry-stat-icon" />
          <div>
            <span className="bm-industry-stat-num">300+</span>
            <span className="bm-industry-stat-name">Successful Placements</span>
          </div>
        </div>

        <div className="bm-industry-stat-box">
          <FaHandshake className="bm-industry-stat-icon" />
          <div>
            <span className="bm-industry-stat-num">100+</span>
            <span className="bm-industry-stat-name">Industry Collaborations</span>
          </div>
        </div>
      </div>
    </div>
  );
}
