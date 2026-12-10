import React, { useState } from 'react';
import { Routes, Route, NavLink, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiGrid, FiUser, FiCheckSquare, FiTrendingUp, FiMap,
  FiBriefcase, FiBook, FiFileText, FiZap, FiUsers,
  FiMessageSquare, FiCalendar, FiBell, FiSettings,
  FiLogOut, FiSearch, FiChevronDown, FiChevronRight, FiHelpCircle
} from 'react-icons/fi';
import DashboardTab from './StudentTabs/DashboardTab';
import ProfileTab from './StudentTabs/ProfileTab';
import OpportunitiesTab from './StudentTabs/OpportunitiesTab';
import RoadmapTab from './StudentTabs/RoadmapTab';
import AssessmentTab from './StudentTabs/AssessmentTab';
import LearningHubTab from './StudentTabs/LearningHubTab';
import ResumeBuilderTab from './StudentTabs/ResumeBuilderTab';
import GapAnalysisTab from './StudentTabs/GapAnalysisTab';
import AtsScannerTab from './StudentTabs/AtsScannerTab';
import CommunityTab from './StudentTabs/CommunityTab';
import MessagesTab from './StudentTabs/MessagesTab';
import MeetingsTab from './StudentTabs/MeetingsTab';
import NotificationsTab from './StudentTabs/NotificationsTab';
import SettingsTab from './StudentTabs/SettingsTab';
import './PortalCommon.css';

function NavItem({ to, icon, label, badge }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => `portal-nav-item${isActive ? ' active' : ''}`}
    >
      <span className="portal-nav-item-icon">{icon}</span>
      <span className="portal-nav-item-label">{label}</span>
      {badge && <span className="portal-nav-badge">{badge}</span>}
    </NavLink>
  );
}

