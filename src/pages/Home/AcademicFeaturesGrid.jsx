import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiUsers,
  FiTrendingUp,
  FiBook,
  FiUserCheck,
  FiBriefcase,
  FiCalendar,
  FiFileText,
  FiMessageCircle,
  FiVideo,
  FiMessageSquare,
  FiPieChart,
  FiSettings,
  FiArrowRight
} from 'react-icons/fi';
import './FeaturesSection.css';

export default function AcademicFeaturesGrid() {
  const { openAuthModal, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleFeatureClick = (featureTitle) => {
    if (isAuthenticated) {
      navigate('/academic');
    } else {
      openAuthModal('signup', ROLES.ACADEMIC);
    }
  };

  const academicFeatures = [
    {
      id: 'student-mgmt',
      title: 'Student Management',
      desc: 'Manage student profiles, track progress, attendance and engagement.',
      icon: <FiUsers />,
      color: 'blue'
    },
    {
      id: 'academic-analytics',
      title: 'Academic Analytics',
      desc: 'Get insights on student performance, skill development and placement readiness.',
      icon: <FiTrendingUp />,
      color: 'purple'
    },
    {
      id: 'curriculum-mgmt',
      title: 'Curriculum Management',
      desc: 'Update curriculum, add new courses and align with industry trends.',
      icon: <FiBook />,
      color: 'green'
    },
    {
      id: 'mentorship-guidance',
      title: 'Mentorship & Guidance',
      desc: 'Mentor students, track mentee progress and schedule sessions.',
      icon: <FiUserCheck />,
      color: 'orange'
    },
    {
      id: 'industry-collab',
      title: 'Industry Collaboration',
      desc: 'Connect with industry partners for internships, projects and guest lectures.',
      icon: <FiBriefcase />,
      color: 'blue'
    },
    {
      id: 'events-webinars',
      title: 'Events & Webinars',
      desc: 'Create, manage and promote academic events, workshops and webinars.',
      icon: <FiCalendar />,
      color: 'pink'
    },
    {
      id: 'research-innovation',
      title: 'Research & Innovation',
      desc: 'Showcase research work, find collaborators and apply for grants.',
      icon: <FiFileText />,
      color: 'green'
    },
    {
      id: 'messages-academic',
      title: 'Messages',
      desc: 'Communicate with students, faculty, industry professionals and other stakeholders.',
      icon: <FiMessageCircle />,
      color: 'purple'
    },
    {
      id: 'video-meetings-academic',
      title: 'Video Meetings',
      desc: 'Conduct online classes, mentorship sessions and academic discussions.',
      icon: <FiVideo />,
      color: 'blue'
    },
    {
      id: 'community-discussions',
      title: 'Community & Discussions',
      desc: 'Engage in academic discussions, share resources and collaborate with peers.',
      icon: <FiMessageSquare />,
      color: 'pink'
    },
    {
      id: 'reports-insights',
      title: 'Reports & Insights',
      desc: 'Generate reports on placements, skill gaps, course outcomes and more.',
      icon: <FiPieChart />,
      color: 'yellow'
    },
    {
      id: 'profile-portfolio',
      title: 'Profile & Portfolio',
      desc: 'Showcase your publications, achievements and professional profile.',
      icon: <FiSettings />,
      color: 'green'
    }
  ];

  return (
    <div className="bm-features-grid">
      {academicFeatures.map((f) => (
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
