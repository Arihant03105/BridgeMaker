import React from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiUsers,
  FiBookOpen,
  FiBriefcase,
  FiMessageCircle,
  FiFileText,
  FiCalendar,
  FiBarChart2,
  FiShield,
  FiArchive,
  FiArrowRight
} from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb, FaStar } from 'react-icons/fa';
import './PlatformHighlights.css';

export default function PlatformHighlights() {
  const { openAuthModal } = useAuth();

  const highlights = [
    {
      id: 'multi-user',
      title: 'Multi-User Access',
      desc: 'Dedicated portals for students, academicians and industry partners with role-based dashboards.',
      icon: <FiUsers />,
      color: 'blue'
    },
    {
      id: 'learning-skill',
      title: 'Learning & Skill Development',
      desc: 'Access courses, certifications, workshops and learning resources from academic and industry experts.',
      icon: <FaGraduationCap />,
      color: 'green'
    },
    {
      id: 'internships-jobs',
      title: 'Internships & Job Opportunities',
      desc: 'Discover verified internships, jobs and live projects to kickstart careers.',
      icon: <FiBriefcase />,
      color: 'amber'
    },
    {
      id: 'collaboration',
      title: 'Collaboration & Networking',
      desc: 'Connect with peers, mentors, faculty and industry professionals for meaningful collaboration.',
      icon: <FiMessageCircle />,
      color: 'purple'
    },
    {
      id: 'research',
      title: 'Research & Innovation',
      desc: 'Share research, find collaborators, apply for grants and work on real-world problem statements.',
      icon: <FiFileText />,
      color: 'red'
    },
    {
      id: 'events',
      title: 'Events & Webinars',
      desc: 'Join seminars, hackathons, workshops and industry talks happening on the platform.',
      icon: <FiCalendar />,
      color: 'orange'
    },
    {
      id: 'analytics',
      title: 'Analytics & Insights',
      desc: 'Track performance, placements, engagement and collaboration with real-time analytics.',
      icon: <FiBarChart2 />,
      color: 'blue'
    },
    {
      id: 'verified',
      title: 'Verified & Trusted Ecosystem',
      desc: 'Authentic institutions, verified industry partners and trusted opportunities for a safe experience.',
      icon: <FiShield />,
      color: 'green'
    },
    {
      id: 'resource-hub',
      title: 'Resource Hub',
      desc: 'Access study material, templates, tools and guides to support your academic and professional journey.',
      icon: <FiArchive />,
      color: 'purple'
    }
  ];

  return (
    <section className="bm-platform-highlights-section">
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">
            <FaStar style={{ fontSize: '0.7rem' }} />
            PLATFORM HIGHLIGHTS
          </span>
          <h2 className="section-title">
            A Unified Platform for <span className="highlight">All Stakeholders</span>
          </h2>
          <p className="section-subtitle">
            One ecosystem. Endless opportunities. Empowering students, academicians and industries to learn, collaborate and grow together.
          </p>
        </div>

        {/* 3x3 Feature Cards Grid */}
        <div className="bm-ph-grid">
          {highlights.map((h) => (
            <div key={h.id} className="bm-ph-card">
              <div className="bm-ph-card-inner">
                <div className={`bm-ph-icon-box ${h.color}`}>
                  {h.icon}
                </div>
                <div className="bm-ph-text">
                  <h3 className="bm-ph-title">{h.title}</h3>
                  <p className="bm-ph-desc">{h.desc}</p>
                </div>
              </div>
              <div className="bm-ph-arrow">
                <FiArrowRight />
              </div>
            </div>
          ))}
        </div>

        {/* Ecosystem Banner - "Growing Together" */}
        <div className="bm-ecosystem-banner">
          <div className="bm-ecosystem-left">
            <span className="bm-ecosystem-tag">GROWING TOGETHER</span>
            <h3 className="bm-ecosystem-heading">
              A Stronger Ecosystem for a <span className="highlight">Brighter Tomorrow</span>
            </h3>
            <div className="bm-ecosystem-stats">
              <div className="bm-ecosystem-stat">
                <FaGraduationCap className="bm-ecosystem-stat-icon" />
                <div>
                  <span className="bm-ecosystem-stat-num">10K+</span>
                  <span className="bm-ecosystem-stat-label">Students</span>
                </div>
              </div>
              <div className="bm-ecosystem-stat">
                <FaBuilding className="bm-ecosystem-stat-icon" />
                <div>
                  <span className="bm-ecosystem-stat-num">500+</span>
                  <span className="bm-ecosystem-stat-label">Academic Institutions</span>
                </div>
              </div>
              <div className="bm-ecosystem-stat">
                <FaUsers className="bm-ecosystem-stat-icon" />
                <div>
                  <span className="bm-ecosystem-stat-num">300+</span>
                  <span className="bm-ecosystem-stat-label">Industry Partners</span>
                </div>
              </div>
              <div className="bm-ecosystem-stat">
                <FaLightbulb className="bm-ecosystem-stat-icon" />
                <div>
                  <span className="bm-ecosystem-stat-num">1K+</span>
                  <span className="bm-ecosystem-stat-label">Opportunities</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bm-ecosystem-right">
            {/* Laptop / Mockup Visual */}
            <div className="bm-ecosystem-mockup">
              <div className="bm-ecosystem-handwriting">
                Same<br/>Platform<br/>Greater<br/><span style={{ color: '#0062FF' }}>Impact</span>
              </div>
              <div className="bm-ecosystem-mockup-screen">
                <div className="bm-mockup-header">
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: '#0A1E3F' }}>Learn</span>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: '#0A1E3F' }}>Collaborate</span>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: '#0A1E3F' }}>Grow</span>
                </div>
                <div className="bm-mockup-cards-row">
                  <div className="bm-mockup-mini-card student-mini">
                    <FaGraduationCap />
                    <span>Students</span>
                  </div>
                  <div className="bm-mockup-mini-card academic-mini">
                    <FaBuilding />
                    <span>Academicians</span>
                  </div>
                  <div className="bm-mockup-mini-card industry-mini">
                    <FaUsers />
                    <span>Industries</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
