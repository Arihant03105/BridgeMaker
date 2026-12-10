import React, { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import {
  FiBookmark, FiMapPin, FiClock, FiCheck, FiArrowRight,
  FiBriefcase, FiTrendingUp, FiBook, FiStar
} from 'react-icons/fi';

const OPPORTUNITIES = [
  { id:1, emoji:'🏢', title:'Frontend Developer Intern', company:'TechCorp India', location:'Bangalore', duration:'3 months', match:92, type:'Internship', tag:'Remote' },
  { id:2, emoji:'🌐', title:'Data Science Intern', company:'Analytics Hub', location:'Mumbai', duration:'6 months', match:85, type:'Internship', tag:'Hybrid' },
  { id:3, emoji:'💼', title:'Product Manager – SaaS', company:'StartupX', location:'Delhi', duration:'Full-time', match:78, type:'Job', tag:'On-site' },
  { id:4, emoji:'🚀', title:'Full Stack Developer', company:'InnovateTech', location:'Pune', duration:'Full-time', match:74, type:'Job', tag:'Remote' },
];

const COURSES = [
  { id:1, emoji:'⚛️', bg:'#eff6ff', title:'React – The Complete Guide', provider:'Udemy', progress:72 },
  { id:2, emoji:'🐍', bg:'#f0fdf4', title:'Python for Data Science', provider:'Coursera', progress:45 },
  { id:3, emoji:'🎨', bg:'#fdf4ff', title:'UI/UX Design Fundamentals', provider:'Skillshare', progress:28 },
];

const STEPS = [
  { label:'Build Profile',         status:'completed' },
  { label:'Take Assessment',       status:'completed' },
  { label:'Learn & Improve',       status:'active' },
  { label:'Apply for Opportunities',status:'upcoming' },
  { label:'Get Hired',             status:'upcoming' },
];

const TASKS = [
  { icon:'📋', text:'Complete Skills Assessment', due:'Due Today',    urgency:'urgent' },
  { icon:'📄', text:'Update Resume with Projects', due:'Due in 2 days', urgency:'' },
  { icon:'🎯', text:'Apply to 3 Internships',    due:'Due in 5 days', urgency:'' },
];

const ANNOUNCEMENTS = [
  { icon:'📢', title:'New Campus Drive – Google', desc:'Applications open for SWE Intern 2025.', time:'2h ago', isNew:true },
  { icon:'🏆', title:'Hackathon Results Out',    desc:'Check your ranking on the portal.',       time:'1d ago', isNew:false },
  { icon:'📚', title:'New Courses Added',        desc:'25 new industry-aligned courses added.',   time:'3d ago', isNew:false },
];

const CHECKLIST = [
  { label:'Basic Info',  done:true },
  { label:'Education',   done:true },
  { label:'Skills',      done:true },
  { label:'Resume',      done:false },
  { label:'Projects',    done:false },
];

const ONETABS = ['Internships','Jobs','Live Projects','Courses'];

export default function DashboardTab() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Internships');
  const [bookmarked, setBookmarked] = useState([]);
  const profilePct = 60;

  const filteredOpps = OPPORTUNITIES.filter(o => {
    if (activeTab === 'Internships') return o.type === 'Internship';
    if (activeTab === 'Jobs') return o.type === 'Job';
    return true;
  });

  const toggleBookmark = (id) => {
    setBookmarked(b => b.includes(id) ? b.filter(x => x !== id) : [...b, id]);
  };

  const getMatchClass = (m) => m >= 85 ? 'high' : m >= 70 ? 'medium' : 'low';

  return (
    <div>
      {/* Hero Banner (Light Mode) */}
      <div className="portal-hero">
        <div className="portal-hero-left">
          <div className="portal-hero-eyebrow">Skills today. Opportunities tomorrow.</div>
          <h1 className="portal-hero-title">Welcome Back, {user?.name?.split(' ')[0] || 'Ekansh'}! 👋</h1>
          <p className="portal-hero-sub">Your career dashboard is ready. 3 new opportunities match your profile today.</p>
        </div>
        <div className="portal-hero-right">
          <div className="portal-hero-quote">
            "Success is not the key to happiness.<br/>Happiness is the key to success.<br/>If you love what you are doing,<br/>you will be successful."
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="portal-stats-row">
        <div className="portal-stat-card">
          <div className="portal-stat-icon-wrap" style={{ background:'#eff6ff' }}>
            <FiStar color="#3b82f6" />
          </div>
          <div className="portal-stat-info">
            <div className="portal-stat-val">60%</div>
            <div className="portal-stat-label">Profile Completion</div>
            <div className="portal-stat-progress"><div className="portal-stat-progress-fill" style={{ width:'60%', background:'#3b82f6' }}/></div>
          </div>
        </div>
        <div className="portal-stat-card">
          <div className="portal-stat-icon-wrap" style={{ background:'#f0fdf4' }}>
            <FiCheck color="#16a34a" />
          </div>
          <div className="portal-stat-info">
            <div className="portal-stat-val">12<span style={{fontSize:'1rem',color:'#64748b'}}>/18</span></div>
            <div className="portal-stat-label">Skills Matched</div>
            <div className="portal-stat-progress"><div className="portal-stat-progress-fill" style={{ width:'67%', background:'#16a34a' }}/></div>
          </div>
        </div>
        <div className="portal-stat-card">
          <div className="portal-stat-icon-wrap" style={{ background:'#fdf4ff' }}>
            <FiBriefcase color="#9333ea" />
          </div>
          <div className="portal-stat-info">
            <div className="portal-stat-val">247</div>
            <div className="portal-stat-label">Opportunities</div>
            <span className="portal-stat-trend up">↑ 12 new this week</span>
          </div>
        </div>
        <div className="portal-stat-card">
          <div className="portal-stat-icon-wrap" style={{ background:'#fff7ed' }}>
            <FiBook color="#ea580c" />
          </div>
          <div className="portal-stat-info">
            <div className="portal-stat-val">3</div>
            <div className="portal-stat-label">Learning Progress</div>
            <span className="portal-stat-trend up">↑ Courses in Progress</span>
          </div>
        </div>
      </div>

      {/* Two column */}
      <div className="portal-two-col">
        <div className="portal-col-left">

          {/* Recommended Opportunities */}
          <div className="portal-card">
            <div className="portal-card-header">
              <div>
                <div className="portal-card-title">Recommended Opportunities</div>
                <div className="portal-card-subtitle">Matched to your skills and profile</div>
              </div>
              <a className="portal-card-link">View All <FiArrowRight /></a>
            </div>
            <div className="portal-card-body">
              <div className="portal-tabs">
                {ONETABS.map(t => (
                  <button key={t} className={`portal-tab${activeTab===t?' active':''}`} onClick={() => setActiveTab(t)}>{t}</button>
                ))}
              </div>
              <div className="portal-opp-grid">
                {filteredOpps.length === 0 ? (
                  <div style={{ gridColumn:'1/-1', textAlign:'center', padding:32, color:'#94a3b8' }}>
                    No {activeTab} available right now.
                  </div>
                ) : filteredOpps.map(opp => (
                  <div key={opp.id} className="portal-opp-card">
                    <div className="portal-opp-card-top">
                      <div className="portal-opp-logo">{opp.emoji}</div>
                      <div className="portal-opp-info">
                        <div className="portal-opp-title">{opp.title}</div>
                        <div className="portal-opp-company">{opp.company}</div>
                      </div>
                      <button className="portal-opp-bookmark" onClick={() => toggleBookmark(opp.id)}>
                        <FiBookmark style={{ fill: bookmarked.includes(opp.id) ? '#4f8ef7' : 'none', color: bookmarked.includes(opp.id) ? '#4f8ef7' : undefined }} />
                      </button>
                    </div>
                    <div className="portal-opp-meta">
                      <span className="portal-opp-meta-item"><FiMapPin />{opp.location}</span>
                      <span className="portal-opp-meta-item"><FiClock />{opp.duration}</span>
                    </div>
                    <div className="portal-opp-footer">
                      <div style={{ display:'flex', gap:8 }}>
                        <span className={`portal-match-badge ${getMatchClass(opp.match)}`}>⚡ {opp.match}% Match</span>
                        <span className="portal-type-tag">{opp.tag}</span>
                      </div>
                      <button className="portal-opp-apply-btn">Apply Now</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Career Roadmap Stepper */}
          <div className="portal-card">
            <div className="portal-card-header">
              <div>
                <div className="portal-card-title">Your Career Roadmap</div>
                <div className="portal-card-subtitle">Step-by-step journey to getting hired</div>
              </div>
              <a className="portal-card-link">Full View <FiArrowRight /></a>
            </div>
            <div className="portal-card-body">
              <div className="portal-stepper">
                {STEPS.map((step, i) => (
                  <div key={i} className={`portal-step ${step.status}`}>
                    <div className="portal-step-circle">
                      {step.status === 'completed' ? <FiCheck /> : i+1}
                    </div>
                    <div className="portal-step-label">{step.label}</div>
                    <div className="portal-step-status">
                      {step.status === 'completed' ? 'Completed' : step.status === 'active' ? 'In Progress' : 'Upcoming'}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Continue Learning */}
          <div className="portal-card">
            <div className="portal-card-header">
              <div>
                <div className="portal-card-title">Continue Learning</div>
                <div className="portal-card-subtitle">Pick up where you left off</div>
              </div>
              <a className="portal-card-link">All Courses <FiArrowRight /></a>
            </div>
            <div className="portal-card-body">
              <div className="portal-course-grid">
                {COURSES.map(c => (
                  <div key={c.id} className="portal-course-card">
                    <div className="portal-course-thumb" style={{ background: c.bg }}>{c.emoji}</div>
                    <div className="portal-course-body">
                      <div className="portal-course-title">{c.title}</div>
                      <div className="portal-course-provider">{c.provider}</div>
                      <div className="portal-progress-bar">
                        <div className="portal-progress-fill" style={{ width:`${c.progress}%` }} />
                      </div>
                      <div className="portal-progress-text">
                        <span>Progress</span><span>{c.progress}%</span>
                      </div>
                      <button className="portal-continue-btn">Continue Learning</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar Widgets */}
        <div className="portal-col-right">

          {/* Profile Completion Ring */}
          <div className="portal-widget">
            <div className="portal-widget-header">
              <span className="portal-widget-title">Complete Your Profile</span>
            </div>
            <div className="portal-ring-wrap">
              <svg width="72" height="72" className="portal-ring-svg">
                <circle cx="36" cy="36" r="28" fill="none" stroke="#f1f5f9" strokeWidth="7"/>
                <circle cx="36" cy="36" r="28" fill="none" stroke="#3b82f6" strokeWidth="7"
                  strokeDasharray={`${2*Math.PI*28*profilePct/100} ${2*Math.PI*28}`}
                  strokeLinecap="round"/>
              </svg>
              <div className="portal-ring-info">
                <div className="portal-ring-pct">{profilePct}%</div>
                <div className="portal-ring-label">Profile Complete</div>
              </div>
            </div>
            <div className="portal-checklist">
              {CHECKLIST.map(item => (
                <div key={item.label} className="portal-check-item">
                  <div className={`portal-check-dot ${item.done?'done':'pending'}`}>
                    {item.done ? '✓' : '○'}
                  </div>
                  <span style={{ color: item.done ? '#0f172a' : '#94a3b8', textDecoration: item.done ? 'none' : 'none' }}>{item.label}</span>
                </div>
              ))}
            </div>
            <button className="portal-widget-cta">Complete Profile</button>
          </div>

          {/* Upcoming Tasks */}
          <div className="portal-widget">
            <div className="portal-widget-header">
              <span className="portal-widget-title">Upcoming Tasks</span>
              <a className="portal-card-link" style={{fontSize:'0.75rem'}}>View All</a>
            </div>
            <div className="portal-widget-body">
              {TASKS.map((t,i) => (
                <div key={i} className="portal-widget-item">
                  <div className="portal-widget-item-icon" style={{ background:'#f1f5f9', fontSize:'1rem' }}>{t.icon}</div>
                  <div className="portal-widget-item-info">
                    <div className="portal-widget-item-title">{t.text}</div>
                    <div className="portal-widget-item-sub">{t.due}</div>
                  </div>
                  {t.urgency === 'urgent' && <span className="portal-widget-item-badge portal-urgent-badge">Urgent</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Announcements */}
          <div className="portal-widget">
            <div className="portal-widget-header">
              <span className="portal-widget-title">Announcements</span>
              <a className="portal-card-link" style={{fontSize:'0.75rem'}}>View All</a>
            </div>
            <div className="portal-widget-body">
              {ANNOUNCEMENTS.map((a,i) => (
                <div key={i} className="portal-widget-item">
                  <div className="portal-widget-item-icon" style={{ background:'#f1f5f9', fontSize:'1rem' }}>{a.icon}</div>
                  <div className="portal-widget-item-info">
                    <div className="portal-widget-item-title">{a.title}</div>
                    <div className="portal-widget-item-sub">{a.desc}</div>
                    <div className="portal-widget-item-sub" style={{marginTop:2}}>{a.time}</div>
                  </div>
                  {a.isNew && <span className="portal-widget-item-badge portal-new-badge">New</span>}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
