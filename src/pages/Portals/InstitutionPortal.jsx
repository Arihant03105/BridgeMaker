import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiGrid, FiBriefcase, FiUsers, FiSearch, FiCheckSquare,
  FiTrendingUp, FiPlus, FiCalendar, FiSettings, FiLogOut,
  FiBell, FiChevronDown, FiFilter, FiMail, FiPhone, FiMapPin,
  FiX, FiCheck, FiVideo, FiFileText, FiAward, FiShare2, FiStar,
  FiBookOpen, FiUserCheck, FiExternalLink, FiClock, FiLayers
} from 'react-icons/fi';
import { FaIndustry, FaUniversity, FaGraduationCap, FaHandshake, FaBuilding } from 'react-icons/fa';
import './PortalCommon.css';

// Initial Mock Data for Corporate/Industry Portal
const INITIAL_JOBS = [
  { id: 1, title: 'Frontend Developer Intern', type: 'Internship', location: 'Bangalore / Remote', applicants: 124, status: 'Active', stipend: '₹25,000 / month', skills: ['React', 'JavaScript', 'CSS3'] },
  { id: 2, title: 'Data Analyst Trainee', type: 'Full-time', location: 'Mumbai (Hybrid)', applicants: 89, status: 'Active', stipend: '₹6.5 - 8.0 LPA', skills: ['Python', 'SQL', 'Tableau'] },
  { id: 3, title: 'SaaS Product Management Intern', type: 'Internship', location: 'Gurugram', applicants: 56, status: 'Active', stipend: '₹20,000 / month', skills: ['Product Analytics', 'Wireframing'] },
  { id: 4, title: 'Associate Cloud Engineer', type: 'Full-time', location: 'Pune', stipend: '₹8.0 - 10.0 LPA', applicants: 73, status: 'Closed', skills: ['AWS', 'Docker', 'Linux'] }
];

