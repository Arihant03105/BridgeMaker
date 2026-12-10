import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiArrowRight, FiUser, FiSearch, FiMessageSquare, FiTrendingUp, FiCheck } from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb, FaUniversity, FaQuoteLeft, FaBook } from 'react-icons/fa';
import './ForPages.css';

export default function ForAcademicians() {
  const { openAuthModal } = useAuth();

  const pillars = [
    { icon: <FaUsers />, title: 'Engage Students', desc: 'Involve students in live projects and industry initiatives.', bg: '#EDE9FE', color: '#7C3AED' },
    { icon: <FaUniversity />, title: 'Collaborate', desc: 'Connect with industry partners for research, consultancy and events.', bg: '#D1FAE5', color: '#059669' },
    { icon: <FiTrendingUp />, title: 'Enhance Curriculum', desc: 'Gain industry insights to keep your academic programs relevant.', bg: '#FEF3C7', color: '#D97706' },
    { icon: <FiUser />, title: 'Build Your Network', desc: 'Connect with experts, fellow academicians and thought leaders.', bg: '#DBEAFE', color: '#2563EB' },
  ];

  const steps = [
    { num: '1', numClass: 's1', icon: <FiUser />, title: 'Create Your Profile', desc: 'Sign up and showcase your expertise, courses, research areas and institutional details.' },
    { num: '2', numClass: 's2', icon: <FiSearch />, title: 'Explore Opportunities', desc: 'Discover collaboration requests, industry projects, guest lectures, research partnerships and more.' },
    { num: '3', numClass: 's3', icon: <FiMessageSquare />, title: 'Connect & Collaborate', desc: 'Communicate with industry partners and other academicians to initiate collaborations.' },
    { num: '4', numClass: 's4', icon: <FiTrendingUp />, title: 'Create Impact', desc: 'Engage your students, contribute to innovation and track the outcomes of your collaborations.' },
  ];

  return (
    <div className="bm-for-page-section">
      <Navbar />

      {/* Hero Section */}
      <section className="bm-for-hero academics-bg">
        <div className="container-wide">
          <span className="section-badge" style={{ background: '#EDE9FE', color: '#6D28D9', borderColor: '#DDD6FE' }}>
            <FaUniversity style={{ fontSize: '0.7rem' }} />
            FOR ACADEMICIANS
          </span>

          <div className="bm-for-hero-grid">
            <div className="bm-for-hero-left">
              <h1 className="bm-for-hero-heading">
                Empower Education.<br />
                Enable <span className="highlight" style={{ color: '#7C3AED' }}>Real-World Impact.</span>
              </h1>
              <p className="bm-for-hero-subtitle">
                Bridge Maker helps academicians connect with industry, find collaboration opportunities, involve students in real-world projects and contribute to a future-ready education ecosystem.
              </p>

              <div className="bm-for-pillars-row">
                {pillars.map((p, i) => (
                  <div key={i} className="bm-for-pillar">
                    <div className="bm-for-pillar-icon" style={{ background: p.bg, color: p.color }}>
                      {p.icon}
                    </div>
                    <span className="bm-for-pillar-title">{p.title}</span>
                    <span className="bm-for-pillar-desc">{p.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bm-for-hero-right">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&auto=format&fit=crop&q=80"
                alt="Academician smiling at laptop"
                className="bm-for-hero-img"
              />

              {/* Floating Quote Card */}
              <div className="bm-for-float-pill center-left" style={{ maxWidth: '200px' }}>
                <p style={{ fontSize: '0.75rem', fontStyle: 'italic', color: '#334155', lineHeight: '1.3' }}>
                  "Bridging academia with industry for a brighter tomorrow."
                </p>
              </div>

              {/* Floating Features checklist badge */}
              <div className="bm-for-float-pill top-right">
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', padding: 0, margin: 0 }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#0A1E3F' }}>
                    <FiCheck style={{ color: '#0062FF' }} /> Industry Collaborations
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#0A1E3F' }}>
                    <FiCheck style={{ color: '#0062FF' }} /> Student Engagement
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#0A1E3F' }}>
                    <FiCheck style={{ color: '#0062FF' }} /> Research Opportunities
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#0A1E3F' }}>
                    <FiCheck style={{ color: '#0062FF' }} /> Real-World Learning
                  </li>
                </ul>
              </div>

              {/* Stacked books badge bottom right */}
              <div className="bm-for-float-pill bottom-right" style={{ background: '#0A1E3F', color: '#FFF', border: 'none' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontSize: '0.7rem', fontWeight: 700 }}>
                  <span style={{ color: '#93C5FD' }}>Research</span>
                  <span style={{ color: '#C4B5FD' }}>Innovation</span>
                  <span style={{ color: '#6EE7B7' }}>Student Success</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works for Academicians */}
      <section className="bm-for-hiw-section">
        <div className="container-wide">
          <span className="bm-for-hiw-header-tag" style={{ fontSize: '0.7rem', fontWeight: 800, color: '#7C3AED', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
            HOW IT WORKS FOR ACADEMICIANS
          </span>
          <div className="bm-for-hiw-header">
            <h2 className="bm-for-hiw-heading">
              A Simple Path to <span className="highlight" style={{ color: '#7C3AED' }}>Greater Collaboration</span>
            </h2>
            <p className="bm-for-hiw-subtitle">
              Get started in a few simple steps and unlock new opportunities for your institution and students.
            </p>
          </div>

          <div className="bm-for-steps-row">
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                <div className="bm-for-step-card">
                  <div className="bm-for-step-top-row">
                    <span className={`bm-for-step-number ${s.numClass}`}>{s.num}</span>
                    <span className="bm-for-step-icon">{s.icon}</span>
                  </div>
                  <h3 className="bm-for-step-title">{s.title}</h3>
                  <p className="bm-for-step-desc">{s.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="bm-for-step-arrow"><FiArrowRight /></div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Bottom Banner - Screenshot 5 */}
          <div className="bm-for-bottom-cta" style={{ background: 'linear-gradient(135deg, #F3EEFF 0%, #FFFFFF 60%, #EBF3FF 100%)', borderColor: '#DDD6FE' }}>
            <div className="bm-for-cta-left" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#7C3AED', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                TOGETHER FOR A STRONGER ACADEMIC ECOSYSTEM
              </span>
              <h3 className="bm-for-cta-heading">
                Let's Build the Future, <span style={{ color: '#7C3AED' }}>Together</span>
              </h3>
              <p className="bm-for-cta-desc">
                Join a growing community of academicians who are creating opportunities, driving innovation and shaping industry-ready talent.
              </p>
              <button
                type="button"
                className="bm-for-cta-btn"
                style={{ background: '#7C3AED', marginTop: '16px' }}
                onClick={() => openAuthModal('signup', ROLES.ACADEMIC)}
              >
                Join as an Academician <FiArrowRight />
              </button>
            </div>

            <div className="bm-for-cta-stats">
              <div className="bm-for-cta-stat">
                <FaBuilding className="bm-for-cta-stat-icon" style={{ color: '#7C3AED' }} />
                <div>
                  <span className="bm-for-cta-stat-num">500+</span>
                  <span className="bm-for-cta-stat-lbl">Academic Institutions</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaGraduationCap className="bm-for-cta-stat-icon" style={{ color: '#7C3AED' }} />
                <div>
                  <span className="bm-for-cta-stat-num">2K+</span>
                  <span className="bm-for-cta-stat-lbl">Faculty Members</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaUsers className="bm-for-cta-stat-icon" style={{ color: '#7C3AED' }} />
                <div>
                  <span className="bm-for-cta-stat-num">300+</span>
                  <span className="bm-for-cta-stat-lbl">Industry Partners</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaLightbulb className="bm-for-cta-stat-icon" style={{ color: '#7C3AED' }} />
                <div>
                  <span className="bm-for-cta-stat-num">1K+</span>
                  <span className="bm-for-cta-stat-lbl">Collaborative Projects</span>
                </div>
              </div>
            </div>

            <div className="bm-for-cta-handwriting">
              Knowledge<br/>Collaboration<br/>Real-World Impact
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
