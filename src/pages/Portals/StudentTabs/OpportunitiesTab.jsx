import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '../../../services/api';
import {
  FiSearch, FiMapPin, FiClock, FiBookmark, FiFilter, FiX,
  FiCheckCircle, FiBriefcase, FiDollarSign, FiPlus, FiBell,
  FiArrowRight, FiUser, FiAward, FiShare2
} from 'react-icons/fi';

const INITIAL_OPPORTUNITIES = [
  {
    id: 1, logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Google', company: 'Google',
    title: 'Software Development Intern', location: 'Bangalore, India', duration: '3 months',
    salary: 'Stipend: ₹80,000/month', tags: ['Python', 'JavaScript', 'Problem Solving', 'Software Development'],
    type: 'Internship', posted: 'Posted 2 days ago', match: 95, experience: '0-2 years', jobType: 'Full Time'
  },
  {
    id: 2, logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Microsoft', company: 'Microsoft',
    title: 'Data Analyst Intern', location: 'Hyderabad, India', duration: '6 months',
    salary: 'Stipend: ₹70,000/month', tags: ['SQL', 'Data Analysis', 'Excel', 'Power BI'],
    type: 'Internship', posted: 'Posted 4 days ago', match: 92, experience: '0-2 years', jobType: 'Full Time'
  },
  {
    id: 3, logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Adobe', company: 'Adobe',
    title: 'Product Analyst Intern', location: 'Remote', duration: '3 months',
    salary: 'Stipend: ₹60,000/month', tags: ['Analytics', 'Product Thinking', 'SQL', 'Dashboarding'],
    type: 'Internship', posted: 'Posted 1 week ago', match: 88, experience: '1-3 years', jobType: 'Full Time'
  },
  {
    id: 4, logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=TCS', company: 'TCS',
    title: 'Full Stack Developer', location: 'Pune, India', duration: 'Full Time',
    salary: 'CTC: ₹7 - 10 LPA', tags: ['React', 'Node.js', 'MongoDB', 'System Design'],
    type: 'Job', posted: 'Posted 3 days ago', match: 85, experience: '0-2 years', jobType: 'Full Time'
  },
  {
    id: 5, logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Amazon', company: 'Amazon',
    title: 'SDE I', location: 'Bangalore, India', duration: 'Full Time',
    salary: 'CTC: ₹16 - 22 LPA', tags: ['Java', 'System Design', 'AWS', 'Problem Solving'],
    type: 'Job', posted: 'Posted 1 week ago', match: 90, experience: '0-2 years', jobType: 'Full Time'
  },
  {
    id: 6, logo: 'https://api.dicebear.com/7.x/identicon/svg?seed=Flipkart', company: 'Flipkart',
    title: 'Backend Developer', location: 'Bangalore, India', duration: 'Full Time',
    salary: 'CTC: ₹14 - 18 LPA', tags: ['Node.js', 'MongoDB', 'Express.js', 'System Design'],
    type: 'Job', posted: 'Posted 1 week ago', match: 85, experience: '1-3 years', jobType: 'Full Time'
  }
];