const INITIAL_CANDIDATES = [
  { id: 101, name: 'Ekansh Mittal', degree: 'BCA - 2nd Year', university: 'Chandigarh University', match: 96, skills: ['React', 'Node.js', 'JavaScript', 'SQL'], status: 'Shortlisted', gpa: '8.92', atsScore: 88, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256' },
  { id: 102, name: 'Aarav Sharma', degree: 'B.Tech CS - 3rd Year', university: 'Teerthanker Mahaveer University', match: 91, skills: ['Python', 'Django', 'PostgreSQL', 'Docker'], status: 'Applied', gpa: '8.75', atsScore: 84, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256' },
  { id: 103, name: 'Ananya Roy', degree: 'B.Tech IT - 4th Year', university: 'IIT Delhi', match: 88, skills: ['React', 'TypeScript', 'Tailwind', 'Redux'], status: 'Shortlisted', gpa: '9.10', atsScore: 92, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=256' },
  { id: 104, name: 'Rohan Verma', degree: 'BCA - 3rd Year', university: 'Chandigarh University', match: 82, skills: ['Java', 'Spring Boot', 'MySQL'], status: 'Applied', gpa: '8.20', atsScore: 79, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256' },
  { id: 105, name: 'Kavya Nair', degree: 'B.Tech CSE - 4th Year', university: 'BITS Pilani', match: 78, skills: ['Machine Learning', 'Python', 'TensorFlow'], status: 'Interviewed', gpa: '9.40', atsScore: 95, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=256' }
];

const INITIAL_UNIVERSITIES = [
  { id: 1, name: 'Chandigarh University', location: 'Mohali, Punjab', totalStudents: '12,500+', driveDate: 'Sep 28, 2026', mouStatus: 'Active Partner', logo: '🏛️' },
  { id: 2, name: 'Teerthanker Mahaveer University (TMU)', location: 'Moradabad, UP', totalStudents: '8,200+', driveDate: 'Oct 05, 2026', mouStatus: 'Active Partner', logo: '🏢' },
  { id: 3, name: 'Indian Institute of Technology (IIT Delhi)', location: 'New Delhi', totalStudents: '6,000+', driveDate: 'Oct 12, 2026', mouStatus: 'Active Partner', logo: '🎓' },
  { id: 4, name: 'BITS Pilani', location: 'Pilani, Rajasthan', totalStudents: '5,400+', driveDate: 'Nov 02, 2026', mouStatus: 'Pending Renewal', logo: '🏫' }
];

const INITIAL_INTERVIEWS = [
  { id: 1, candidateName: 'Ekansh Mittal', role: 'Frontend Developer Intern', date: 'Tomorrow, Sep 12', time: '02:00 PM - 02:45 PM', round: 'Technical Round 1', status: 'Scheduled' },
  { id: 2, candidateName: 'Ananya Roy', role: 'Frontend Developer Intern', date: 'Friday, Sep 15', time: '11:00 AM - 11:45 AM', round: 'System Architecture', status: 'Scheduled' },
  { id: 3, candidateName: 'Kavya Nair', role: 'Data Analyst Trainee', date: 'Monday, Sep 18', time: '04:00 PM - 05:00 PM', round: 'HR & Management', status: 'Completed' }
];

export default function InstitutionPortal() {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [universities] = useState(INITIAL_UNIVERSITIES);
  const [interviews, setInterviews] = useState(INITIAL_INTERVIEWS);
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [candidateFilter, setCandidateFilter] = useState('All');

  // Modals state
  const [showPostModal, setShowPostModal] = useState(false);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [selectedCandidateForInterview, setSelectedCandidateForInterview] = useState(null);

  // Form state for new job
  const [newJobForm, setNewJobForm] = useState({
    title: '', type: 'Internship', location: 'Remote', stipend: '₹25,000 / month', skills: 'React, JavaScript, CSS3'
  });

  // Form state for scheduling interview
  const [interviewForm, setInterviewForm] = useState({
    date: '', time: '', round: 'Technical Round 1'
  });

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    const createdJob = {
      id: Date.now(),
      title: newJobForm.title,
      type: newJobForm.type,
      location: newJobForm.location,
      stipend: newJobForm.stipend,
      applicants: 0,
      status: 'Active',
      skills: newJobForm.skills.split(',').map(s => s.trim())
    };
    setJobs([createdJob, ...jobs]);
    setShowPostModal(false);
    showToastMsg(`🚀 Successfully posted "${newJobForm.title}"!`);
    setNewJobForm({ title: '', type: 'Internship', location: 'Remote', stipend: '₹25,000 / month', skills: 'React, JavaScript, CSS3' });
  };

  const toggleShortlistCandidate = (id) => {
    setCandidates(prev => prev.map(c => {
      if (c.id === id) {
        const nextStatus = c.status === 'Shortlisted' ? 'Applied' : 'Shortlisted';
        showToastMsg(nextStatus === 'Shortlisted' ? `⭐ ${c.name} added to Shortlist!` : `Removed ${c.name} from Shortlist.`);
        return { ...c, status: nextStatus };
      }
      return c;
    }));
  };

  const handleScheduleInterviewSubmit = (e) => {
    e.preventDefault();
    if (!selectedCandidateForInterview) return;
    const newMeet = {
      id: Date.now(),
      candidateName: selectedCandidateForInterview.name,
      role: 'Frontend Developer Intern',
      date: interviewForm.date || 'Sep 20, 2026',
      time: interviewForm.time || '03:00 PM - 03:45 PM',
      round: interviewForm.round,
      status: 'Scheduled'
    };
    setInterviews([newMeet, ...interviews]);
    setShowInterviewModal(false);
    showToastMsg(`📅 Interview scheduled with ${selectedCandidateForInterview.name}!`);
  };

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    if (candidateFilter === 'All') return matchesSearch;
    return matchesSearch && c.status === candidateFilter;
  });

  return (
    <div className="portal-root">
      {/* ── Toast Notification ── */}
      {toast && (
        <div style={{
          position: 'fixed', top: 24, right: 24, background: '#0f172a', color: '#fff',
          padding: '12px 20px', borderRadius: 12, fontSize: '0.88rem', fontWeight: 600,
          zIndex: 99999, boxShadow: '0 10px 30px rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', gap: 8
        }}>
          {toast}
        </div>
      )}

      {/* ── Sidebar Navigation ── */}
      <aside className="portal-sidebar">
        <a href="/" className="portal-sidebar-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#fff7ed"/>
            <path d="M12 36V18L24 10L36 18V36H12Z" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 36V26H28V36" stroke="#ea580c" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.03em' }}>
              Bridge<span style={{ color: '#ea580c' }}>Industry</span>
            </span>
            <span style={{ fontSize: '0.65rem', color: '#ea580c', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recruiter Portal</span>
          </div>
        </a>

        <div className="portal-sidebar-badge industry">
          <FaIndustry style={{ marginRight: 4 }} /> Corporate Partner
        </div>

        <nav className="portal-sidebar-nav">
          <button className={`portal-nav-item${activeTab === 'overview' ? ' active' : ''}`} onClick={() => setActiveTab('overview')}>
            <span className="portal-nav-item-icon"><FiGrid /></span>
            <span className="portal-nav-item-label">Overview & Stats</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'jobs' ? ' active' : ''}`} onClick={() => setActiveTab('jobs')}>
            <span className="portal-nav-item-icon"><FiBriefcase /></span>
            <span className="portal-nav-item-label">Job Postings</span>
            <span className="portal-nav-badge" style={{ background: '#ea580c' }}>{jobs.length}</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'candidates' ? ' active' : ''}`} onClick={() => setActiveTab('candidates')}>
            <span className="portal-nav-item-icon"><FiUsers /></span>
            <span className="portal-nav-item-label">Candidate Discovery</span>
            <span className="portal-nav-badge" style={{ background: '#2563eb' }}>{candidates.length}</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'universities' ? ' active' : ''}`} onClick={() => setActiveTab('universities')}>
            <span className="portal-nav-item-icon"><FaHandshake /></span>
            <span className="portal-nav-item-label">Campus Partnerships</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'interviews' ? ' active' : ''}`} onClick={() => setActiveTab('interviews')}>
            <span className="portal-nav-item-icon"><FiCalendar /></span>
            <span className="portal-nav-item-label">Interviews</span>
            <span className="portal-nav-badge" style={{ background: '#10b981' }}>{interviews.length}</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'settings' ? ' active' : ''}`} onClick={() => setActiveTab('settings')}>
            <span className="portal-nav-item-icon"><FiSettings /></span>
            <span className="portal-nav-item-label">Company Profile</span>
          </button>
        </nav>

        {/* Sidebar Bottom Box */}
        <div style={{ margin: '16px 14px 20px 14px', padding: '14px', background: '#fff7ed', borderRadius: 14, border: '1px solid #ffedd5', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', fontWeight: 800, color: '#9a3412' }}>
            <FaBuilding /> Verified Corporate
          </div>
          <span style={{ fontSize: '0.74rem', color: '#c2410c', lineHeight: 1.4 }}>
            Direct access to 500+ Partner Universities and verified AI candidate ATS matches.
          </span>
        </div>
      </aside>

      {/* ── Main Portal Area ── */}
      <div className="portal-main">
        {/* Top Header Bar */}
        <header className="portal-topbar">
          <div className="portal-topbar-left">
            <div className="portal-search" style={{ minWidth: 380 }}>
              <FiSearch className="portal-search-icon" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search candidates, skills (React, Python), universities..."
              />
            </div>
          </div>

          <div className="portal-topbar-right">

            <button
              onClick={() => setShowPostModal(true)}
              style={{
                background: 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)', color: '#fff', border: 'none',
                padding: '8px 16px', borderRadius: 10, fontWeight: 700, fontSize: '0.82rem',
                display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', boxShadow: '0 4px 12px rgba(234,88,12,0.25)'
              }}
            >
              <FiPlus /> Post Job / Internship
            </button>

            <div className="portal-bell">
              <FiBell />
              <div className="portal-bell-dot" />
            </div>

            <div className="portal-topbar-avatar" onClick={() => setActiveTab('settings')}>
              <img
                src={user?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256"}
                alt={user?.name || 'Recruiter'}
              />
              <div className="portal-topbar-userinfo">
                <span className="portal-topbar-name">{user?.name || 'Arihant Jain'}</span>
                <span className="portal-topbar-role" style={{ color: '#ea580c', fontWeight: 700 }}>Corporate Recruiter</span>
              </div>
              <FiChevronDown className="portal-topbar-chevron" />
            </div>

            <button className="portal-logout-btn" onClick={handleLogout}>
              <FiLogOut /> <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* ── Portal Body ── */}
        <main className="portal-body">
          
          {/* TAB 1: OVERVIEW & DASHBOARD */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Executive Corporate Hero Banner */}
              <div style={{
                background: 'linear-gradient(135deg, #7c2d12 0%, #ea580c 60%, #f97316 100%)',
                borderRadius: 20, padding: '32px 40px', color: '#fff', display: 'flex',
                alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 24px rgba(234,88,12,0.2)'
              }}>
                <div style={{ maxWidth: 560 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#ffedd5', marginBottom: 6 }}>
                    Recruitment & Campus Hiring Hub
                  </div>
                  <h1 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 900, lineHeight: 1.2 }}>
                    Welcome back, {user?.name || 'Arihant'}! 🏢
                  </h1>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: '#ffedd5', lineHeight: 1.5 }}>
                    Manage pre-screened talent pools, schedule campus drives, post active listings, and collaborate directly with accredited universities.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    onClick={() => setActiveTab('candidates')}
                    style={{ background: '#fff', color: '#ea580c', border: 'none', padding: '12px 20px', borderRadius: 10, fontWeight: 800, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
                  >
                    <FiSearch /> Discover Candidates
                  </button>
                </div>
              </div>

              {/* 4 Corporate Metric Cards */}
              <div className="portal-stats-row">
                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#fff7ed', color: '#ea580c' }}>
                    <FiBriefcase />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">{jobs.length}</div>
                    <div className="portal-stat-label">Active Job Openings</div>
                    <span className="portal-stat-trend up">↑ 2 posted this week</span>
                  </div>
                </div>

                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#eff6ff', color: '#2563eb' }}>
                    <FiUsers />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">342</div>
                    <div className="portal-stat-label">Total Applicants</div>
                    <span className="portal-stat-trend up">↑ +18% application rate</span>
                  </div>
                </div>

                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#f0fdf4', color: '#16a34a' }}>
                    <FiCheckSquare />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">{candidates.filter(c => c.status === 'Shortlisted').length}</div>
                    <div className="portal-stat-label">Shortlisted Talent</div>
                    <span className="portal-stat-trend up">Ready for Interview</span>
                  </div>
                </div>

                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#fdf4ff', color: '#9333ea' }}>
                    <FaHandshake />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">{universities.length}</div>
                    <div className="portal-stat-label">Partner Universities</div>
                    <span className="portal-stat-trend up">Verified MOUs</span>
                  </div>
                </div>
              </div>

              {/* 2 Column Body Layout */}
              <div className="portal-two-col">
                {/* Left Column: Top Candidate Matches */}
                <div className="portal-col-left">
                  <div className="portal-card">
                    <div className="portal-card-header">
                      <div>
                        <div className="portal-card-title">⭐ Top Pre-Screened Candidates</div>
                        <div className="portal-card-subtitle">AI skill match score above 80%</div>
                      </div>
                      <button className="portal-card-link" onClick={() => setActiveTab('candidates')}>View All ({candidates.length}) →</button>
                    </div>

                    <div className="portal-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      {candidates.slice(0, 3).map(cand => (
                        <div key={cand.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#f8fafc' }}>
                          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                            <img src={cand.avatar} alt={cand.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover', border: '2px solid #ea580c' }} />
                            <div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>{cand.name}</h4>
                                <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: 10 }}>⚡ {cand.match}% Match</span>
                              </div>
                              <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 2 }}>{cand.degree} • {cand.university} • CGPA: <strong style={{ color: '#0f172a' }}>{cand.gpa}</strong></div>
                              <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
                                {cand.skills.map(s => (
                                  <span key={s} style={{ background: '#eff6ff', color: '#2563eb', fontSize: '0.72rem', fontWeight: 700, padding: '2px 6px', borderRadius: 4 }}>{s}</span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div style={{ display: 'flex', gap: 8 }}>
                            <button
                              onClick={() => toggleShortlistCandidate(cand.id)}
                              style={{
                                background: cand.status === 'Shortlisted' ? '#dcfce7' : '#f1f5f9',
                                color: cand.status === 'Shortlisted' ? '#15803d' : '#475569',
                                border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer'
                              }}
                            >
                              {cand.status === 'Shortlisted' ? '✓ Shortlisted' : 'Shortlist'}
                            </button>

                            <button
                              onClick={() => {
                                setSelectedCandidateForInterview(cand);
                                setShowInterviewModal(true);
                              }}
                              style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
                            >
                              Invite
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Job Listings Snippet */}
                  <div className="portal-card">
                    <div className="portal-card-header">
                      <div>
                        <div className="portal-card-title">💼 Active Job & Internship Listings</div>
                        <div className="portal-card-subtitle">Manage listings and view applicant volume</div>
                      </div>
                      <button className="portal-card-link" onClick={() => setActiveTab('jobs')}>All Listings →</button>
                    </div>

                    <div className="portal-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {jobs.map(job => (
                        <div key={job.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 10, background: '#fff', border: '1px solid #e2e8f0' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 800, color: '#0f172a' }}>{job.title}</h4>
                              <span style={{ background: job.type === 'Internship' ? '#eff6ff' : '#fdf4ff', color: job.type === 'Internship' ? '#2563eb' : '#c026d3', fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: 6 }}>{job.type}</span>
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>{job.location} • Stipend: <strong style={{ color: '#16a34a' }}>{job.stipend}</strong></div>
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#ea580c' }}>{job.applicants}</div>
                              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Applicants</div>
                            </div>
                            <button onClick={() => setActiveTab('candidates')} style={{ background: '#f8fafc', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: 8, fontSize: '0.75rem', fontWeight: 700, color: '#334155', cursor: 'pointer' }}>Review</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Upcoming Interviews & Campus Drive Timeline */}
                <div className="portal-col-right">
                  <div className="portal-widget">
                    <div className="portal-widget-header">
                      <span className="portal-widget-title">📅 Upcoming Interviews ({interviews.length})</span>
                      <button className="portal-card-link" onClick={() => setActiveTab('interviews')}>View All</button>
                    </div>

                    <div className="portal-widget-body">
                      {interviews.map(meet => (
                        <div key={meet.id} className="portal-widget-item">
                          <div className="portal-widget-item-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
                            <FiVideo />
                          </div>
                          <div className="portal-widget-item-info">
                            <div className="portal-widget-item-title">{meet.candidateName}</div>
                            <div className="portal-widget-item-sub">{meet.round} • {meet.date}</div>
                            <div className="portal-widget-item-sub" style={{ color: '#2563eb', fontWeight: 600 }}>{meet.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Campus Recruitment Drives */}
                  <div className="portal-widget">
                    <div className="portal-widget-header">
                      <span className="portal-widget-title">🏫 Upcoming Campus Drives</span>
                    </div>

                    <div className="portal-widget-body">
                      {universities.map(u => (
                        <div key={u.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                          <span style={{ fontSize: '1.5rem' }}>{u.logo}</span>
                          <div>
                            <div style={{ fontWeight: 800, fontSize: '0.83rem', color: '#0f172a' }}>{u.name}</div>
                            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Drive: <strong style={{ color: '#ea580c' }}>{u.driveDate}</strong></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JOB & INTERNSHIP POSTINGS */}
          {activeTab === 'jobs' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>💼 Manage Job & Internship Postings</h2>
                  <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>Create listings with custom skill requirement filters and automatic candidate scoring</p>
                </div>

                <button
                  onClick={() => setShowPostModal(true)}
                  style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <FiPlus /> Post New Listing
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
                {jobs.map(job => (
                  <div key={job.id} style={{ background: '#fff', padding: 22, borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <span style={{ background: job.type === 'Internship' ? '#eff6ff' : '#fdf4ff', color: job.type === 'Internship' ? '#2563eb' : '#c026d3', fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: 20 }}>{job.type}</span>
                        <h3 style={{ margin: '8px 0 2px 0', fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{job.title}</h3>
                        <div style={{ fontSize: '0.82rem', color: '#64748b' }}>📍 {job.location}</div>
                      </div>

                      <span style={{ background: job.status === 'Active' ? '#dcfce7' : '#f1f5f9', color: job.status === 'Active' ? '#15803d' : '#64748b', fontSize: '0.72rem', fontWeight: 800, padding: '3px 10px', borderRadius: 12 }}>● {job.status}</span>
                    </div>

                    <div style={{ background: '#f8fafc', padding: 12, borderRadius: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
                      <span>Compensation: <strong style={{ color: '#16a34a' }}>{job.stipend}</strong></span>
                      <span>Applicants: <strong style={{ color: '#ea580c' }}>{job.applicants} candidates</strong></span>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: 6 }}>Required Skills:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {job.skills.map(s => (
                          <span key={s} style={{ background: '#eff6ff', color: '#2563eb', padding: '3px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600 }}>{s}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 10, paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
                      <button onClick={() => setActiveTab('candidates')} style={{ flex: 1, background: '#ea580c', color: '#fff', border: 'none', padding: '8px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>View Applicants ({job.applicants})</button>
                      <button style={{ background: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', padding: '8px 14px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CANDIDATE DISCOVERY & SEARCH */}
          {activeTab === 'candidates' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>🔍 AI Talent Discovery & Candidate Pipeline</h2>
                <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>Filter pre-screened student profiles with verified ATS resume scores and academic records</p>
              </div>

              {/* Filter Pills */}
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <FiFilter style={{ color: '#64748b' }} />
                {['All', 'Shortlisted', 'Applied', 'Interviewed'].map(st => (
                  <button
                    key={st}
                    onClick={() => setCandidateFilter(st)}
                    style={{
                      padding: '6px 16px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 700, border: 'none', cursor: 'pointer',
                      background: candidateFilter === st ? '#ea580c' : '#f1f5f9',
                      color: candidateFilter === st ? '#fff' : '#64748b'
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Candidate Cards Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                {filteredCandidates.map(c => (
                  <div key={c.id} style={{ background: '#fff', padding: 22, borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                      <img src={c.avatar} alt={c.name} style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '3px solid #eff6ff' }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>{c.name}</h3>
                          <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.75rem', fontWeight: 800, padding: '2px 8px', borderRadius: 10 }}>⚡ {c.match}% Match</span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 2 }}>{c.degree}</div>
                        <div style={{ fontSize: '0.78rem', color: '#334155', fontWeight: 600 }}>{c.university}</div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, background: '#f8fafc', padding: 10, borderRadius: 10, fontSize: '0.78rem' }}>
                      <div>CGPA: <strong style={{ color: '#0f172a' }}>{c.gpa} / 10</strong></div>
                      <div>ATS Score: <strong style={{ color: '#16a34a' }}>{c.atsScore} / 100</strong></div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', marginBottom: 6 }}>Verified Technical Skills:</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {c.skills.map(s => (
                          <span key={s} style={{ background: '#eff6ff', color: '#2563eb', padding: '3px 8px', borderRadius: 6, fontSize: '0.72rem', fontWeight: 700 }}>{s}</span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
                      <button
                        onClick={() => toggleShortlistCandidate(c.id)}
                        style={{
                          flex: 1, padding: '8px', borderRadius: 8, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer',
                          background: c.status === 'Shortlisted' ? '#dcfce7' : '#f1f5f9',
                          color: c.status === 'Shortlisted' ? '#15803d' : '#475569',
                          border: '1px solid #cbd5e1'
                        }}
                      >
                        {c.status === 'Shortlisted' ? '✓ Shortlisted' : 'Shortlist'}
                      </button>

                      <button
                        onClick={() => {
                          setSelectedCandidateForInterview(c);
                          setShowInterviewModal(true);
                        }}
                        style={{ flex: 1, background: '#ea580c', color: '#fff', border: 'none', padding: '8px', borderRadius: 8, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
                      >
                        Invite to Interview
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: UNIVERSITY PARTNERSHIPS */}
          {activeTab === 'universities' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>🏫 University & Campus Partnerships (MOU)</h2>
                <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>Collaborate on campus recruitment drives, R&D capstones, and joint incubation programs</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
                {universities.map(u => (
                  <div key={u.id} style={{ background: '#fff', padding: 24, borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div style={{ width: 56, height: 56, borderRadius: 14, background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', flexShrink: 0 }}>
                      {u.logo}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{u.name}</h3>
                        <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '3px 10px', borderRadius: 12 }}>{u.mouStatus}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: 4 }}>📍 {u.location}</div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14, background: '#f8fafc', padding: 12, borderRadius: 10, fontSize: '0.8rem' }}>
                        <div>Student Pool: <strong style={{ color: '#0f172a' }}>{u.totalStudents}</strong></div>
                        <div>Campus Drive: <strong style={{ color: '#ea580c' }}>{u.driveDate}</strong></div>
                      </div>

                      <button onClick={() => showToastMsg(`Initiating campus drive request for ${u.name}...`)} style={{ marginTop: 14, width: '100%', background: '#f1f5f9', color: '#0f172a', border: '1px solid #cbd5e1', padding: '8px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>
                        Schedule On-Campus Hiring Drive
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: INTERVIEWS */}
          {activeTab === 'interviews' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>📅 Scheduled Interviews & Meetings</h2>
                  <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>Manage technical interviews, mock rounds, and recruiter evaluation meetings</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
                {interviews.map(m => (
                  <div key={m.id} style={{ background: '#fff', padding: 20, borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ background: '#eff6ff', color: '#2563eb', fontSize: '0.75rem', fontWeight: 800, padding: '3px 10px', borderRadius: 12 }}>{m.round}</span>
                      <span style={{ background: m.status === 'Completed' ? '#f1f5f9' : '#dcfce7', color: m.status === 'Completed' ? '#64748b' : '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '2px 8px', borderRadius: 10 }}>● {m.status}</span>
                    </div>

                    <div>
                      <h3 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{m.candidateName}</h3>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Role: <strong>{m.role}</strong></div>
                    </div>

                    <div style={{ background: '#f8fafc', padding: 10, borderRadius: 8, fontSize: '0.82rem', color: '#334155' }}>
                      <div>📆 {m.date}</div>
                      <div>⏰ {m.time}</div>
                    </div>

                    <button style={{ background: '#10b981', color: '#fff', border: 'none', padding: '10px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <FiVideo /> Join Virtual Room
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS & COMPANY PROFILE */}
          {activeTab === 'settings' && (
            <div style={{ background: '#fff', padding: 28, borderRadius: 16, border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 720 }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>⚙️ Corporate Account & Recruiter Profile</h3>

              <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                <img src={user?.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256"} alt="Recruiter" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '3px solid #ea580c' }} />
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{user?.name || 'Arihant Jain'}</h4>
                  <div style={{ fontSize: '0.85rem', color: '#ea580c', fontWeight: 700 }}>Senior Talent Acquisition Partner</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{user?.email || 'arihant.jain@tmu.ac.in'}</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Company / Organization Name</label>
                  <input type="text" defaultValue="TechCorp India Private Limited" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Corporate HQ Location</label>
                  <input type="text" defaultValue="Bengaluru, Karnataka, India" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }} />
                </div>
              </div>

              <button onClick={() => showToastMsg('Corporate profile saved!')} style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '12px', borderRadius: 10, fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', marginTop: 10 }}>
                Save Corporate Settings
              </button>
            </div>
          )}

        </main>
      </div>

      {/* ── MODAL 1: POST NEW JOB / INTERNSHIP ── */}
      {showPostModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 99999, padding: 20 }} onClick={() => setShowPostModal(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, width: 500, padding: 32, boxShadow: '0 24px 48px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>💼 Create Job / Internship Listing</h3>
              <button onClick={() => setShowPostModal(false)} style={{ background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiX /></button>
            </div>

            <form onSubmit={handlePostJob} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Role Title *</label>
                <input required type="text" value={newJobForm.title} onChange={e => setNewJobForm(p => ({ ...p, title: e.target.value }))} placeholder="e.g., Full Stack Engineer Intern" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Type</label>
                  <select value={newJobForm.type} onChange={e => setNewJobForm(p => ({ ...p, type: e.target.value }))} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }}>
                    <option>Internship</option>
                    <option>Full-time</option>
                    <option>Contract / Live Project</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Location</label>
                  <input type="text" value={newJobForm.location} onChange={e => setNewJobForm(p => ({ ...p, location: e.target.value }))} placeholder="e.g., Remote / Bangalore" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Stipend / Salary Range</label>
                <input type="text" value={newJobForm.stipend} onChange={e => setNewJobForm(p => ({ ...p, stipend: e.target.value }))} placeholder="e.g., ₹25,000 / month or ₹8 - 12 LPA" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Required Skills (comma separated)</label>
                <input type="text" value={newJobForm.skills} onChange={e => setNewJobForm(p => ({ ...p, skills: e.target.value }))} placeholder="e.g., React, Node.js, SQL" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }} />
              </div>

              <button type="submit" style={{ background: '#ea580c', color: '#fff', border: 'none', padding: '12px', borderRadius: 10, fontWeight: 800, fontSize: '0.92rem', cursor: 'pointer', marginTop: 10 }}>
                Publish Listing
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL 2: SCHEDULE INTERVIEW ── */}
      {showInterviewModal && selectedCandidateForInterview && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 99999, padding: 20 }} onClick={() => setShowInterviewModal(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, width: 480, padding: 32, boxShadow: '0 24px 48px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>📅 Invite {selectedCandidateForInterview.name}</h3>
              <button onClick={() => setShowInterviewModal(false)} style={{ background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiX /></button>
            </div>

            <form onSubmit={handleScheduleInterviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Interview Round</label>
                <select value={interviewForm.round} onChange={e => setInterviewForm(p => ({ ...p, round: e.target.value }))} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }}>
                  <option>Technical Round 1</option>
                  <option>System Architecture & Coding</option>
                  <option>HR & Management Discussion</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Select Date 📅 *</label>
                  <input
                    required
                    type="date"
                    value={interviewForm.date || '2026-09-20'}
                    onChange={e => setInterviewForm(p => ({ ...p, date: e.target.value }))}
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '2px solid #2563eb', fontSize: '0.88rem', fontWeight: 600, color: '#0f172a', background: '#eff6ff', cursor: 'pointer', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Select Time Slot ⏰ *</label>
                  <select
                    value={interviewForm.time || '03:00 PM - 03:45 PM'}
                    onChange={e => setInterviewForm(p => ({ ...p, time: e.target.value }))}
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 600, color: '#0f172a', outline: 'none' }}
                  >
                    <option value="10:00 AM - 10:45 AM">10:00 AM - 10:45 AM</option>
                    <option value="11:30 AM - 12:15 PM">11:30 AM - 12:15 PM</option>
                    <option value="02:00 PM - 02:45 PM">02:00 PM - 02:45 PM</option>
                    <option value="03:00 PM - 03:45 PM">03:00 PM - 03:45 PM</option>
                    <option value="04:30 PM - 05:15 PM">04:30 PM - 05:15 PM</option>
                  </select>
                </div>
              </div>

              <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: 10, fontWeight: 800, fontSize: '0.92rem', cursor: 'pointer', marginTop: 10 }}>
                Send Interview Invitation
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
