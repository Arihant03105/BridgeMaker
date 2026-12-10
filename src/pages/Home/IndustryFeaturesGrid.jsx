import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiUsers,
  FiBriefcase,
  FiCheckSquare,
  FiBarChart2,
  FiCalendar,
  FiAward,
  FiZap,
  FiPieChart,
  FiGlobe,
  FiArrowRight
} from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaHandshake } from 'react-icons/fa';
import './FeaturesSection.css';

export default function IndustryFeaturesGrid() {
  const { openAuthModal, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleFeatureClick = (featureTitle) => {
    if (isAuthenticated) {
      navigate('/institution');
    } else {
      openAuthModal('signup', ROLES.INSTITUTION);
    }
  };

  const industryFeatures = [
    {
      id: 'find-talent',
      title: 'Find Talent',
      desc: 'Discover skilled students and fresh graduates based on skills, interests and job roles.',
      icon: <FiUsers />,
      color: 'blue'
    },
    {
      id: 'post-jobs',
      title: 'Post Jobs & Internships',
      desc: 'Create and manage job and internship postings, track applications and find the right candidates.',
      icon: <FiBriefcase />,
      color: 'amber'
    },
    {
      id: 'talent-shortlisting',
      title: 'Talent Shortlisting',
      desc: 'Use AI-based recommendations to find the most suitable candidates faster.',
      icon: <FiCheckSquare />,
      color: 'green'
    },
    {
      id: 'collab-projects',
      title: 'Collaborate on Projects',
      desc: 'Partner with academicians and students for live projects, research and innovation.',
      icon: <FiBarChart2 />,
      color: 'purple'
    },
    {
      id: 'events-engagements',
      title: 'Events & Engagements',
      desc: 'Conduct webinars, hiring drives, hackathons and industry talks.',
      icon: <FiCalendar />,
      color: 'pink'
    },
    {
      id: 'talent-pipeline',
      title: 'Talent Pipeline',
      desc: 'Build a long-term talent pipeline and engage with potential hires early.',
      icon: <FaGraduationCap />,
      color: 'blue'
    },
    {
      id: 'industry-academia-connect',
      title: 'Industry-Academia Connect',
      desc: 'Collaborate with institutions for curriculum development, training and research initiatives.',
      icon: <FaHandshake />,
      color: 'green'
    },
    {
      id: 'analytics-insights-ind',
      title: 'Analytics & Insights',
      desc: 'Get insights on talent trends, skill availability and engagement impact.',
      icon: <FiPieChart />,
      color: 'orange'
    },
    {
      id: 'brand-visibility',
      title: 'Brand Visibility',
      desc: 'Showcase your company, initiatives and success stories to a wide academic network.',
      icon: <FaUniversity />,
      color: 'purple'
    }
  ];

  return (
    <div className="bm-features-grid cols-3">
      {industryFeatures.map((f) => (
        <div
          key={f.id}
          className="bm-feature-card"
          onClick={() => handleFeatureClick(f.title)}
          title={`Explore ${f.title}`}
        >
          <div className="bm-feature-card-top">
            <div className={`bm-feature-icon-box ${f.color}`}>
              {f.icon}
            </div>
            <h3 className="bm-feature-name">{f.title}</h3>
          </div>

          <p className="bm-feature-description">{f.desc}</p>

          <div className="bm-feature-card-bottom">
            <div className="bm-feature-arrow-link">
              <FiArrowRight />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