export default function OpportunitiesTab({ defaultType }) {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type') || defaultType;
  const navigate = useNavigate();

  const [oppList, setOppList] = useState(INITIAL_OPPORTUNITIES);
  const [viewMode, setViewMode] = useState(typeParam === 'job' ? 'jobs' : 'opportunities');
  const [activeTab, setActiveTab] = useState(
    typeParam === 'job' ? 'All Jobs' :
    typeParam === 'internship' ? 'Internships' :
    typeParam === 'project' ? 'Live Projects' :
    typeParam === 'course' ? 'Courses' :
    'All Opportunities'
  );
  const [search, setSearch] = useState('');
  const [bookmarked, setBookmarked] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [selectedModalOpp, setSelectedModalOpp] = useState(null);

  useEffect(() => {
    // Load backend recommendations and merge match scores
    Promise.all([api.getInternships(), api.getJobs()]).then(([internships, jobs]) => {
      if ((internships && internships.length > 0) || (jobs && jobs.length > 0)) {
        const combined = [];
        (internships || []).forEach(item => {
          combined.push({
            id: item.id,
            logo: `https://api.dicebear.com/7.x/identicon/svg?seed=${item.company}`,
            company: item.company,
            title: item.title,
            location: item.location || 'Bangalore, India',
            duration: item.duration || '3 months',
            salary: item.stipend ? `Stipend: ₹${item.stipend}/month` : 'Stipend: ₹50,000/month',
            tags: item.requiredSkills || ['JavaScript', 'React'],
            type: 'Internship',
            posted: 'Active Hiring',
            match: item.matchScore || 85,
            experience: '0-1 year',
            jobType: 'Internship'
          });
        });
        (jobs || []).forEach(item => {
          combined.push({
            id: 100 + item.id,
            logo: `https://api.dicebear.com/7.x/identicon/svg?seed=${item.company}`,
            company: item.company,
            title: item.title,
            location: item.location || 'Pune, India',
            duration: 'Full Time',
            salary: item.salary ? `CTC: ₹${item.salary}` : 'CTC: ₹10 - 15 LPA',
            tags: item.requiredSkills || ['Java', 'SQL', 'System Design'],
            type: 'Job',
            posted: 'Active Hiring',
            match: item.matchScore || 88,
            experience: '0-2 years',
            jobType: 'Full Time'
          });
        });
        if (combined.length > 0) {
          setOppList(combined);
        }
      }
    });
  }, []);

  const handleApply = async (opp) => {
    setAppliedIds(prev => [...prev, opp.id]);
    await api.applyToOpportunity(opp);
  };

  useEffect(() => {
    const activeT = typeParam || defaultType;
    if (activeT === 'job') {
      setViewMode('jobs');
      setActiveTab('All Jobs');
    } else if (activeT === 'internship') {
      setViewMode('opportunities');
      setActiveTab('Internships');
    } else if (activeT === 'project') {
      setViewMode('opportunities');
      setActiveTab('Live Projects');
    } else if (activeT === 'course') {
      setViewMode('opportunities');
      setActiveTab('Courses');
    } else {
      setViewMode('opportunities');
      setActiveTab('All Opportunities');
    }
  }, [typeParam, defaultType]);

  const filteredOpps = oppList.filter(o => {
    if (viewMode === 'jobs' && o.type !== 'Job') return false;
    if (activeTab === 'Internships' && o.type !== 'Internship') return false;
    if (activeTab === 'Jobs' && o.type !== 'Job') return false;
    const matchSearch = o.title.toLowerCase().includes(search.toLowerCase()) ||
      o.company.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  const toggleBookmark = (id) => setBookmarked(b => b.includes(id) ? b.filter(x => x !== id) : [...b, id]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      
      {/* ── Page Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>
            {viewMode === 'jobs' ? 'Jobs' : 'Opportunities'}
          </h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
            {viewMode === 'jobs'
              ? 'Find the right job opportunities to kickstart or grow your career.'
              : 'Explore internships, jobs, live projects and more to kickstart your career.'}
          </p>
        </div>

        {viewMode === 'jobs' ? (
          <button style={{ background: '#ffffff', color: '#2563eb', border: '1.5px solid #2563eb', padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <FiBell /> Job Alerts
          </button>
        ) : (
          <button style={{ background: '#2563eb', color: '#ffffff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)' }}>
            <FiPlus /> Browse by Categories
          </button>
        )}
      </div>

      {/* ── 4 Top Stat Cards Row ── */}
      {viewMode === 'jobs' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          <div style={{ background: '#eff6ff', borderRadius: 14, border: '1px solid #bfdbfe', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>💼</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>350+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e3a8a' }}>Active Job Openings</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Updated daily</div>
            </div>
          </div>

          <div style={{ background: '#ecfdf5', borderRadius: 14, border: '1px solid #a7f3d0', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#10b981', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🏢</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>120+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#065f46' }}>Hiring Companies</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Top brands & startups</div>
            </div>
          </div>

          <div style={{ background: '#f3e8ff', borderRadius: 14, border: '1px solid #ddd6fe', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#8b5cf6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>👥</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>12K+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#5b21b6' }}>Students Placed</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Through Bridge Maker</div>
            </div>
          </div>

          <div style={{ background: '#fffbe8', borderRadius: 14, border: '1px solid #fef08a', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f59e0b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>📊</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>85%</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#854d0e' }}>Profile Match</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Based on your skills</div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          <div style={{ background: '#eff6ff', borderRadius: 14, border: '1px solid #bfdbfe', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>💼</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>120+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1e3a8a' }}>Internships</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Gain real-world experience</div>
            </div>
          </div>

          <div style={{ background: '#ecfdf5', borderRadius: 14, border: '1px solid #a7f3d0', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#10b981', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🏢</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>350+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#065f46' }}>Jobs</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Kickstart your career</div>
            </div>
          </div>

          <div style={{ background: '#f3e8ff', borderRadius: 14, border: '1px solid #ddd6fe', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#8b5cf6', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>👥</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>85+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#5b21b6' }}>Live Projects</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Work on real problems</div>
            </div>
          </div>

          <div style={{ background: '#fffbe8', borderRadius: 14, border: '1px solid #fef08a', padding: 20, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f59e0b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🎓</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>200+</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#854d0e' }}>Courses</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Upgrade your skills</div>
            </div>
          </div>
        </div>
      )}

      {/* ── Search & Filter Controls Bar ── */}
      <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 14, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 260 }}>
          <FiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input
            type="text"
            placeholder={viewMode === 'jobs' ? "Search jobs by title, company or keywords..." : "Search by title, company, skills..."}
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: '100%', padding: '10px 14px 10px 40px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }}
          />
        </div>

        <select style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: '0.85rem', color: '#475569', fontWeight: 600, background: '#fff' }}>
          <option>{viewMode === 'jobs' ? 'Job Type' : 'Type'}</option>
          <option>Full Time</option>
          <option>Internship</option>
        </select>

        <select style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: '0.85rem', color: '#475569', fontWeight: 600, background: '#fff' }}>
          <option>Location</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
          <option>Remote</option>
        </select>

        <select style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: '0.85rem', color: '#475569', fontWeight: 600, background: '#fff' }}>
          <option>{viewMode === 'jobs' ? 'Salary Range' : 'Domain'}</option>
        </select>

        <select style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #cbd5e1', fontSize: '0.85rem', color: '#475569', fontWeight: 600, background: '#fff' }}>
          <option>{viewMode === 'jobs' ? 'Experience' : 'Duration'}</option>
        </select>

        <button style={{ background: '#ffffff', border: '1px solid #cbd5e1', padding: '10px 16px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', color: '#2563eb', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiFilter /> More Filters
        </button>
      </div>

      {/* ── Sub-Tabs & Listing Stats ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: 12 }}>
        <div style={{ display: 'flex', gap: 16 }}>
          {(viewMode === 'jobs'
            ? ['All Jobs', 'Full Time', 'Part Time', 'Remote', 'On-site', 'Hybrid']
            : ['All Opportunities', 'Internships', 'Jobs', 'Live Projects', 'Courses']
          ).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none', border: 'none', fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer',
                color: activeTab === tab ? '#2563eb' : '#64748b',
                borderBottom: activeTab === tab ? '2px solid #2563eb' : '2px solid transparent',
                paddingBottom: 8
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
          Showing 1-10 of 520 | Sort by: <strong style={{ color: '#0f172a' }}>Relevance ˅</strong>
        </div>
      </div>

      {/* ── Main Feed & Sidebar Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        
        {/* Left Column: Listings Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {filteredOpps.map(opp => (
            <div key={opp.id} style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: 14 }}>
              
              {/* Card Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <img src={opp.logo} alt={opp.company} style={{ width: 48, height: 48, borderRadius: 12, border: '1px solid #e2e8f0', padding: 4, background: '#fff' }} />
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>{opp.title}</h3>
                    <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600, marginTop: 2 }}>{opp.company}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {viewMode === 'jobs' ? (
                    <span style={{ background: '#dcfce7', color: '#15803d', fontSize: '0.78rem', fontWeight: 800, padding: '4px 12px', borderRadius: 20 }}>
                      {opp.match}% Match
                    </span>
                  ) : (
                    <span style={{ background: opp.type === 'Internship' ? '#dcfce7' : '#eff6ff', color: opp.type === 'Internship' ? '#15803d' : '#2563eb', fontSize: '0.75rem', fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>
                      {opp.type}
                    </span>
                  )}
                  <button onClick={() => toggleBookmark(opp.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: bookmarked.includes(opp.id) ? '#2563eb' : '#94a3b8' }}>
                    <FiBookmark style={{ fill: bookmarked.includes(opp.id) ? '#2563eb' : 'none' }} />
                  </button>
                </div>
              </div>

              {/* Meta row */}
              <div style={{ display: 'flex', gap: 16, fontSize: '0.82rem', color: '#475569', flexWrap: 'wrap' }}>
                <span>📍 {opp.location}</span>
                <span>⏱️ {opp.duration}</span>
                <span>💰 {opp.salary}</span>
                {viewMode === 'jobs' && <span>👤 {opp.experience}</span>}
              </div>

              {/* Tags row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {opp.tags.map(t => (
                  <span key={t} style={{ background: '#f1f5f9', color: '#475569', padding: '4px 12px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600 }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Footer row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{opp.posted}</span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    onClick={() => setSelectedModalOpp(opp)}
                    style={{
                      background: '#f1f5f9', color: '#334155', border: '1px solid #e2e8f0',
                      padding: '8px 16px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                    }}
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => setAppliedIds(prev => [...prev, opp.id])}
                    style={{
                      background: appliedIds.includes(opp.id) ? '#10b981' : '#2563eb',
                      color: '#ffffff', border: 'none', padding: '8px 18px', borderRadius: 8,
                      fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer'
                    }}
                  >
                    {appliedIds.includes(opp.id) ? '✓ Applied' : 'Apply Now →'}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Right Column: Sidebar Widgets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          {/* Job Search Progress Radial Card (Jobs View Only) */}
          {viewMode === 'jobs' && (
            <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Your Job Search Progress</h3>
                <span style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View Details →</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <div style={{ position: 'relative', width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="64" height="64" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="32" cy="32" r="24" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                    <circle cx="32" cy="32" r="24" fill="none" stroke="#0284c7" strokeWidth="6" strokeDasharray="150" strokeDashoffset="30" />
                  </svg>
                  <span style={{ position: 'absolute', fontWeight: 800, fontSize: '0.85rem', color: '#0f172a' }}>80%</span>
                </div>

                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#16a34a' }}>Great Progress!</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>You are closer to your dream job.</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.78rem' }}>
                {[
                  { label: 'Profile Completed', done: true },
                  { label: 'Skills Added', done: true },
                  { label: 'Resume Uploaded', done: true },
                  { label: 'Applied to 5+ Jobs', done: true },
                  { label: 'Attend an Interview', done: false },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, color: item.done ? '#334155' : '#94a3b8' }}>
                    <span>{item.done ? '🟢' : '⚪'}</span>
                    <span style={{ fontWeight: item.done ? 600 : 500 }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended for You */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Recommended for You</h3>
              <span style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { title: 'Frontend Development Intern', company: 'Swiggy', loc: 'Hyderabad, India', tag: 'Internship', match: '85%' },
                { title: 'Machine Learning Intern', company: 'Amazon', loc: 'Bangalore, India', tag: 'Internship', match: '90%' },
                { title: 'UI/UX Design Intern', company: 'Zomato', loc: 'Remote', tag: 'Internship', match: '78%' },
              ].map((rec, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, borderRadius: 10, background: '#f8fafc' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.82rem', color: '#0f172a' }}>{rec.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{rec.company} • {rec.loc}</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#16a34a', background: '#dcfce7', padding: '2px 8px', borderRadius: 6 }}>{rec.match}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Hiring Companies */}
          {viewMode === 'opportunities' && (
            <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Top Hiring Companies</h3>
                <span style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {['Google', 'Microsoft', 'Adobe', 'Amazon', 'TCS', 'Infosys'].map(comp => (
                  <div key={comp} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: 8, textAlign: 'center', fontSize: '0.75rem', fontWeight: 800, color: '#334155' }}>
                    {comp}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dark Banner CTA Card */}
          <div style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', color: '#ffffff', borderRadius: 16, padding: 22, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '1rem', fontWeight: 800 }}>Get Noticed!</h4>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.78rem', color: '#94a3b8', lineHeight: 1.4 }}>
              Create an impressive resume to increase your chances of getting hired.
            </p>
            <button
              onClick={() => navigate('/student/resume')}
              style={{ background: '#2563eb', color: '#ffffff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', width: '100%' }}
            >
              Build Resume →
            </button>
          </div>

        </div>

      </div>

      {/* ── JOB DETAILS MODAL ── */}
      {selectedModalOpp && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 640, maxHeight: '90vh', overflowY: 'auto', borderRadius: 20, padding: 28, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative' }}>
            <button
              onClick={() => setSelectedModalOpp(null)}
              style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}
            >
              <FiX />
            </button>

            <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 20 }}>
              <img src={selectedModalOpp.logo} alt={selectedModalOpp.company} style={{ width: 56, height: 56, borderRadius: 14, border: '1px solid #e2e8f0', padding: 6, background: '#fff' }} />
              <div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>{selectedModalOpp.title}</h3>
                <div style={{ fontSize: '0.9rem', color: '#2563eb', fontWeight: 700, marginTop: 2 }}>{selectedModalOpp.company} • <span style={{ color: '#64748b', fontWeight: 500 }}>{selectedModalOpp.location}</span></div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, background: '#f8fafc', padding: 14, borderRadius: 12, marginBottom: 20, fontSize: '0.8rem' }}>
              <div><span style={{ color: '#64748b' }}>Compensation:</span> <div style={{ fontWeight: 800, color: '#0f172a', marginTop: 2 }}>{selectedModalOpp.salary}</div></div>
              <div><span style={{ color: '#64748b' }}>Type & Term:</span> <div style={{ fontWeight: 800, color: '#0f172a', marginTop: 2 }}>{selectedModalOpp.type} ({selectedModalOpp.duration})</div></div>
              <div><span style={{ color: '#64748b' }}>Profile Match:</span> <div style={{ fontWeight: 800, color: '#16a34a', marginTop: 2 }}>{selectedModalOpp.match}% High</div></div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, fontSize: '0.85rem', color: '#334155', lineHeight: 1.6 }}>
              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>About the Role</h4>
                <p style={{ margin: 0 }}>Join the engineering team at {selectedModalOpp.company} to work on cutting-edge scalable systems, design robust APIs, and build user experiences used by millions globally.</p>
              </div>

              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Key Responsibilities</h4>
                <ul style={{ margin: '0 0 0 18px', padding: 0 }}>
                  <li>Design, develop, test, deploy, and maintain software services.</li>
                  <li>Collaborate with cross-functional teams including Product, UX, and QA.</li>
                  <li>Optimize applications for maximum speed, scalability, and security.</li>
                </ul>
              </div>

              <div>
                <h4 style={{ margin: '0 0 6px 0', fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Eligibility & Selection Process</h4>
                <div style={{ background: '#eff6ff', padding: 12, borderRadius: 8, color: '#1e40af', fontSize: '0.8rem' }}>
                  <strong>Eligibility:</strong> B.Tech / BCA / MCA (2025/2026/2027 batch) with CGPA ≥ 7.0<br/>
                  <strong>Rounds:</strong> 1. Online Coding Assessment ➔ 2. Technical Interview ➔ 3. HR Fitment Round
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24, paddingTop: 16, borderTop: '1px solid #e2e8f0' }}>
              <button onClick={() => setSelectedModalOpp(null)} style={{ padding: '10px 18px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>Close</button>
              <button
                onClick={() => {
                  setAppliedIds(prev => [...prev, selectedModalOpp.id]);
                  setSelectedModalOpp(null);
                }}
                style={{
                  background: appliedIds.includes(selectedModalOpp.id) ? '#10b981' : '#2563eb',
                  color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 8, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer'
                }}
              >
                {appliedIds.includes(selectedModalOpp.id) ? '✓ Already Applied' : 'Submit 1-Click Application'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
