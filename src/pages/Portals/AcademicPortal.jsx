import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiGrid, FiUsers, FiBookOpen, FiFileText, FiCalendar,
  FiSettings, FiLogOut, FiBell, FiChevronDown, FiPlus,
  FiCheckCircle, FiClock, FiSearch, FiArrowRight, FiBook,
  FiAward, FiCheck, FiX, FiLayers
} from 'react-icons/fi';
import { FaUniversity, FaGraduationCap, FaChalkboardTeacher, FaBookReader } from 'react-icons/fa';
import './PortalCommon.css';

const MOCK_COHORTS = [
  { id: 1, name: 'BCA 2024-2027 (Section A)', students: 64, avgCgpa: '8.84', placementRate: '92%', mentor: 'Dr. Priya Nair' },
  { id: 2, name: 'B.Tech CSE (Section B)', students: 58, avgCgpa: '8.65', placementRate: '88%', mentor: 'Prof. Suresh Kumar' },
  { id: 3, name: 'B.Sc Data Science (Batch 2025)', students: 42, avgCgpa: '8.90', placementRate: '95%', mentor: 'Dr. Priya Nair' }
];

const MOCK_CURRICULUM = [
  { id: 1, title: 'Data Structures & Algorithms (CS201)', industryMatch: '94%', status: 'Industry Aligned', skills: ['Trees', 'Graphs', 'Dynamic Programming'] },
  { id: 2, title: 'Full Stack Web Engineering (CS305)', industryMatch: '91%', status: 'Industry Aligned', skills: ['React', 'Node.js', 'REST APIs', 'SQL'] },
  { id: 3, title: 'Cloud Computing & DevOps (CS402)', industryMatch: '82%', status: 'Needs Review', skills: ['Docker', 'AWS', 'CI/CD'] }
];

const MOCK_GRANTS = [
  { id: 1, title: 'AI for Healthcare Diagnostics', agency: 'DST-SERB Grant', amount: '₹14,50,000', status: 'Approved', tenure: '2024 - 2026' },
  { id: 2, title: 'Edge Computing in Smart Agriculture', agency: 'ICMR / Corporate R&D', amount: '₹8,00,000', status: 'In Review', tenure: '2025 - 2026' }
];

