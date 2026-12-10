import React, { useState, useEffect } from 'react';
import { api } from '../../../services/api';
import {
  FiBarChart2, FiCheckCircle, FiClock, FiXCircle,
  FiArrowRight, FiInfo, FiChevronRight, FiFilter
} from 'react-icons/fi';

const SKILLS_MATRIX = [
  { icon: '🟨', name: 'JavaScript', category: 'Programming', level: 'Intermediate', required: 'Advanced', gap: 'Medium', action: 'View Resources', levelPct: 60, reqPct: 85 },
  { icon: '⚛️', name: 'React', category: 'Frontend', level: 'Beginner', required: 'Advanced', gap: 'High', action: 'View Resources', levelPct: 40, reqPct: 85 },
  { icon: '🟢', name: 'Node.js', category: 'Backend', level: 'Intermediate', required: 'Advanced', gap: 'Medium', action: 'View Resources', levelPct: 60, reqPct: 85 },
  { icon: '🛢️', name: 'Database (SQL)', category: 'Database', level: 'Intermediate', required: 'Advanced', gap: 'Medium', action: 'View Resources', levelPct: 65, reqPct: 85 },
  { icon: '🟣', name: 'Data Structures & Algorithms', category: 'Core CS', level: 'Beginner', required: 'Advanced', gap: 'High', action: 'View Resources', levelPct: 35, reqPct: 85 },
  { icon: '⚙️', name: 'System Design', category: 'Architecture', level: 'Not Familiar', required: 'Intermediate', gap: 'High', action: 'View Resources', levelPct: 15, reqPct: 65 },
  { icon: '💬', name: 'Communication', category: 'Soft Skill', level: 'Advanced', required: 'Advanced', gap: 'None', action: 'Keep Going', levelPct: 85, reqPct: 85 },
];

