import React, { useState, useEffect } from 'react';
import { api } from '../../../services/api';
import {
  FiTarget, FiClock, FiCheckCircle, FiArrowRight, FiRotateCw,
  FiBookOpen, FiBriefcase, FiFolder, FiEdit3, FiCheck, FiChevronRight, FiX
} from 'react-icons/fi';

export default function RoadmapTab() {
  const [goal, setGoal] = useState('Become a Software Developer');
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [selectedRoleModal, setSelectedRoleModal] = useState(null);
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [backendRoadmap, setBackendRoadmap] = useState([]);

  useEffect(() => {
    api.generateRoadmap(goal).then(data => {
      if (data && data.roadmap) {
        setBackendRoadmap(data.roadmap);
      }
    });
  }, [goal]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      
      {/* ── Page Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Career Roadmap</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
            Your personalized path to achieve your career goals. Explore, learn, and grow step by step.
          </p>
        </div>
        <button
          onClick={() => setIsEditingGoal(true)}
          style={{
            background: '#ffffff', color: '#2563eb', border: '1.5px solid #2563eb',
            padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem',
            display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'
          }}
        >
          <FiRotateCw /> Update Goal
        </button>
      </div>

      {/* ── Top Header 3 Cards Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 24, alignItems: 'stretch' }}>
        
        {/* Left: My Career Goal Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          borderRadius: 16, border: '1px solid #bfdbfe', padding: 24,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative'
        }}>
          <div style={{ maxWidth: 360 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#2563eb', fontWeight: 700, fontSize: '0.82rem', marginBottom: 6 }}>
              <FiTarget /> My Career Goal
            </div>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.2rem', fontWeight: 800, color: '#1e3a8a' }}>
              {goal}
            </h3>
            <p style={{ margin: '0 0 14px 0', fontSize: '0.8rem', color: '#3b82f6', lineHeight: 1.4 }}>
              I want to work in a product based company and build real-world applications that make an impact.
            </p>
            <button
              onClick={() => setIsEditingGoal(true)}
              style={{
                background: '#ffffff', color: '#2563eb', border: 'none',
                padding: '6px 14px', borderRadius: 8, fontWeight: 700, fontSize: '0.78rem',
                display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer'
              }}
            >
              <FiEdit3 /> Edit Goal
            </button>
          </div>
          <div style={{ fontSize: '4.5rem' }}>👨‍💻</div>
        </div>

        {/* Middle: Career Readiness Radial Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a', marginBottom: 12 }}>Career Readiness</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ position: 'relative', width: 68, height: 68, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="68" height="68" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="34" cy="34" r="26" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                <circle
                  cx="34" cy="34" r="26" fill="none" stroke="#10b981" strokeWidth="6"
                  strokeDasharray={`${2 * Math.PI * 26 * 0.72} ${2 * Math.PI * 26}`}
                  strokeLinecap="round"
                />
              </svg>
              <span style={{ position: 'absolute', fontWeight: 800, fontSize: '0.95rem', color: '#0f172a' }}>72%</span>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#16a34a', marginBottom: 2 }}>Good Progress!</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', lineHeight: 1.3 }}>
                Keep learning and completing milestones to reach your goal.
              </div>
            </div>
          </div>
        </div>

        {/* Right: Estimated Timeline Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
              🗓️
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>Estimated Timeline</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>6 - 8 Months</div>
            </div>
          </div>
          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
            Based on your current skills and learning pace.
          </div>
        </div>

      </div>

      {/* ── Horizontal Pipeline 5 Steps ── */}
      <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, position: 'relative' }}>
          {[
            { num: 1, title: '1. Build Foundation', desc: 'Learn core concepts', status: 'Completed', color: '#10b981', bg: '#dcfce7', icon: '✓', details: 'Mastered C++, OOP principles, arrays, and basic problem solving.' },
            { num: 2, title: '2. Gain Practical Skills', desc: 'Work on projects', status: 'In Progress', color: '#2563eb', bg: '#eff6ff', icon: '</>', details: 'Currently building full-stack web applications with React, Node.js and SQL.' },
            { num: 3, title: '3. Build Portfolio', desc: 'Showcase your work', status: 'Upcoming', color: '#64748b', bg: '#f1f5f9', icon: '💼', details: 'Publish 3 production-ready GitHub repos with live Vercel deployments.' },
            { num: 4, title: '4. Get Opportunities', desc: 'Apply for internships/jobs', status: 'Upcoming', color: '#64748b', bg: '#f1f5f9', icon: '📄', details: 'Apply to verified recruiters and submit ATS-optimized resumes.' },
            { num: 5, title: '5. Achieve Career Goal', desc: 'Start your career', status: 'Upcoming', color: '#64748b', bg: '#f1f5f9', icon: '🏆', details: 'Crack product company placement interviews with 10+ LPA package.' },
          ].map(step => (
            <div
              key={step.num}
              onClick={() => setSelectedMilestone(step)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', cursor: 'pointer', padding: 8, borderRadius: 10, transition: 'background 0.2s' }}
            >
              <div style={{ width: 44, height: 44, borderRadius: '50%', background: step.bg, color: step.color, fontWeight: 800, fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10, border: `2px solid ${step.color}` }}>
                {step.icon}
              </div>
              <div style={{ fontWeight: 800, fontSize: '0.82rem', color: '#0f172a', marginBottom: 2 }}>{step.title}</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: 8 }}>{step.desc}</div>
              <span style={{
                padding: '3px 12px', borderRadius: 12, fontSize: '0.7rem', fontWeight: 700,
                background: step.status === 'Completed' ? '#dcfce7' : step.status === 'In Progress' ? '#eff6ff' : '#f1f5f9',
                color: step.status === 'Completed' ? '#15803d' : step.status === 'In Progress' ? '#2563eb' : '#64748b'
              }}>
                {step.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Two-Column Middle Section ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24, alignItems: 'start' }}>
        
        {/* Left: Learning Path Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiBookOpen style={{ color: '#2563eb' }} /> Learning Path
            </h3>
            <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { num: 1, title: 'Programming Fundamentals', desc: 'Learn C/C++ or Python, data structures, and problem solving', status: 'Completed', color: '#10b981', bg: '#dcfce7' },
              { num: 2, title: 'Web Development', desc: 'Learn HTML, CSS, JavaScript and modern frameworks', status: 'In Progress', color: '#2563eb', bg: '#eff6ff' },
              { num: 3, title: 'Backend Development', desc: 'Learn Node.js, Express, databases', status: 'Upcoming', color: '#64748b', bg: '#f1f5f9' },
              { num: 4, title: 'Build Real Projects', desc: 'Work on 3-5 real world projects', status: 'Upcoming', color: '#64748b', bg: '#f1f5f9' },
              { num: 5, title: 'Prepare for Placements', desc: 'Aptitude, interview prep, resume', status: 'Upcoming', color: '#64748b', bg: '#f1f5f9' },
            ].map(item => (
              <div key={item.num} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 12, background: '#f8fafc', border: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: item.bg, color: item.color, fontWeight: 800, fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {item.num}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>{item.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.desc}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: 10, fontSize: '0.72rem', fontWeight: 700,
                    background: item.status === 'Completed' ? '#dcfce7' : item.status === 'In Progress' ? '#eff6ff' : '#f1f5f9',
                    color: item.status === 'Completed' ? '#15803d' : item.status === 'In Progress' ? '#2563eb' : '#64748b'
                  }}>
                    {item.status}
                  </span>
                  <FiChevronRight style={{ color: '#94a3b8' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Skills & Roles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          {/* Recommended Skills to Learn Card */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>📊 Recommended Skills to Learn</h3>
              <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['🐍 Python', '🟨 JavaScript', '⚛️ React', '🟢 Node.js', '🍃 MongoDB', '🛢️ SQL', '🐙 Git & GitHub', '⚙️ System Design', '⭐ Problem Solving'].map(skill => (
                <span key={skill} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '6px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Recommended Roles Card */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>💼 Recommended Roles</h3>
              <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { title: 'Frontend Developer', salary: '₹6 - 12 LPA', icon: '🏛️', skills: 'React, TypeScript, CSS3, Redux', demand: 'Very High (1,200+ openings)' },
                { title: 'Backend Developer', salary: '₹8 - 15 LPA', icon: '🛢️', skills: 'Node.js, Express, PostgreSQL, Redis', demand: 'High (850+ openings)' },
                { title: 'Full Stack Developer', salary: '₹10 - 18 LPA', icon: '💻', skills: 'MERN Stack, Docker, Cloud, Next.js', demand: 'Extremely High (2,400+ openings)' },
              ].map(role => (
                <div key={role.title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: '#eff6ff', border: '1px solid #dbeafe' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.2rem' }}>{role.icon}</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0f172a' }}>{role.title}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Avg. Salary: <strong style={{ color: '#0f172a' }}>{role.salary}</strong></div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedRoleModal(role)}
                    style={{ background: 'none', border: 'none', fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}
                  >
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* ── Bottom Row: Suggested Courses & Career Resources ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, alignItems: 'start' }}>
        
        {/* Suggested Courses */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>🎓 Suggested Courses</h3>
            <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {[
              { id: 1, title: 'Complete Web Development Bootcamp', platform: 'Udemy', rating: '4.6', duration: '12 hours' },
              { id: 2, title: 'Data Structures & Algorithms', platform: 'Apna College', rating: '4.8', duration: '20 hours' },
              { id: 3, title: 'System Design Basics', platform: 'Scaler', rating: '4.5', duration: '8 hours' },
            ].map(course => (
              <div key={course.id} style={{ background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0', padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0f172a', marginBottom: 4, lineHeight: 1.3 }}>{course.title}</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: 10 }}>{course.platform}</div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#64748b', marginBottom: 10 }}>
                    <span>⭐ {course.rating}</span>
                    <span>⏱️ {course.duration}</span>
                  </div>
                  <button
                    onClick={() => setEnrolledCourses(prev => [...prev, course.id])}
                    style={{
                      width: '100%', padding: '6px',
                      background: enrolledCourses.includes(course.id) ? '#dcfce7' : '#eff6ff',
                      color: enrolledCourses.includes(course.id) ? '#15803d' : '#2563eb',
                      border: 'none', borderRadius: 6, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer'
                    }}
                  >
                    {enrolledCourses.includes(course.id) ? '✓ Enrolled' : 'Enroll Now'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Resources */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>📁 Career Resources</h3>
            <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '📄', title: 'Resume Building Guide' },
              { icon: '💬', title: 'Interview Preparation' },
              { icon: '🗺️', title: 'Placement Roadmap' },
              { icon: '💡', title: 'Industry Insights' },
            ].map(res => (
              <div key={res.title} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, background: '#f8fafc', border: '1px solid #f1f5f9', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
                  <span>{res.icon}</span> {res.title}
                </div>
                <FiChevronRight style={{ color: '#94a3b8' }} />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── ROLE DETAILS MODAL ── */}
      {selectedRoleModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 520, borderRadius: 20, padding: 26, position: 'relative' }}>
            <button onClick={() => setSelectedRoleModal(null)} style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiX />
            </button>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{selectedRoleModal.title} Career Guide</h3>
            <div style={{ fontSize: '0.85rem', color: '#2563eb', fontWeight: 700, marginBottom: 16 }}>Expected CTC: {selectedRoleModal.salary} • {selectedRoleModal.demand}</div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.83rem', color: '#334155' }}>
              <div><strong>Key Technical Stack:</strong> {selectedRoleModal.skills}</div>
              <div><strong>Hiring Companies:</strong> Google, Microsoft, Amazon, Swiggy, Razorpay, Flipkart</div>
              <div><strong>Recommended Steps:</strong> Complete Advanced DSA, build 2 production full-stack apps, obtain relevant certifications.</div>
            </div>

            <button onClick={() => setSelectedRoleModal(null)} style={{ width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: '10px', borderRadius: 8, fontWeight: 700, marginTop: 20, cursor: 'pointer' }}>
              Set as Target Goal
            </button>
          </div>
        </div>
      )}

      {/* ── MILESTONE DETAIL MODAL ── */}
      {selectedMilestone && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 520, borderRadius: 20, padding: 26, position: 'relative' }}>
            <button onClick={() => setSelectedMilestone(null)} style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiX />
            </button>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{selectedMilestone.title}</h3>
            <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: 16 }}>Status: <strong style={{ color: selectedMilestone.color }}>{selectedMilestone.status}</strong></div>
            <p style={{ margin: '0 0 16px 0', fontSize: '0.85rem', color: '#334155', lineHeight: 1.5 }}>{selectedMilestone.details}</p>
            <button onClick={() => setSelectedMilestone(null)} style={{ width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: '10px', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
              Close Milestone
            </button>
          </div>
        </div>
      )}

      {/* ── EDIT GOAL MODAL ── */}
      {isEditingGoal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 480, borderRadius: 20, padding: 26, position: 'relative' }}>
            <button onClick={() => setIsEditingGoal(false)} style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiX />
            </button>
            <h3 style={{ margin: '0 0 14px 0', fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>Update Target Career Goal</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {['Become a Software Developer', 'Become a Full Stack Engineer', 'Become a Data Scientist / AI Engineer', 'Become a Cloud DevOps Architect'].map(g => (
                <button
                  key={g}
                  onClick={() => {
                    setGoal(g);
                    setIsEditingGoal(false);
                  }}
                  style={{
                    padding: '12px 16px', borderRadius: 10, textAlign: 'left', fontWeight: 700, fontSize: '0.85rem',
                    background: goal === g ? '#eff6ff' : '#f8fafc',
                    color: goal === g ? '#2563eb' : '#334155',
                    border: goal === g ? '2px solid #2563eb' : '1px solid #e2e8f0',
                    cursor: 'pointer'
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
