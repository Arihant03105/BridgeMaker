import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { api } from '../../../services/api';
import {
  FiEdit, FiCamera, FiMail, FiPhone, FiMapPin,
  FiUser, FiBookOpen, FiAward, FiBriefcase, FiFileText,
  FiSettings, FiGrid, FiEdit3, FiCheckCircle, FiClock,
  FiLinkedin, FiGithub, FiGlobe, FiInstagram, FiArrowRight,
  FiLayers, FiPlus, FiCheck
} from 'react-icons/fi';

export default function ProfileTab() {
  const { user } = useAuth();
  const [activeSubTab, setActiveSubTab] = useState('Overview');
  const [isEditing, setIsEditing] = useState(false);

  // Editable Profile State matching screenshot
  const [profile, setProfile] = useState({
    name: user?.name || 'Ekansh Mittal',
    degree: 'BCA - Section A',
    university: 'Chandigarh University',
    email: user?.email || 'ekanshmittal@example.com',
    phone: '+91 98765 43210',
    location: 'Mohali, Punjab, India',
    quote: 'Aspiring to build solutions that create real impact.',
    studentId: 'TCA2468175',
    program: 'Bachelor of Computer Applications',
    year: '2nd Year',
    section: 'A',
    joiningYear: '2024',
    graduationYear: '2027',
    about: 'I am a BCA student passionate about technology, problem-solving, and continuous learning. I enjoy working on real-world projects and exploring opportunities in software development, data analysis, and emerging technologies.',
    interests: [
      'Web Development', 'Artificial Intelligence', 'Data Analysis',
      'Open Source', 'UI/UX Design', 'Tech Blogs', 'Competitive Programming'
    ],
    socials: {
      linkedin: 'linkedin.com/in/ekanshmittal',
      github: 'github.com/ekanshmittal',
      website: 'ekansh.dev',
      instagram: 'instagram.com/ekanshmittal'
    }
  });

  useEffect(() => {
    api.getStudentProfile().then(data => {
      if (data) {
        setProfile(prev => ({
          ...prev,
          name: data.name || prev.name,
          email: data.email || prev.email,
          about: data.bio || prev.about,
          degree: `${data.branch || 'BCA'} - Section A`,
          university: data.college || prev.university,
          studentId: `TCA${data.id || '2468175'}`
        }));
      }
    });
  }, []);

  const handleSaveProfile = async () => {
    if (isEditing) {
      await api.updateStudentProfile({
        name: profile.name,
        bio: profile.about,
        email: profile.email
      });
    }
    setIsEditing(!isEditing);
  };

  const profileCompletion = 80;

  const SUB_TABS = [
    { id: 'Overview', label: 'Overview', icon: <FiGrid /> },
    { id: 'Academic Details', label: 'Academic Details', icon: <FiBookOpen /> },
    { id: 'Skills', label: 'Skills', icon: <FiLayers /> },
    { id: 'Projects', label: 'Projects', icon: <FiBriefcase /> },
    { id: 'Certifications', label: 'Certifications', icon: <FiAward /> },
    { id: 'Experience', label: 'Experience', icon: <FiUser /> },
    { id: 'Resume', label: 'Resume', icon: <FiFileText /> },
    { id: 'Settings', label: 'Settings', icon: <FiSettings /> },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      {/* ── Page Top Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>My Profile</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
            Manage your personal information, academic details, skills, and more.
          </p>
        </div>
        <button
          onClick={handleSaveProfile}
          style={{
            background: '#2563eb', color: '#ffffff', border: 'none',
            padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem',
            display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(37,99,235,0.25)', transition: 'all 0.2s'
          }}
        >
          <FiEdit /> {isEditing ? 'Save Profile' : 'Edit Profile'}
        </button>
      </div>

      {/* ── Main Profile Banner Card ── */}
      <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32, alignItems: 'center' }}>
          
          {/* Left: Avatar & Personal Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=Ekansh`}
                  alt={profile.name}
                  style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: '3px solid #eff6ff', background: '#f1f5f9' }}
                />
                <button style={{
                  position: 'absolute', bottom: 2, right: 2, width: 28, height: 28,
                  borderRadius: '50%', background: '#1e293b', color: '#fff', border: '2px solid #fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                }}>
                  <FiCamera size={13} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>{profile.name}</h2>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#64748b' }}>
                  {profile.degree} · <span style={{ color: '#334155' }}>{profile.university}</span>
                </div>
                
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 6, fontSize: '0.82rem', color: '#64748b' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMail style={{ color: '#64748b' }} /> {profile.email}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiPhone style={{ color: '#64748b' }} /> {profile.phone}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMapPin style={{ color: '#64748b' }} /> {profile.location}</span>
                </div>
              </div>
            </div>

            {/* Tagline Box */}
            <div style={{ background: '#f0f9ff', border: '1px solid #e0f2fe', padding: '12px 18px', borderRadius: 10, fontSize: '0.88rem', color: '#0369a1', fontWeight: 600, fontStyle: 'italic' }}>
              "{profile.quote}"
            </div>
          </div>

          {/* Right: Academic Specifications */}
          <div style={{ borderLeft: '1px solid #f1f5f9', paddingLeft: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '🆔', label: 'Student ID', val: profile.studentId },
              { icon: '🎓', label: 'Program', val: profile.program },
              { icon: '📅', label: 'Year', val: profile.year },
              { icon: '🏫', label: 'Section', val: profile.section },
              { icon: '🗓️', label: 'Joining Year', val: profile.joiningYear },
              { icon: '🎓', label: 'Graduation Year', val: profile.graduationYear },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.83rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b' }}>
                  <span>{item.icon}</span> {item.label}
                </span>
                <span style={{ fontWeight: 700, color: '#0f172a' }}>{item.val}</span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* ── Sub-Tab Navigation ── */}
      <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 2, overflowX: 'auto' }}>
        {SUB_TABS.map(tab => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 16px',
                borderRadius: '8px 8px 0 0', fontSize: '0.85rem', fontWeight: 700,
                border: 'none', background: isActive ? '#eff6ff' : 'transparent',
                color: isActive ? '#2563eb' : '#64748b', cursor: 'pointer',
                borderBottom: isActive ? '3px solid #2563eb' : '3px solid transparent',
                transition: 'all 0.15s'
              }}
            >
              <span style={{ fontSize: '1rem' }}>{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Tab Content Areas ── */}
      {activeSubTab === 'Overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Main 2 Column Section */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
            
            {/* Left Column: About Me & Bottom Row */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              
              {/* About Me Card */}
              <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FiUser style={{ color: '#2563eb' }} /> About Me
                  </h3>
                  <button onClick={() => setIsEditing(true)} style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <FiEdit3 /> Edit
                  </button>
                </div>
                <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {profile.about}
                </p>
              </div>

              {/* Bottom Row (Interests + Social Links) */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                
                {/* Interests Card */}
                <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
                      🎯 Interests
                    </h4>
                    <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <FiEdit3 /> Edit
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {profile.interests.map(item => (
                      <span key={item} style={{ background: '#eff6ff', color: '#2563eb', padding: '6px 14px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 600 }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links Card */}
                <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
                      🔗 Social Links
                    </h4>
                    <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <FiEdit3 /> Edit
                    </button>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <a href={`https://${profile.socials.linkedin}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', color: '#0284c7', textDecoration: 'none', fontWeight: 600 }}>
                      <FiLinkedin style={{ color: '#0284c7', fontSize: '1rem' }} /> {profile.socials.linkedin}
                    </a>
                    <a href={`https://${profile.socials.github}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', color: '#1e293b', textDecoration: 'none', fontWeight: 600 }}>
                      <FiGithub style={{ color: '#1e293b', fontSize: '1rem' }} /> {profile.socials.github}
                    </a>
                    <a href={`https://${profile.socials.website}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', color: '#2563eb', textDecoration: 'none', fontWeight: 600 }}>
                      <FiGlobe style={{ color: '#2563eb', fontSize: '1rem' }} /> {profile.socials.website}
                    </a>
                    <a href={`https://${profile.socials.instagram}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.82rem', color: '#e1306c', textDecoration: 'none', fontWeight: 600 }}>
                      <FiInstagram style={{ color: '#e1306c', fontSize: '1rem' }} /> {profile.socials.instagram}
                    </a>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column: Profile Completion Gauge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Profile Completion</h3>
                  
                  {/* Radial Ring SVG */}
                  <div style={{ position: 'relative', width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="64" height="64" style={{ transform: 'rotate(-90deg)' }}>
                      <circle cx="32" cy="32" r="24" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                      <circle
                        cx="32" cy="32" r="24" fill="none" stroke="#10b981" strokeWidth="6"
                        strokeDasharray={`${2 * Math.PI * 24 * (profileCompletion / 100)} ${2 * Math.PI * 24}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span style={{ position: 'absolute', fontWeight: 800, fontSize: '0.82rem', color: '#0f172a' }}>{profileCompletion}%</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
                  {[
                    { label: 'Basic Information', done: true },
                    { label: 'Academic Details', done: true },
                    { label: 'Skills', done: true },
                    { label: 'Resume Upload', done: true },
                    { label: 'Add Projects', done: false },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.83rem' }}>
                      <div style={{
                        width: 20, height: 20, borderRadius: '50%',
                        background: item.done ? '#10b981' : '#fff',
                        border: item.done ? 'none' : '2px solid #cbd5e1',
                        color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.7rem', fontWeight: 700
                      }}>
                        {item.done ? '✓' : ''}
                      </div>
                      <span style={{ color: item.done ? '#334155' : '#94a3b8', fontWeight: item.done ? 600 : 500 }}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: 12, borderRadius: 10, fontSize: '0.78rem', color: '#166534', lineHeight: 1.4, display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ fontSize: '1rem' }}>💡</span>
                  <span>Complete your profile to get better opportunity recommendations.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Full-Width Card: Recent Activity */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiClock style={{ color: '#2563eb' }} /> Recent Activity
              </h3>
              <button style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                View All <FiArrowRight />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, borderTop: '1px solid #f1f5f9', paddingTop: 16 }}>
              {[
                { title: 'Updated your skills', time: '2 days ago', color: '#3b82f6' },
                { title: 'Added a new project', time: '5 days ago', color: '#10b981' },
                { title: 'Completed skill assessment', time: '1 week ago', color: '#8b5cf6' },
              ].map((act, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: act.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>{act.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 2 }}>{act.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Sub-Tab: Academic Details ── */}
      {activeSubTab === 'Academic Details' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 18 }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Current CGPA</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#10b981', marginTop: 4 }}>8.92 <span style={{ fontSize: '0.85rem', color: '#64748b' }}>/ 10.0</span></div>
              <div style={{ fontSize: '0.72rem', color: '#16a34a', marginTop: 4 }}>Top 5% in Department</div>
            </div>
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 18 }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Credits Completed</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2563eb', marginTop: 4 }}>74 <span style={{ fontSize: '0.85rem', color: '#64748b' }}>/ 140</span></div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>52.8% Completed</div>
            </div>
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 18 }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Attendance</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a', marginTop: 4 }}>91.4%</div>
              <div style={{ fontSize: '0.72rem', color: '#10b981', marginTop: 4 }}>Eligible for all exams</div>
            </div>
            <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 18 }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Backlogs</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#10b981', marginTop: 4 }}>0</div>
              <div style={{ fontSize: '0.72rem', color: '#16a34a', marginTop: 4 }}>Clean record</div>
            </div>
          </div>

          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22 }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Semester Breakdown</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
              {[
                { sem: 'Semester 1', sgpa: '8.80', credits: 22, status: 'Passed' },
                { sem: 'Semester 2', sgpa: '9.10', credits: 24, status: 'Passed' },
                { sem: 'Semester 3', sgpa: '8.86', credits: 28, status: 'Passed' },
                { sem: 'Semester 4', sgpa: 'Ongoing', credits: 24, status: 'In Progress' },
              ].map(s => (
                <div key={s.sem} style={{ background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0', padding: 16 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#0f172a' }}>{s.sem}</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: s.status === 'In Progress' ? '#2563eb' : '#059669', margin: '6px 0' }}>{s.sgpa}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Credits: {s.credits} • <strong style={{ color: s.status === 'Passed' ? '#16a34a' : '#2563eb' }}>{s.status}</strong></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Sub-Tab: Skills ── */}
      {activeSubTab === 'Skills' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
            {[
              { category: 'Frontend Development', skills: [{ name: 'React.js', level: 90 }, { name: 'JavaScript (ES6+)', level: 88 }, { name: 'HTML5 & CSS3', level: 95 }, { name: 'Tailwind CSS', level: 92 }, { name: 'TypeScript', level: 70 }] },
              { category: 'Backend & Databases', skills: [{ name: 'Node.js & Express', level: 82 }, { name: 'RESTful APIs', level: 85 }, { name: 'PostgreSQL', level: 75 }, { name: 'MongoDB', level: 80 }, { name: 'Redis', level: 60 }] },
              { category: 'Tools & DevOps', skills: [{ name: 'Git & GitHub', level: 90 }, { name: 'Docker basics', level: 65 }, { name: 'Postman', level: 88 }, { name: 'VS Code & Linux', level: 85 }] },
              { category: 'Core CS & Soft Skills', skills: [{ name: 'Data Structures & Algorithms', level: 80 }, { name: 'Object Oriented Programming', level: 85 }, { name: 'Problem Solving', level: 92 }, { name: 'Team Collaboration', level: 90 }] },
            ].map(group => (
              <div key={group.category} style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22 }}>
                <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 800, color: '#0f172a' }}>{group.category}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {group.skills.map(s => (
                    <div key={s.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: 4 }}>
                        <span style={{ fontWeight: 700, color: '#334155' }}>{s.name}</span>
                        <span style={{ fontWeight: 700, color: '#2563eb' }}>{s.level}%</span>
                      </div>
                      <div style={{ height: 6, background: '#f1f5f9', borderRadius: 10, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${s.level}%`, background: 'linear-gradient(90deg, #3b82f6, #2563eb)', borderRadius: 10 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Sub-Tab: Projects ── */}
      {activeSubTab === 'Projects' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Featured Projects ({3})</h3>
            <button style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
              <FiPlus /> Add Project
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {[
              {
                title: 'BridgeMaker Platform',
                desc: 'Full-featured career roadmap & student-industry bridge ecosystem built with React, Vite and REST APIs.',
                tech: ['React', 'JavaScript', 'CSS3', 'Node.js'],
                link: 'https://github.com/ekanshmittal/bridgemaker',
                stars: '⭐ 24 stars'
              },
              {
                title: 'AI Resume & ATS Scanner',
                desc: 'Real-time resume scoring tool matching job descriptions with keyword density metrics and ATS optimization.',
                tech: ['Python', 'FastAPI', 'React', 'NLP'],
                link: 'https://github.com/ekanshmittal/ats-scanner',
                stars: '⭐ 42 stars'
              },
              {
                title: 'Cloud Inventory Manager',
                desc: 'Real-time multi-tenant stock and order management with live socket updates and analytical charts.',
                tech: ['PostgreSQL', 'Express', 'React', 'Docker'],
                link: 'https://github.com/ekanshmittal/cloud-inventory',
                stars: '⭐ 18 stars'
              },
            ].map((p, idx) => (
              <div key={idx} style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>{p.title}</h4>
                  <p style={{ margin: '0 0 16px 0', fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5 }}>{p.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                    {p.tech.map(t => (
                      <span key={t} style={{ background: '#eff6ff', color: '#2563eb', padding: '3px 10px', borderRadius: 6, fontSize: '0.72rem', fontWeight: 700 }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid #f1f5f9', fontSize: '0.78rem' }}>
                  <span style={{ color: '#64748b' }}>{p.stars}</span>
                  <a href={p.link} target="_blank" rel="noreferrer" style={{ color: '#2563eb', fontWeight: 700, textDecoration: 'none' }}>View Code →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Sub-Tab: Certifications ── */}
      {activeSubTab === 'Certifications' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { title: 'Meta Front-End Developer Professional Certificate', issuer: 'Meta (via Coursera)', date: 'Nov 2024', id: 'META-FE-89234', badge: '🏅 Verified' },
            { title: 'AWS Certified Cloud Practitioner (CLF-C02)', issuer: 'Amazon Web Services', date: 'Jan 2025', id: 'AWS-CLF-09128', badge: '🏅 Verified' },
            { title: 'Google Data Analytics Specialization', issuer: 'Google (via Coursera)', date: 'Aug 2024', id: 'GGL-DA-77192', badge: '🏅 Verified' },
          ].map((c, i) => (
            <div key={i} style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                  <FiAward />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 800, color: '#0f172a' }}>{c.title}</h4>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 2 }}>{c.issuer} • Issued {c.date} • ID: {c.id}</div>
                </div>
              </div>
              <span style={{ background: '#dcfce7', color: '#16a34a', padding: '6px 14px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 800 }}>
                {c.badge}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* ── Sub-Tab: Experience ── */}
      {activeSubTab === 'Experience' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { role: 'Frontend Web Developer Intern', company: 'TechForward Labs', duration: 'June 2024 – August 2024 (3 mos)', loc: 'Mohali, India (Hybrid)', points: ['Developed reusable UI components in React and Tailwind CSS.', 'Improved website load time by 32% via asset optimization.', 'Worked in an Agile team of 6 engineers with bi-weekly sprints.'] },
            { role: 'Open Source Contributor', company: 'GitHub Community', duration: 'Jan 2024 – Present', loc: 'Remote', points: ['Contributed bug fixes and documentation to prominent React open source repos.', 'Maintained 15+ automated GitHub actions workflows.'] },
          ].map((exp, i) => (
            <div key={i} style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>{exp.role}</h4>
                  <div style={{ fontSize: '0.85rem', color: '#2563eb', fontWeight: 700, marginTop: 2 }}>{exp.company} • <span style={{ color: '#64748b', fontWeight: 500 }}>{exp.loc}</span></div>
                </div>
                <span style={{ background: '#f1f5f9', color: '#475569', padding: '4px 12px', borderRadius: 8, fontSize: '0.75rem', fontWeight: 600 }}>{exp.duration}</span>
              </div>
              <ul style={{ margin: '10px 0 0 18px', padding: 0, color: '#475569', fontSize: '0.85rem', lineHeight: 1.6 }}>
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* ── Sub-Tab: Resume ── */}
      {activeSubTab === 'Resume' && (
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Ekansh_Mittal_Resume_2025.pdf</h3>
              <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.8rem' }}>Uploaded 3 days ago • ATS Score: <strong style={{ color: '#10b981' }}>88/100</strong></p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>Download PDF</button>
              <button style={{ background: '#f1f5f9', color: '#0f172a', border: '1px solid #cbd5e1', padding: '10px 18px', borderRadius: 8, fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>Upload New Version</button>
            </div>
          </div>
          <div style={{ background: '#f8fafc', border: '2px dashed #cbd5e1', borderRadius: 12, padding: 32, textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>📄</div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>Resume is live and verified for all campus recruiters.</div>
            <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: 4 }}>You can customize and generate new ATS-friendly templates anytime using the Resume Builder tool.</div>
          </div>
        </div>
      )}

      {/* ── Sub-Tab: Settings ── */}
      {activeSubTab === 'Settings' && (
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Profile & Account Settings</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { title: 'Public Profile Visibility', desc: 'Allow verified corporate recruiters to view your skill assessments and roadmap.', checked: true },
              { title: 'Job & Internship Alerts', desc: 'Receive instant email and portal notifications when matching jobs open.', checked: true },
              { title: 'Campus Placement Sync', desc: 'Automatically synchronize verified academic grades with your university TPO cell.', checked: true },
            ].map((st, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 10, background: '#f8fafc' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>{st.title}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>{st.desc}</div>
                </div>
                <input type="checkbox" defaultChecked={st.checked} style={{ width: 18, height: 18, cursor: 'pointer', accentColor: '#2563eb' }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