export default function AcademicPortal() {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [cohorts] = useState(MOCK_COHORTS);
  const [curriculum] = useState(MOCK_CURRICULUM);
  const [grants] = useState(MOCK_GRANTS);
  const [toast, setToast] = useState(null);

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="portal-root">
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: 24, right: 24, background: '#0f172a', color: '#fff', padding: '12px 20px', borderRadius: 12, fontSize: '0.88rem', fontWeight: 600, zIndex: 99999, boxShadow: '0 10px 30px rgba(0,0,0,0.25)' }}>
          {toast}
        </div>
      )}

      {/* Sidebar */}
      <aside className="portal-sidebar">
        <a href="/" className="portal-sidebar-logo" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="34" height="34" viewBox="0 0 48 48" fill="none">
            <rect width="48" height="48" rx="12" fill="#f5f3ff"/>
            <path d="M24 10L6 20L24 30L42 20L24 10Z" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 23.5V33.5C12 33.5 17 37 24 37C31 37 36 33.5 36 33.5V23.5" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round"/>
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.03em' }}>
              Bridge<span style={{ color: '#7c3aed' }}>Academic</span>
            </span>
            <span style={{ fontSize: '0.65rem', color: '#7c3aed', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Faculty Portal</span>
          </div>
        </a>

        <div className="portal-sidebar-badge academic">
          <FaUniversity style={{ marginRight: 4 }} /> Academician Portal
        </div>

        <nav className="portal-sidebar-nav">
          <button className={`portal-nav-item${activeTab === 'overview' ? ' active' : ''}`} onClick={() => setActiveTab('overview')}>
            <span className="portal-nav-item-icon"><FiGrid /></span>
            <span className="portal-nav-item-label">Faculty Dashboard</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'cohorts' ? ' active' : ''}`} onClick={() => setActiveTab('cohorts')}>
            <span className="portal-nav-item-icon"><FiUsers /></span>
            <span className="portal-nav-item-label">Student Cohorts</span>
            <span className="portal-nav-badge" style={{ background: '#7c3aed' }}>{cohorts.length}</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'curriculum' ? ' active' : ''}`} onClick={() => setActiveTab('curriculum')}>
            <span className="portal-nav-item-icon"><FiBookOpen /></span>
            <span className="portal-nav-item-label">Syllabus Alignment</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'grants' ? ' active' : ''}`} onClick={() => setActiveTab('grants')}>
            <span className="portal-nav-item-icon"><FiFileText /></span>
            <span className="portal-nav-item-label">Research Grants</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'events' ? ' active' : ''}`} onClick={() => setActiveTab('events')}>
            <span className="portal-nav-item-icon"><FiCalendar /></span>
            <span className="portal-nav-item-label">Webinars & Seminars</span>
          </button>

          <button className={`portal-nav-item${activeTab === 'settings' ? ' active' : ''}`} onClick={() => setActiveTab('settings')}>
            <span className="portal-nav-item-icon"><FiSettings /></span>
            <span className="portal-nav-item-label">Faculty Settings</span>
          </button>
        </nav>
      </aside>

      {/* Main Container */}
      <div className="portal-main">
        {/* Topbar */}
        <header className="portal-topbar">
          <div className="portal-topbar-left">
            <div className="portal-search" style={{ minWidth: 380 }}>
              <FiSearch className="portal-search-icon" />
              <input type="text" placeholder="Search students, course subjects, research papers..." />
            </div>
          </div>

          <div className="portal-topbar-right">

            <div className="portal-bell">
              <FiBell />
              <div className="portal-bell-dot" />
            </div>

            <div className="portal-topbar-avatar" onClick={() => setActiveTab('settings')}>
              <img src={user?.avatar || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256"} alt={user?.name || 'Academician'} />
              <div className="portal-topbar-userinfo">
                <span className="portal-topbar-name">{user?.name || 'Dr. Priya Nair'}</span>
                <span className="portal-topbar-role" style={{ color: '#7c3aed', fontWeight: 700 }}>Department Chair</span>
              </div>
              <FiChevronDown className="portal-topbar-chevron" />
            </div>

            <button className="portal-logout-btn" onClick={handleLogout}>
              <FiLogOut /> <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="portal-body">
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Academic Hero */}
              <div style={{
                background: 'linear-gradient(135deg, #2e1065 0%, #5b21b6 60%, #7c3aed 100%)',
                borderRadius: 20, padding: '32px 40px', color: '#fff', display: 'flex',
                alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 24px rgba(124,58,237,0.2)'
              }}>
                <div style={{ maxWidth: 560 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#ddd6fe', marginBottom: 6 }}>
                    Department of Computer Science & Applications
                  </div>
                  <h1 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 900 }}>
                    Welcome, {user?.name || 'Professor'}! 🏛️
                  </h1>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: '#ddd6fe', lineHeight: 1.5 }}>
                    Monitor student cohort performance, review industry-aligned syllabus metrics, track corporate research grants, and mentor academic excellence.
                  </p>
                </div>
              </div>

              {/* 4 Stats Cards */}
              <div className="portal-stats-row">
                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#f3e8ff', color: '#7c3aed' }}>
                    <FiUsers />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">240</div>
                    <div className="portal-stat-label">Enrolled Students</div>
                    <span className="portal-stat-trend up">Across 3 Batches</span>
                  </div>
                </div>

                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                    <FiTrendingUp />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">84%</div>
                    <div className="portal-stat-label">Placement Success</div>
                    <span className="portal-stat-trend up">Top 5% University Rank</span>
                  </div>
                </div>

                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#dcfce7', color: '#16a34a' }}>
                    <FiBookOpen />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">{curriculum.length}</div>
                    <div className="portal-stat-label">Active Curriculums</div>
                    <span className="portal-stat-trend up">Industry Benchmark Verified</span>
                  </div>
                </div>

                <div className="portal-stat-card">
                  <div className="portal-stat-icon-wrap" style={{ background: '#fef3c7', color: '#d97706' }}>
                    <FiFileText />
                  </div>
                  <div className="portal-stat-info">
                    <div className="portal-stat-val">{grants.length}</div>
                    <div className="portal-stat-label">Research Grants</div>
                    <span className="portal-stat-trend up">Total ₹22.5 Lakhs</span>
                  </div>
                </div>
              </div>

              {/* Cohorts & Syllabus Grid */}
              <div className="portal-two-col">
                <div className="portal-col-left">
                  <div className="portal-card">
                    <div className="portal-card-header">
                      <div>
                        <div className="portal-card-title">🎓 Student Cohorts Summary</div>
                        <div className="portal-card-subtitle">Performance and placement stats by batch</div>
                      </div>
                      <button className="portal-card-link" onClick={() => setActiveTab('cohorts')}>All Batches →</button>
                    </div>

                    <div className="portal-card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {cohorts.map(c => (
                        <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                          <div>
                            <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>{c.name}</h4>
                            <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 2 }}>Faculty Lead: <strong>{c.mentor}</strong> • Students: <strong>{c.students}</strong></div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#16a34a' }}>{c.placementRate}</div>
                            <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Placed</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="portal-col-right">
                  <div className="portal-widget">
                    <div className="portal-widget-header">
                      <span className="portal-widget-title">📘 Syllabus Alignment Index</span>
                    </div>

                    <div className="portal-widget-body">
                      {curriculum.map(s => (
                        <div key={s.id} style={{ padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0f172a' }}>{s.title}</div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: 4 }}>
                            <span style={{ color: '#7c3aed', fontWeight: 700 }}>Match: {s.industryMatch}</span>
                            <span style={{ background: '#dcfce7', color: '#15803d', padding: '1px 6px', borderRadius: 6, fontWeight: 700 }}>{s.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'cohorts' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>🎓 Student Cohorts & Batches</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {cohorts.map(c => (
                  <div key={c.id} style={{ background: '#fff', padding: 22, borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>{c.name}</h3>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Mentor: {c.mentor}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14, background: '#f8fafc', padding: 12, borderRadius: 10, fontSize: '0.8rem' }}>
                      <div>Total Students: <strong>{c.students}</strong></div>
                      <div>Avg CGPA: <strong style={{ color: '#16a34a' }}>{c.avgCgpa}</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>📘 Syllabus & Industry Alignment</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {curriculum.map(s => (
                  <div key={s.id} style={{ background: '#fff', padding: 20, borderRadius: 16, border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>{s.title}</h3>
                      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                        {s.skills.map(sk => <span key={sk} style={{ background: '#eff6ff', color: '#2563eb', padding: '3px 8px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 700 }}>{sk}</span>)}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 900, color: '#7c3aed' }}>{s.industryMatch}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Industry Benchmark Match</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'grants' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>📑 Research Grants & Funded Projects</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
                {grants.map(g => (
                  <div key={g.id} style={{ background: '#fff', padding: 22, borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                    <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.72rem', fontWeight: 800, padding: '3px 10px', borderRadius: 12 }}>{g.status}</span>
                    <h3 style={{ margin: '8px 0 4px 0', fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{g.title}</h3>
                    <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{g.agency} • Tenure: {g.tenure}</div>
                    <div style={{ marginTop: 14, fontSize: '1.2rem', fontWeight: 900, color: '#2563eb' }}>Grant Value: {g.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div style={{ background: '#fff', padding: 28, borderRadius: 16, border: '1px solid #e2e8f0' }}>
              <h2 style={{ margin: '0 0 12px 0', fontSize: '1.3rem', fontWeight: 800 }}>📅 Academic Webinars & Industry Seminars</h2>
              <p style={{ color: '#64748b', margin: 0 }}>Organize guest lectures, hackathons, and academic seminars with corporate partners.</p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div style={{ background: '#fff', padding: 28, borderRadius: 16, border: '1px solid #e2e8f0', maxWidth: 640 }}>
              <h2 style={{ margin: '0 0 14px 0', fontSize: '1.2rem', fontWeight: 800 }}>⚙️ Faculty Profile Settings</h2>
              <div style={{ fontSize: '0.88rem', color: '#475569' }}>Name: <strong>Dr. Priya Nair</strong></div>
              <div style={{ fontSize: '0.88rem', color: '#475569', marginTop: 6 }}>Department: <strong>Computer Science & Applications</strong></div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
