import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiCheck, FiArrowRight } from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry } from 'react-icons/fa';
import './HowItWorks.css';

export default function PortalCards({ onSelectCategory }) {
  const { openAuthModal, isAuthenticated, user, switchRole, getPortalPathForRole } = useAuth();
  const navigate = useNavigate();

  const handleCardClick = (roleType, categoryKey) => {
    if (isAuthenticated) {
      if (user?.role !== roleType && switchRole) {
        switchRole(roleType);
      }
      navigate(getPortalPathForRole(roleType));
    } else {
      openAuthModal('signup', roleType);
    }
  };

  const scrollToFeatures = (categoryKey) => {
    if (onSelectCategory) {
      onSelectCategory(categoryKey);
    }
    const el = document.getElementById('features-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const portals = [
    {
      id: 'students',
      role: ROLES.STUDENT,
      title: 'For Students',
      subtitle: 'Learn, get skilled, find opportunities and build your career.',
      icon: <FaGraduationCap />,
      iconClass: 'student',
      checkClass: 'student',
      checklist: [
        'Skill Assessment',
        'Internships & Jobs',
        'Resume Builder & ATS Scan',
        'Learning Roadmap',
        'Community & Mentorship'
      ],
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      alt: 'Student with laptop'
    },
    {
      id: 'academics',
      role: ROLES.ACADEMIC,
      title: 'For Academicians',
      subtitle: 'Collaborate, mentor and drive research & innovation.',
      icon: <FaUniversity />,
      iconClass: 'academic',
      checkClass: 'academic',
      checklist: [
        'Faculty Opportunities',
        'Research Collaboration',
        'Student Mentorship',
        'Projects & Consultancies',
        'Industry Connect'
      ],
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
      alt: 'Academician Professional'
    },
    {
      id: 'industries',
      role: ROLES.INSTITUTION,
      title: 'For Industries',
      subtitle: 'Find talent, collaborate on projects and innovate with academia.',
      icon: <FaIndustry />,
      iconClass: 'industry',
      checkClass: 'industry',
      checklist: [
        'Post Jobs & Internships',
        'Find Skilled Talent',
        'Industry Projects',
        'Expert Connect',
        'Brand Visibility'
      ],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
      alt: 'Industry Professional'
    }
  ];

  return (
    <section id="portal-cards" className="bm-portals-section">
      <div className="container-wide">
        {/* Top Header Row */}
        <div className="bm-portals-header-row">
          <h2 className="bm-portals-main-title">
            Built for Every Learner and Leader
          </h2>
          <button
            type="button"
            className="bm-explore-portals-link"
            onClick={() => scrollToFeatures('students')}
          >
            <span>Explore All Portals</span>
            <FiArrowRight />
          </button>
        </div>

        {/* 3 Portal Cards Grid */}
        <div className="bm-portals-grid">
          {portals.map((p) => (
            <div
              key={p.id}
              className="bm-portal-card"
              onClick={() => handleCardClick(p.role, p.id)}
              style={{ cursor: 'pointer' }}
            >
              {/* Header */}
              <div className="bm-portal-top">
                <div className={`bm-portal-icon-wrapper ${p.iconClass}`}>
                  {p.icon}
                </div>
                <div>
                  <h3 className="bm-portal-heading">{p.title}</h3>
                  <p className="bm-portal-subtext">{p.subtitle}</p>
                </div>
              </div>

              {/* Checklist */}
              <ul className="bm-portal-checklist">
                {p.checklist.map((item, i) => (
                  <li key={i} className="bm-portal-check-item">
                    <span className={`bm-check-icon ${p.checkClass}`}>
                      <FiCheck />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Row */}
              <div className="bm-portal-bottom-row">
                <button
                  type="button"
                  className="bm-portal-arrow-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(p.role, p.id);
                  }}
                  title={`Open ${p.title}`}
                >
                  <FiArrowRight />
                </button>

                <div className="bm-portal-card-img-wrapper">
                  <img
                    src={p.image}
                    alt={p.alt}
                    className="bm-portal-card-img"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
