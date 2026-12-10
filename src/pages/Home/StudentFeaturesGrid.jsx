import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiBarChart2,
  FiTarget,
  FiFileText,
  FiMaximize2,
  FiBriefcase,
  FiAward,
  FiBookOpen,
  FiUsers,
  FiUserCheck,
  FiMessageSquare,
  FiVideo,
  FiFolder,
  FiArrowRight
} from 'react-icons/fi';
import './FeaturesSection.css';

export default function StudentFeaturesGrid() {
  const { openAuthModal, isAuthenticated, getPortalPathForRole } = useAuth();
  const navigate = useNavigate();

  const handleFeatureClick = (featureTitle) => {
    if (isAuthenticated) {
      navigate('/student');
    } else {
      openAuthModal('signup', ROLES.STUDENT);
    }
  };

  const studentFeatures = [
    {
      id: 'skill-assessment',
      title: 'Skill Assessment',
      desc: 'Assess your technical, soft and aptitude skills and get personalized insights.',
      icon: <FiBarChart2 />,
      color: 'red'
    },
    {
      id: 'career-roadmap',
      title: 'Career Roadmap',
      desc: 'Get a personalized learning roadmap based on your goals and skill gaps.',
      icon: <FiTarget />,
      color: 'purple'
    },
    {
      id: 'resume-builder',
      title: 'Resume Builder',
      desc: 'Create professional resumes with ready templates and download in PDF.',
      icon: <FiFileText />,
      color: 'blue'
    },
    {
      id: 'ats-resume-scanner',
      title: 'ATS Resume Scanner',
      desc: "Check your resume's ATS score and get AI-powered improvement suggestions.",
      icon: <FiMaximize2 />,
      color: 'green'
    },
    {
      id: 'internships',
      title: 'Internships',
      desc: 'Discover and apply to verified internship opportunities.',
      icon: <FiBriefcase />,
      color: 'amber'
    },
    {
      id: 'jobs-placements',
      title: 'Jobs & Placements',
      desc: 'Find job openings that match your skills and career goals.',
      icon: <FiAward />,
      color: 'blue'
    },
    {
      id: 'learning-courses',
      title: 'Learning & Courses',
      desc: 'Explore curated courses, certifications and learning resources.',
      icon: <FiBookOpen />,
      color: 'green'
    },
    {
      id: 'community',
      title: 'Community',
      desc: 'Discuss, ask questions, share ideas and learn from peers and experts.',
      icon: <FiUsers />,
      color: 'purple'
    },
    {
      id: 'mentorship',
      title: 'Mentorship',
      desc: 'Connect with industry experts and faculty mentors.',
      icon: <FiUserCheck />,
      color: 'red'
    },
    {
      id: 'messages',
      title: 'Messages',
      desc: 'Chat with mentors, recruiters and collaborators — all in one place.',
      icon: <FiMessageSquare />,
      color: 'blue'
    },
    {
      id: 'video-meetings',
      title: 'Video Meetings',
      desc: 'Schedule and join online meetings for mentorship, interviews or project discussions.',
      icon: <FiVideo />,
      color: 'purple'
    },
    {
      id: 'portfolio',
      title: 'Portfolio',
      desc: 'Showcase your skills, projects, certifications and achievements.',
      icon: <FiFolder />,
      color: 'green'
    }
  ];

  return (
    <div className="bm-features-grid">
      {studentFeatures.map((f) => (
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
