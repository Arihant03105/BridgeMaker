import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiArrowRight, FiUser, FiSearch, FiMessageSquare, FiTrendingUp, FiCheck, FiBriefcase } from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb, FaUniversity, FaRocket, FaBriefcase } from 'react-icons/fa';
import './ForPages.css';

export default function ForIndustries() {
  const { openAuthModal } = useAuth();

  const pillars = [
    { icon: <FaUsers />, title: 'Access Pre-Vetted Talent', desc: 'Find skilled, motivated students across top institutions.', bg: '#FEF3C7', color: '#D97706' },
    { icon: <FaUniversity />, title: 'Academic Collaboration', desc: 'Partner on R&D, consultancy, curriculum design and labs.', bg: '#DBEAFE', color: '#2563EB' },
    { icon: <FaBriefcase />, title: 'Post Jobs & Internships', desc: 'List openings with precision role-matching and streamlined hiring.', bg: '#FFE4E6', color: '#E11D48' },
    { icon: <FiTrendingUp />, title: 'Corporate Branding', desc: 'Host hackathons, webinars and challenges to build campus presence.', bg: '#D1FAE5', color: '#059669' },
  ];

  const steps = [
    { num: '1', numClass: 's1', icon: <FaBuilding />, title: 'Register Your Company', desc: 'Create a verified industry profile showcasing your brand, open roles and project requirements.' },
    { num: '2', numClass: 's2', icon: <FiSearch />, title: 'Post Opportunities & Projects', desc: 'Publish internships, full-time jobs, live industry problems or research grant proposals.' },
    { num: '3', numClass: 's3', icon: <FiUser />, title: 'Review & Connect', desc: 'Filter pre-assessed candidates and collaborate directly with academic departments and faculty.' },
    { num: '4', numClass: 's4', icon: <FaRocket />, title: 'Scale & Innovate', desc: 'Hire top talent, solve complex challenges and build an enduring university recruitment pipeline.' },
  ];

  return (
    <div className="bm-for-page-section">
      <Navbar />

      {/* Hero Section */}
      <section className="bm-for-hero academics-bg" style={{ background: 'linear-gradient(135deg, #FFFBEB 0%, #FFFFFF 50%, #FEF3C7 100%)' }}>
        <div className="container-wide">
          <span className="section-badge" style={{ background: '#FEF3C7', color: '#B45309', borderColor: '#FDE68A' }}>
            <FaBuilding style={{ fontSize: '0.7rem' }} />
            FOR INDUSTRIES
          </span>

          <div className="bm-for-hero-grid">
            <div className="bm-for-hero-left">
              <h1 className="bm-for-hero-heading">
                Hire Talent.<br />
                Drive <span className="highlight" style={{ color: '#D97706' }}>Industry Innovation.</span>
              </h1>
              <p className="bm-for-hero-subtitle">
                Bridge Maker connects forward-thinking companies with top academic institutions and skilled students for internships, hiring, and cutting-edge collaborative projects.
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
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&auto=format&fit=crop&q=80"
                alt="Industry professionals collaborating"
                className="bm-for-hero-img"
              />

              {/* Floating Quote Card */}
              <div className="bm-for-float-pill center-left" style={{ maxWidth: '210px' }}>
                <p style={{ fontSize: '0.75rem', fontStyle: 'italic', color: '#334155', lineHeight: '1.3' }}>
                  "Bridge Maker gives us direct access to verified campus talent and research teams."
                </p>
              </div>

              {/* Floating Features checklist badge */}
              <div className="bm-for-float-pill top-right">
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '4px', padding: 0, margin: 0 }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#0A1E3F' }}>
                    <FiCheck style={{ color: '#D97706' }} /> Verified Candidates
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#D97706' }}>
                    <FiCheck style={{ color: '#D97706' }} /> Fast-track Hiring
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#D97706' }}>
                    <FiCheck style={{ color: '#D97706' }} /> Academic R&D
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.72rem', fontWeight: 700, color: '#D97706' }}>
                    <FiCheck style={{ color: '#D97706' }} /> Campus Hackathons
                  </li>
                </ul>
              </div>

              <div className="bm-for-hero-handwriting">
                Innovate<br/>Recruit<br/>Scale
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works for Industries */}
      <section className="bm-for-hiw-section">
        <div className="container-wide">
          <span className="bm-for-hiw-header-tag" style={{ fontSize: '0.7rem', fontWeight: 800, color: '#D97706', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
            HOW IT WORKS FOR INDUSTRIES
          </span>
          <div className="bm-for-hiw-header">
            <h2 className="bm-for-hiw-heading">
              A Streamlined Gateway to <span className="highlight" style={{ color: '#D97706' }}>Top Campus Talent</span>
            </h2>
            <p className="bm-for-hiw-subtitle">
              Connect with leading colleges, evaluate skilled students, and partner on high-impact projects.
            </p>
          </div>

          <div className="bm-for-steps-row">
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                <div className="bm-for-step-card">
                  <div className="bm-for-step-top-row">
                    <span className={`bm-for-step-number ${s.numClass}`} style={{ background: '#D97706' }}>{s.num}</span>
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

          {/* Bottom Banner */}
          <div className="bm-for-bottom-cta" style={{ background: 'linear-gradient(135deg, #FFFBEB 0%, #FFFFFF 60%, #FEF3C7 100%)', borderColor: '#FDE68A' }}>
            <div className="bm-for-cta-left" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#D97706', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>
                TRANSFORM YOUR CAMPUS HIRING & INNOVATION
              </span>
              <h3 className="bm-for-cta-heading">
                Partner with 500+ <span style={{ color: '#D97706' }}>Institutions</span>
              </h3>
              <p className="bm-for-cta-desc">
                Post your openings, host hackathons, sponsor student projects, and discover future leaders today.
              </p>
              <button
                type="button"
                className="bm-for-cta-btn"
                style={{ background: '#D97706', marginTop: '16px' }}
                onClick={() => openAuthModal('signup', ROLES.INSTITUTION)}
              >
                Join as an Industry Partner <FiArrowRight />
              </button>
            </div>

            <div className="bm-for-cta-stats">
              <div className="bm-for-cta-stat">
                <FaBuilding className="bm-for-cta-stat-icon" style={{ color: '#D97706' }} />
                <div>
                  <span className="bm-for-cta-stat-num">300+</span>
                  <span className="bm-for-cta-stat-lbl">Active Companies</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaGraduationCap className="bm-for-cta-stat-icon" style={{ color: '#D97706' }} />
                <div>
                  <span className="bm-for-cta-stat-num">10K+</span>
                  <span className="bm-for-cta-stat-lbl">Talented Students</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaUniversity className="bm-for-cta-stat-icon" style={{ color: '#D97706' }} />
                <div>
                  <span className="bm-for-cta-stat-num">500+</span>
                  <span className="bm-for-cta-stat-lbl">Partner Colleges</span>
                </div>
              </div>
            </div>

            <div className="bm-for-cta-handwriting">
              Innovation<br/>Talent<br/>Growth
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
