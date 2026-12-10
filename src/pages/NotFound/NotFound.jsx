import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import Logo from '../../components/Common/Logo';
import { FiAlertCircle, FiArrowRight, FiHome, FiLogOut, FiCheckCircle } from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry } from 'react-icons/fa';
import './NotFound.css';

export default function NotFound({ portalType: propPortalType, customTitle, customMessage }) {
  const { user, isAuthenticated, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Determine portal type from prop or path
  let portalType = propPortalType;
  if (!portalType) {
    if (location.pathname.startsWith('/academic')) portalType = 'academic';
    else if (location.pathname.startsWith('/institution') || location.pathname.startsWith('/industry')) portalType = 'industry';
    else if (user?.role === ROLES.ACADEMIC) portalType = 'academic';
    else if (user?.role === ROLES.INSTITUTION) portalType = 'industry';
  }

  const isAcademic = portalType === 'academic';
  const isIndustry = portalType === 'industry';

  let badgeText = '404 Error • Page Not Found';
  let title = customTitle || 'This Page is Not Found';
  let desc = customMessage;

  if (!desc) {
    if (isAcademic) {
      badgeText = '404 • Academician Portal Not Found';
      desc = 'The Academician Portal has not been created yet (portal files not found). Our team is actively developing this portal for faculty, mentors, and researchers.';
    } else if (isIndustry) {
      badgeText = '404 • Industry Portal Not Found';
      desc = 'The Industry & Institution Portal has not been created yet (portal files not found). Our team is actively developing this portal for corporate recruiters and hiring partners.';
    } else {
      desc = 'The page you are looking for does not exist or has been moved. Please return to the homepage or explore the active Student Portal.';
    }
  }

  const handleGoToStudentPortal = () => {
    if (isAuthenticated && switchRole) {
      switchRole(ROLES.STUDENT);
    }
    navigate('/student');
  };

  const handleLogout = async () => {
    if (logout) {
      await logout();
    }
    navigate('/');
  };

  return (
    <div className="bm-notfound-container">
      {/* Header */}
      <header className="bm-notfound-header">
        <Logo size="medium" linkTo="/" />
        <Link to="/" className="bm-btn-notfound-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
          <FiHome />
          <span>Home</span>
        </Link>
      </header>

      {/* Center Content */}
      <main className="bm-notfound-body">
        <div className="bm-notfound-card">
          <div className={`bm-notfound-badge ${isAcademic || isIndustry ? 'warning' : ''}`}>
            {isAcademic ? <FaUniversity /> : isIndustry ? <FaIndustry /> : <FiAlertCircle />}
            <span>{badgeText}</span>
          </div>

          <div className="bm-notfound-code">404</div>

          <h1 className="bm-notfound-title">{title}</h1>

          <p className="bm-notfound-desc">{desc}</p>

          {/* Student Portal Active Promo Box */}
          <div className="bm-notfound-highlight-box">
            <div className="bm-notfound-highlight-icon">
              <FaGraduationCap />
            </div>
            <div>
              <div className="bm-notfound-highlight-title">Student Portal is 100% Active</div>
              <div className="bm-notfound-highlight-text">
                Explore the fully functional Student Dashboard featuring an AI ATS Resume Scanner, Roadmap Generator, Skill Assessments, and Opportunities board.
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bm-notfound-actions">
            <button
              type="button"
              className="bm-btn-notfound-primary"
              onClick={handleGoToStudentPortal}
            >
              <FaGraduationCap />
              <span>Go to Student Portal</span>
              <FiArrowRight />
            </button>

            <Link to="/" className="bm-btn-notfound-secondary">
              <FiHome />
              <span>Back to Home</span>
            </Link>
          </div>

          {isAuthenticated && (
            <div>
              <button
                type="button"
                className="bm-btn-notfound-logout"
                onClick={handleLogout}
              >
                <FiLogOut />
                <span>Sign Out ({user?.name || user?.email || 'User'})</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