export default function StudentPortal() {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [oppOpen, setOppOpen] = useState(true);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="portal-root">
      {/* ── Sidebar ── */}
      <aside className="portal-sidebar">
        <a href="/" className="portal-sidebar-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#eff6ff"/>
            <path d="M10 32C10 24.268 16.268 18 24 18C31.732 18 38 24.268 38 32" stroke="#2563eb" strokeWidth="4" strokeLinecap="round"/>
            <circle cx="16" cy="15" r="3.5" fill="#3b82f6"/>
            <circle cx="24" cy="11" r="4" fill="#1d4ed8"/>
            <circle cx="32" cy="15" r="3.5" fill="#60a5fa"/>
            <path d="M12 32H36" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.03em' }}>
              Bridge<span style={{ color: '#2563eb' }}>Maker</span>
            </span>
          </div>
        </a>

        <nav className="portal-sidebar-nav">
          <NavItem to="/student/dashboard"     icon={<FiGrid />}        label="Dashboard" />
          <NavItem to="/student/profile"       icon={<FiUser />}        label="My Profile" />
          <NavItem to="/student/assessment"    icon={<FiCheckSquare />} label="Skill Assessment" />
          <NavItem to="/student/gap-analysis"  icon={<FiTrendingUp />}  label="Skill Gap Analysis" />
          <NavItem to="/student/roadmap"       icon={<FiMap />}         label="Career Roadmap" />

          <div style={{ margin: '14px 0 4px 10px', fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Opportunities
          </div>
          
          <div>
            <button
              className="portal-nav-item"
              onClick={() => setOppOpen(o => !o)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="portal-nav-item-icon"><FiBriefcase /></span>
                <span className="portal-nav-item-label">Opportunities</span>
              </div>
              <span className={`portal-nav-chevron${oppOpen ? ' open' : ''}`}><FiChevronDown /></span>
            </button>
            {oppOpen && (
              <div className="portal-nav-sub" style={{ paddingLeft: 16 }}>
                <NavItem to="/student/internships"  icon={<FiChevronRight />} label="Internships" />
                <NavItem to="/student/jobs"         icon={<FiChevronRight />} label="Jobs" />
                <NavItem to="/student/projects"     icon={<FiChevronRight />} label="Live Projects" />
                <NavItem to="/student/courses"      icon={<FiChevronRight />} label="Courses" />
              </div>
            )}
          </div>

          <div style={{ margin: '14px 0 4px 10px', fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Tools
          </div>
          <NavItem to="/student/learning"      icon={<FiBook />}        label="Learning Hub" />
          <NavItem to="/student/resume"        icon={<FiFileText />}    label="Resume Builder" />
          <NavItem to="/student/ats"           icon={<FiZap />}         label="ATS Scanner" />

          <div style={{ margin: '14px 0 4px 10px', fontSize: '0.68rem', fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Community
          </div>
          <NavItem to="/student/community"     icon={<FiUsers />}       label="Community" />
          <NavItem to="/student/messages"      icon={<FiMessageSquare />} label="Messages" badge="3" />
          <NavItem to="/student/meetings"      icon={<FiCalendar />}    label="Meetings" />
          <NavItem to="/student/notifications" icon={<FiBell />}        label="Notifications" badge="5" />
          <NavItem to="/student/settings"      icon={<FiSettings />}    label="Settings" />
        </nav>

        {/* Need Help Box */}
        <div style={{ margin: '16px 14px 20px 14px', padding: '12px 14px', background: '#f0f9ff', borderRadius: 14, border: '1px solid #e0f2fe', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#bae6fd', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.95rem', flexShrink: 0 }}>
            ?
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#0f172a' }}>Need Help?</span>
            <span onClick={() => navigate('/student/community')} style={{ fontSize: '0.74rem', color: '#0284c7', textDecoration: 'none', fontWeight: 600, cursor: 'pointer' }}>Contact Support</span>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="portal-main">
        {/* Top Bar */}
        <header className="portal-topbar">
          <div className="portal-topbar-left">
            <div className="portal-search" style={{ minWidth: 380 }}>
              <FiSearch className="portal-search-icon" />
              <input type="text" placeholder="Search for opportunities, skills, courses..." />
            </div>
          </div>
          <div className="portal-topbar-right">

            <div className="portal-bell">
              <FiBell />
              <div className="portal-bell-dot" />
            </div>

            <div className="portal-topbar-avatar" onClick={() => navigate('/student/profile')}>
              <img src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"} alt={user?.name || 'Ekansh Mittal'} />
              <div className="portal-topbar-userinfo">
                <span className="portal-topbar-name">{user?.name || 'Ekansh Mittal'}</span>
                <span className="portal-topbar-role">Student</span>
              </div>
              <FiChevronDown className="portal-topbar-chevron" />
            </div>

            <button className="portal-logout-btn" onClick={handleLogout}>
              <FiLogOut /> <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Routed Content */}
        <main className="portal-body">
          <Routes>
            <Route index element={<Navigate to="/student/dashboard" replace />} />
            <Route path="dashboard"     element={<DashboardTab />} />
            <Route path="profile"       element={<ProfileTab />} />
            <Route path="assessment"    element={<AssessmentTab />} />
            <Route path="gap-analysis"  element={<GapAnalysisTab />} />
            <Route path="roadmap"       element={<RoadmapTab />} />
            
            <Route path="opportunities" element={<OpportunitiesTab />} />
            <Route path="internships"   element={<OpportunitiesTab defaultType="internship" />} />
            <Route path="jobs"          element={<OpportunitiesTab defaultType="job" />} />
            <Route path="projects"      element={<OpportunitiesTab defaultType="project" />} />
            <Route path="courses"       element={<OpportunitiesTab defaultType="course" />} />

            <Route path="learning"      element={<LearningHubTab />} />
            <Route path="resume"        element={<ResumeBuilderTab />} />
            <Route path="ats"           element={<AtsScannerTab />} />
            <Route path="community"     element={<CommunityTab />} />
            <Route path="messages"      element={<MessagesTab />} />
            <Route path="meetings"      element={<MeetingsTab />} />
            <Route path="notifications" element={<NotificationsTab />} />
            <Route path="settings"      element={<SettingsTab />} />
            <Route path="*"             element={<Navigate to="/student/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