export default function GapAnalysisTab() {
  const [selectedRole, setSelectedRole] = useState('Software Developer');
  const [matrixTab, setMatrixTab] = useState('All Skills');
  const [selectedSkillResource, setSelectedSkillResource] = useState(null);
  const [showFullLearningModal, setShowFullLearningModal] = useState(false);
  const [gapData, setGapData] = useState({ matchScore: 50, matchedSkills: [], missingSkills: [] });

  useEffect(() => {
    api.analyzeSkillGap(selectedRole).then(data => {
      if (data) setGapData(data);
    });
  }, [selectedRole]);

  const filteredMatrix = SKILLS_MATRIX.filter(item => {
    if (matrixTab === 'Skills to Improve (8)') return item.gap === 'Medium';
    if (matrixTab === 'Missing Skills (4)') return item.gap === 'High';
    if (matrixTab === 'Well Matched (12)') return item.gap === 'None';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      
      {/* ── Page Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Skill Gap Analysis</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
            Compare your current skills with industry requirements and identify what to learn next.
          </p>
        </div>

        {/* Target Role Dropdown */}
        <div style={{ background: '#ffffff', borderRadius: 10, border: '1px solid #cbd5e1', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.78rem', color: '#64748b', fontWeight: 600 }}>Target Role</span>
          <select
            value={selectedRole}
            onChange={e => setSelectedRole(e.target.value)}
            style={{ border: 'none', background: 'none', fontWeight: 800, fontSize: '0.88rem', color: '#0f172a', cursor: 'pointer', outline: 'none' }}
          >
            <option value="Software Developer">Software Developer</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Data Scientist">Data Scientist</option>
            <option value="DevOps Engineer">DevOps Engineer</option>
          </select>
        </div>
      </div>

      {/* ── 4 Top Metrics Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, display: 'flex', gap: 14, alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
            <FiBarChart2 />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>24</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Total Skills Analyzed</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Across technical & soft skills</div>
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, display: 'flex', gap: 14, alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
            <FiCheckCircle />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>12</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Skills You Have</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>50% match with industry</div>
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, display: 'flex', gap: 14, alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fffbe8', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
            <FiClock />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>8</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Skills to Improve</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Need more practice</div>
          </div>
        </div>

        <div style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 20, display: 'flex', gap: 14, alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fef2f2', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
            <FiXCircle />
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>4</div>
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#334155' }}>Skills You Lack</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Not yet acquired</div>
          </div>
        </div>
      </div>

      {/* ── Main Comparison Chart & Match Donut Section ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'stretch' }}>
        
        {/* Left: Skill Comparison Bar Chart Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Skill Comparison</h3>
            <div style={{ display: 'flex', gap: 16, fontSize: '0.78rem', fontWeight: 600 }}>
              <span style={{ color: '#2563eb', display: 'flex', alignItems: 'center', gap: 6 }}>● Your Skill Level</span>
              <span style={{ color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: 6 }}>● Industry Requirement</span>
            </div>
          </div>

          {/* Bar Chart Visual Representation */}
          <div style={{ display: 'flex', height: 200, alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: 8, paddingLeft: 60, position: 'relative' }}>
            
            {/* Y-Axis Labels */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', textAlign: 'right', width: 50 }}>
              <span>Expert</span>
              <span>Advanced</span>
              <span>Intermediate</span>
              <span>Beginner</span>
              <span>Not Familiar</span>
            </div>

            {/* Bars */}
            {[
              { skill: 'JavaScript', your: 65, req: 85 },
              { skill: 'React', your: 40, req: 85 },
              { skill: 'Node.js', your: 60, req: 85 },
              { skill: 'Database (SQL)', your: 65, req: 85 },
              { skill: 'Data Structures', your: 70, req: 90 },
              { skill: 'Problem Solving', your: 60, req: 85 },
              { skill: 'System Design', your: 20, req: 70 },
              { skill: 'Communication', your: 65, req: 85 },
            ].map(b => (
              <div key={b.skill} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 160 }}>
                  {/* Your bar */}
                  <div style={{ width: 14, height: `${b.your}%`, background: '#2563eb', borderRadius: '4px 4px 0 0' }} />
                  {/* Required bar */}
                  <div style={{ width: 14, height: `${b.req}%`, background: '#e2e8f0', borderRadius: '4px 4px 0 0' }} />
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 600, color: '#64748b', textAlign: 'center', height: 28, lineHeight: 1.2 }}>{b.skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Overall Skill Match Donut Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Overall Skill Match</h3>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
              <div style={{ position: 'relative', width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="90" height="90" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#ef4444" strokeWidth="9" />
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#f59e0b" strokeWidth="9" strokeDasharray="213" strokeDashoffset="50" />
                  <circle cx="45" cy="45" r="34" fill="none" stroke="#10b981" strokeWidth="9" strokeDasharray="213" strokeDashoffset="106" />
                </svg>
                <div style={{ position: 'absolute', textAlign: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#0f172a' }}>50%</div>
                  <div style={{ fontSize: '0.65rem', color: '#64748b' }}>Match</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.78rem', fontWeight: 600 }}>
                <span style={{ color: '#10b981' }}>● 12 Skills (Have)</span>
                <span style={{ color: '#f59e0b' }}>● 8 Skills (To Improve)</span>
                <span style={{ color: '#ef4444' }}>● 4 Skills (Missing)</span>
              </div>
            </div>
          </div>

          <div style={{ background: '#fffbe8', border: '1px solid #fef08a', padding: 12, borderRadius: 10, fontSize: '0.78rem', color: '#854d0e', lineHeight: 1.4, display: 'flex', gap: 8 }}>
            <span style={{ fontSize: '1rem' }}>💡</span>
            <span>You are on the right track! Focus on improving your key skills to become industry ready.</span>
          </div>
        </div>

      </div>

      {/* ── Bottom Section: Matrix Table + Recommended Path ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        
        {/* Left: Filterable Skill Matrix Table */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              {['All Skills', 'Skills to Improve (8)', 'Missing Skills (4)', 'Well Matched (12)'].map(t => (
                <button
                  key={t}
                  onClick={() => setMatrixTab(t)}
                  style={{
                    padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 700, border: 'none', cursor: 'pointer',
                    background: matrixTab === t ? '#eff6ff' : '#f8fafc',
                    color: matrixTab === t ? '#2563eb' : '#64748b'
                  }}
                >
                  {t}
                </button>
              ))}
            </div>

            <select style={{ padding: '6px 12px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.78rem', color: '#475569', fontWeight: 600, background: '#fff' }}>
              <option>All Categories</option>
              <option>Programming</option>
              <option>Frontend</option>
              <option>Backend</option>
            </select>
          </div>

          {/* Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b', fontSize: '0.75rem' }}>
                <th style={{ padding: '10px 0' }}>Skill</th>
                <th style={{ padding: '10px 0' }}>Your Level</th>
                <th style={{ padding: '10px 0' }}>Required Level</th>
                <th style={{ padding: '10px 0' }}>Gap</th>
                <th style={{ padding: '10px 0', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMatrix.map(row => (
                <tr key={row.name} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '14px 0' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontSize: '1.2rem' }}>{row.icon}</span>
                      <div>
                        <div style={{ fontWeight: 800, color: '#0f172a' }}>{row.name}</div>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{row.category}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 0' }}>
                    <div style={{ fontWeight: 600, color: '#334155', marginBottom: 4 }}>{row.level}</div>
                    <div style={{ height: 4, width: 80, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${row.levelPct}%`, background: '#2563eb' }} />
                    </div>
                  </td>
                  <td style={{ padding: '14px 0' }}>
                    <div style={{ fontWeight: 600, color: '#64748b', marginBottom: 4 }}>{row.required}</div>
                    <div style={{ height: 4, width: 80, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${row.reqPct}%`, background: '#94a3b8' }} />
                    </div>
                  </td>
                  <td style={{ padding: '14px 0' }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: 12, fontSize: '0.72rem', fontWeight: 700,
                      background: row.gap === 'High' ? '#fef2f2' : row.gap === 'Medium' ? '#fffbe8' : '#ecfdf5',
                      color: row.gap === 'High' ? '#ef4444' : row.gap === 'Medium' ? '#d97706' : '#10b981'
                    }}>
                      {row.gap}
                    </span>
                  </td>
                  <td style={{ padding: '14px 0', textAlign: 'right' }}>
                    <button
                      onClick={() => setSelectedSkillResource(row)}
                      style={{
                        background: row.action === 'Keep Going' ? '#ecfdf5' : '#eff6ff',
                        color: row.action === 'Keep Going' ? '#10b981' : '#2563eb',
                        border: 'none', padding: '6px 14px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer'
                      }}
                    >
                      {row.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right: Recommended Learning Path Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>Recommended Learning Path</h3>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Based on your skill gaps</div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { num: 1, title: 'Master React.js', sub: 'Frontend Development' },
              { num: 2, title: 'Improve DSA Skills', sub: 'Data Structures & Algorithms' },
              { num: 3, title: 'Learn System Design', sub: 'Scalability & Architecture' },
              { num: 4, title: 'Advance in Node.js', sub: 'Backend Development' },
              { num: 5, title: 'Work on Real Projects', sub: 'Apply your skills in live projects' },
            ].map(step => (
              <div key={step.num} onClick={() => setShowFullLearningModal(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderRadius: 10, background: '#f8fafc', border: '1px solid #f1f5f9', cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#fee2e2', color: '#ef4444', fontWeight: 800, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {step.num}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.85rem', color: '#0f172a' }}>{step.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{step.sub}</div>
                  </div>
                </div>
                <FiChevronRight style={{ color: '#94a3b8' }} />
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowFullLearningModal(true)}
            style={{ background: '#2563eb', color: '#ffffff', border: 'none', padding: '12px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', marginTop: 8 }}
          >
            View Full Learning Path <FiArrowRight />
          </button>
        </div>

      </div>

      {/* ── RESOURCE DETAIL MODAL ── */}
      {selectedSkillResource && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 540, borderRadius: 20, padding: 28, boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', position: 'relative' }}>
            <button
              onClick={() => setSelectedSkillResource(null)}
              style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}
            >
              ✕
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: '2rem' }}>{selectedSkillResource.icon}</span>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{selectedSkillResource.name} Learning Resources</h3>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Current: {selectedSkillResource.level} ➔ Target: {selectedSkillResource.required}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {[
                { type: '📹 Video Course', title: `${selectedSkillResource.name} Zero to Hero Bootcamp`, time: '14 hrs', platform: 'Udemy / Coursera' },
                { type: '📖 Official Docs', title: `${selectedSkillResource.name} Core Architecture & Guides`, time: 'Self-paced', platform: 'Official Docs' },
                { type: '💻 Practice Problems', title: `Top 50 ${selectedSkillResource.name} Interview Questions`, time: '25 tasks', platform: 'BridgeMaker Arena' },
              ].map((res, i) => (
                <div key={i} style={{ padding: 12, borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#2563eb' }}>{res.type}</span>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a', marginTop: 2 }}>{res.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{res.platform} • {res.time}</div>
                  </div>
                  <button style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Start</button>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedSkillResource(null)}
              style={{ width: '100%', background: '#f1f5f9', color: '#0f172a', border: 'none', padding: '10px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ── FULL LEARNING PATH MODAL ── */}
      {showFullLearningModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 620, maxHeight: '85vh', overflowY: 'auto', borderRadius: 20, padding: 28, position: 'relative' }}>
            <button
              onClick={() => setShowFullLearningModal(false)}
              style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}
            >
              ✕
            </button>
            <h3 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>Complete Industry-Aligned Learning Roadmap</h3>
            <p style={{ margin: '0 0 20px 0', color: '#64748b', fontSize: '0.85rem' }}>Step-by-step master plan curated for target role: <strong>{selectedRole}</strong></p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { step: 'Phase 1', title: 'Foundational Programming & DSA', duration: 'Weeks 1-4', topics: 'Arrays, Trees, Graphs, Complexity Analysis, Dynamic Programming' },
                { step: 'Phase 2', title: 'Modern Frontend & Component Architecture', duration: 'Weeks 5-8', topics: 'React 19, State Management, Custom Hooks, Performance Tuning' },
                { step: 'Phase 3', title: 'Scalable Backend & System Design', duration: 'Weeks 9-12', topics: 'REST/GraphQL, Caching with Redis, Database Indexing, Microservices' },
                { step: 'Phase 4', title: 'Production Capstone & Deployments', duration: 'Weeks 13-16', topics: 'Docker, CI/CD Pipelines, AWS/Vercel hosting, Unit & E2E Testing' },
              ].map(phase => (
                <div key={phase.step} style={{ padding: 14, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#2563eb', background: '#eff6ff', padding: '2px 8px', borderRadius: 4 }}>{phase.step}</span>
                    <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>{phase.duration}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '0.92rem', color: '#0f172a' }}>{phase.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: 4 }}>Key Topics: {phase.topics}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowFullLearningModal(false)}
              style={{ width: '100%', background: '#2563eb', color: '#fff', border: 'none', padding: '12px', borderRadius: 10, fontWeight: 700, marginTop: 20, cursor: 'pointer' }}
            >
              Enroll into Guided Track
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
