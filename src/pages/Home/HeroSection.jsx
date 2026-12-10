import React, { useState } from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiArrowRight, FiPlay, FiTrendingUp, FiX } from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry } from 'react-icons/fa';
import Logo from '../../components/Common/Logo';
import './HeroSection.css';

export default function HeroSection({ onSelectCategory }) {
  const { openAuthModal } = useAuth();
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const handleCategoryClick = (category) => {
    if (onSelectCategory) {
      onSelectCategory(category);
    }
    const el = document.getElementById('features-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bm-hero-section">
      <div className="container-wide">
        <div className="bm-hero-grid">
          {/* Left Column Content */}
          <div className="bm-hero-left">
            {/* Top Pill Badge */}
            <div className="bm-hero-pill-badge">
              <span className="bm-hero-pill-dot"></span>
              <span>Connecting Talent • Building Opportunities</span>
            </div>

            {/* Main Headline */}
            <h1 className="bm-hero-heading">
              Bridge <span className="bm-hero-heading-gradient">Skills</span><br />
              Build Futures
            </h1>

            {/* Subtitle */}
            <p className="bm-hero-subtitle">
              Bridge Maker connects students, academicians and industries on a single platform to learn, collaborate and create real opportunities for a better tomorrow.
            </p>

            {/* CTA Buttons */}
            <div className="bm-hero-actions">
              <button
                type="button"
                className="bm-btn-primary-hero"
                onClick={() => openAuthModal('signup', ROLES.STUDENT)}
              >
                <span>Get Started</span>
                <FiArrowRight />
              </button>

              <button
                type="button"
                className="bm-btn-secondary-hero"
                onClick={() => setVideoModalOpen(true)}
              >
                <span className="bm-btn-play-icon">
                  <FiPlay />
                </span>
                <span>Watch Video</span>
              </button>
            </div>

            {/* Stats Counter Bar */}
            <div className="bm-hero-stats">
              <div className="bm-hero-stat-item">
                <span className="bm-hero-stat-number">10K+</span>
                <span className="bm-hero-stat-label">Students</span>
              </div>
              <div className="bm-hero-stat-item">
                <span className="bm-hero-stat-number">500+</span>
                <span className="bm-hero-stat-label">Industries</span>
              </div>
              <div className="bm-hero-stat-item">
                <span className="bm-hero-stat-number">300+</span>
                <span className="bm-hero-stat-label">Academic Partners</span>
              </div>
              <div className="bm-hero-stat-item">
                <span className="bm-hero-stat-number">5K+</span>
                <span className="bm-hero-stat-label">Opportunities</span>
              </div>
            </div>
          </div>

          {/* Right Column Visual Graphic */}
          <div className="bm-hero-right">
            <div className="bm-hero-visual-card">
              <img
                src="/assets/images/hero_banner_bg.jpg"
                alt="Bridge Maker — Connecting Talent. Building Tomorrow."
                className="bm-hero-full-banner-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoModalOpen && (
        <div className="auth-overlay" onClick={() => setVideoModalOpen(false)}>
          <div
            className="auth-modal"
            style={{ maxWidth: '720px', padding: '0', overflow: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #E2E8F0',
              background: '#0B1E3D',
              color: '#FFFFFF'
            }}>
              <h3 style={{ color: '#FFFFFF', fontSize: '1.1rem', margin: 0 }}>
                Bridge Maker — Platform Overview
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                style={{ color: '#FFFFFF', fontSize: '1.25rem', display: 'flex' }}
              >
                <FiX />
              </button>
            </div>
            <div style={{ padding: '24px', background: '#0A192F', textAlign: 'center' }}>
              <div style={{
                position: 'relative',
                paddingBottom: '56.25%',
                height: 0,
                borderRadius: '12px',
                overflow: 'hidden',
                background: '#1E293B',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}>
                <iframe
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="Bridge Maker Introduction"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
