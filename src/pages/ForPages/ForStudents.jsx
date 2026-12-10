import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiArrowRight, FiUser, FiBookOpen, FiSearch, FiTrendingUp, FiBarChart2 } from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb, FaBriefcase, FaRocket } from 'react-icons/fa';
import './ForPages.css';

export default function ForStudents() {
  const { openAuthModal } = useAuth();

  const pillars = [
    { icon: <FiBookOpen />, title: 'Learn', desc: 'Access industry-relevant courses and resources.', bg: '#DBEAFE', color: '#2563EB' },
    { icon: <FaBriefcase />, title: 'Find Opportunities', desc: 'Get internships, live projects and job openings.', bg: '#FFE4E6', color: '#E11D48' },
    { icon: <FaUsers />, title: 'Connect', desc: 'Interact with industry experts and mentors.', bg: '#FEF3C7', color: '#D97706' },
    { icon: <FiTrendingUp />, title: 'Grow', desc: 'Build your profile, showcase skills and track progress.', bg: '#D1FAE5', color: '#059669' },
  ];

  const steps = [
    { num: '1', numClass: 's1', icon: <FiUser />, title: 'Create Your Profile', desc: 'Sign up and build your profile by adding your skills, interests and career goals.' },
    { num: '2', numClass: 's2', icon: <FiBookOpen />, title: 'Explore & Learn', desc: 'Access curated learning resources, courses and skill development programs recommended for you.' },
    { num: '3', numClass: 's3', icon: <FiSearch />, title: 'Find Opportunities', desc: 'Discover internships, live projects, competitions and job openings that match your profile.' },
    { num: '4', numClass: 's4', icon: <FaUsers />, title: 'Connect & Grow', desc: 'Interact with industry professionals, join events and track your progress towards your career goals.' },
  ];

  return (
    <div className="bm-for-page-section">
      <Navbar />

      {/* Hero Section */}
      <section className="bm-for-hero students-bg">
        <div className="container-wide">
          <span className="section-badge">
            <FaGraduationCap style={{ fontSize: '0.7rem' }} />
            FOR STUDENTS
          </span>

          <div className="bm-for-hero-grid">
            <div className="bm-for-hero-left">
              <h1 className="bm-for-hero-heading">
                Your Skills.<br /><span className="highlight">Real Opportunities.</span>
              </h1>
              <p className="bm-for-hero-subtitle">
                Bridge Maker helps you discover opportunities, learn new skills, connect with industry and build your future — all in one place.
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
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=700&auto=format&fit=crop&q=80"
                alt="Student working"
                className="bm-for-hero-img"
              />
              {/* Floating cards */}
              <div className="bm-for-float-pill top-right" style={{ padding: '8px 14px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.75rem', color: '#0A1E3F', marginBottom: '4px' }}>New Opportunities</div>
                <div style={{ fontSize: '0.7rem', color: '#64748B', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span>Internships →</span>
                  <span>Live Projects →</span>
                  <span>Job Openings →</span>
                </div>
              </div>

              <div className="bm-for-float-pill bottom-right" style={{ padding: '10px 14px' }}>
                <div style={{ fontWeight: 800, fontSize: '0.75rem', color: '#0A1E3F', marginBottom: '6px' }}>
                  <FiBarChart2 style={{ marginRight: '4px' }} /> Track Your Progress
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: `conic-gradient(#0062FF 75%, #E2E8F0 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '0.6rem', fontWeight: 800, color: '#0A1E3F' }}>75%</span>
                  </div>
                  <div style={{ fontSize: '0.6rem', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span>🟢 Skills</span>
                    <span>🟡 Certifications</span>
                    <span>🔴 Applications</span>
                  </div>
                </div>
              </div>

              <div className="bm-for-hero-handwriting">
                Learn<br/>Connect<br/>Grow
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works for Students */}
      <section className="bm-for-hiw-section">
        <div className="container-wide">
          <span className="bm-for-hiw-header-tag" style={{ fontSize: '0.7rem', fontWeight: 800, color: '#0062FF', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
            HOW IT WORKS FOR STUDENTS
          </span>
          <div className="bm-for-hiw-header">
            <h2 className="bm-for-hiw-heading">
              From Learning to Earning — <span className="highlight">In 4 Simple Steps</span>
            </h2>
            <p className="bm-for-hiw-subtitle">
              A smooth and guided journey to help you explore, learn, connect and get real opportunities.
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

          {/* Bottom CTA Banner */}
          <div className="bm-for-bottom-cta">
            <div className="bm-for-cta-left">
              <div className="bm-for-cta-icon-box" style={{ background: '#DBEAFE', color: '#2563EB' }}>
                <FaRocket />
              </div>
              <div>
                <h3 className="bm-for-cta-heading">Start Your Journey Today</h3>
                <p className="bm-for-cta-desc">Join Bridge Maker and unlock a world of learning, opportunities and connections.</p>
              </div>
            </div>
            <button type="button" className="bm-for-cta-btn" onClick={() => openAuthModal('signup', ROLES.STUDENT)}>
              Create Your Account <FiArrowRight />
            </button>
            <div className="bm-for-cta-stats">
              <div className="bm-for-cta-stat">
                <FaGraduationCap className="bm-for-cta-stat-icon" />
                <div>
                  <span className="bm-for-cta-stat-num">10K+</span>
                  <span className="bm-for-cta-stat-lbl">Students</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaBuilding className="bm-for-cta-stat-icon" />
                <div>
                  <span className="bm-for-cta-stat-num">500+</span>
                  <span className="bm-for-cta-stat-lbl">Academic Partners</span>
                </div>
              </div>
              <div className="bm-for-cta-stat">
                <FaUsers className="bm-for-cta-stat-icon" />
                <div>
                  <span className="bm-for-cta-stat-num">300+</span>
                  <span className="bm-for-cta-stat-lbl">Industry Opportunities</span>
                </div>
              </div>
            </div>
            <div className="bm-for-cta-handwriting">
              A Brighter<br/>Tomorrow<br/>Starts Here
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
