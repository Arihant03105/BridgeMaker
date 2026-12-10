import React, { useState, useEffect } from 'react';
import { api } from '../../../services/api';
import {
  FiCheckCircle, FiClock, FiArrowRight, FiRotateCw,
  FiBookOpen, FiAward, FiBarChart2, FiStar, FiAlertCircle, FiX, FiCheck
} from 'react-icons/fi';

const SAMPLE_QUESTIONS = [
  { q: 'What is the time complexity of searching in a balanced Binary Search Tree (BST)?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correct: 1 },
  { q: 'Which HTTP method is idempotent and primarily used to update an existing resource completely?', options: ['POST', 'GET', 'PUT', 'DELETE'], correct: 2 },
  { q: 'In React, which hook is used to handle side-effects like fetching data or DOM manipulation?', options: ['useState', 'useContext', 'useEffect', 'useMemo'], correct: 2 }
];

export default function AssessmentTab() {
  const [activeSubTab, setActiveSubTab] = useState('Available Assessments');
  const [activeQuizTest, setActiveQuizTest] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);
  const [readinessScore, setReadinessScore] = useState(76);

  useEffect(() => {
    api.getCareerReadiness().then(score => {
      if (score) setReadinessScore(score);
    });
  }, []);

  const [assessments, setAssessments] = useState([
    { id: 1, title: 'Programming Fundamentals', desc: 'Test your knowledge in C, C++, Java, Python and problem solving.', questions: 30, duration: '45 mins', icon: '</>', bg: '#f3e8ff', color: '#7c3aed' },
    { id: 2, title: 'Database & SQL', desc: 'Assess your understanding of DBMS, SQL and data modeling.', questions: 25, duration: '30 mins', icon: '🛢️', bg: '#e0f2fe', color: '#0284c7' },
    { id: 3, title: 'Web Development', desc: 'Evaluate your skills in HTML, CSS, JavaScript and modern frameworks.', questions: 30, duration: '45 mins', icon: '💻', bg: '#eff6ff', color: '#2563eb' },
    { id: 4, title: 'Data Structures & Algorithms', desc: 'Check your problem solving and DSA skills.', questions: 35, duration: '60 mins', icon: '📊', bg: '#fdf4ff', color: '#c026d3' },
    { id: 5, title: 'Aptitude & Logical Reasoning', desc: 'Assess your quantitative, logical and analytical skills.', questions: 40, duration: '45 mins', icon: '🧠', bg: '#fff7ed', color: '#ea580c' },
    { id: 6, title: 'Communication Skills', desc: 'Evaluate your verbal, written and interpersonal skills.', questions: 20, duration: '30 mins', icon: '💬', bg: '#ecfdf5', color: '#059669' },
  ]);

  const handleStartTest = (test) => {
    setActiveQuizTest(test);
    setCurrentQIndex(0);
    setUserAnswers({});
    setQuizResult(null);
  };

  const handleSubmitQuiz = async () => {
    let scoreCount = 0;
    SAMPLE_QUESTIONS.forEach((q, idx) => {
      if (userAnswers[idx] === q.correct) scoreCount += 1;
    });
    const calculatedScore = Math.round((scoreCount / SAMPLE_QUESTIONS.length) * 100);
    setQuizResult(calculatedScore);

    // Persist test score to backend
    if (activeQuizTest) {
      const resp = await api.submitAssessment(activeQuizTest.id, activeQuizTest.title, calculatedScore);
      if (resp && resp.newReadinessScore) {
        setReadinessScore(resp.newReadinessScore);
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      
      {/* ── Page Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800, color: '#0f172a' }}>Skill Assessment</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>
            Discover your strengths, identify gaps, and get personalized recommendations.
          </p>
        </div>
        <button
          onClick={() => handleStartTest(assessments[0])}
          style={{
            background: '#ffffff', color: '#2563eb', border: '1.5px solid #2563eb',
            padding: '10px 18px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem',
            display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'
          }}
        >
          <FiRotateCw /> Retake Assessment
        </button>
      </div>

      {/* ── Hero Banner + Radial Overall Score Card ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, alignItems: 'stretch' }}>
        
        {/* Hero Banner */}
        <div style={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #e0e7ff 100%)',
          borderRadius: 16, border: '1px solid #bfdbfe', padding: 28,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', overflow: 'hidden'
        }}>
          <div style={{ maxWidth: 440, zIndex: 2 }}>
            <h2 style={{ margin: '0 0 8px 0', fontSize: '1.4rem', fontWeight: 800, color: '#1e3a8a' }}>
              Know Your Skills, Plan Your Future
            </h2>
            <p style={{ margin: '0 0 20px 0', color: '#3b82f6', fontSize: '0.88rem', lineHeight: 1.5, fontWeight: 500 }}>
              Take assessments to evaluate your skills and get tailored learning recommendations to boost your career opportunities.
            </p>
            <button
              onClick={() => handleStartTest(assessments[0])}
              style={{
                background: '#2563eb', color: '#ffffff', border: 'none',
                padding: '12px 24px', borderRadius: 10, fontWeight: 700, fontSize: '0.9rem',
                display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
              }}
            >
              Start New Assessment <FiArrowRight />
            </button>
          </div>

          {/* Illustration Graphic Placeholder */}
          <div style={{ fontSize: '5rem', zIndex: 2 }}>👨‍💻</div>
        </div>

        {/* Overall Skill Score Card */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#0f172a', marginBottom: 14 }}>Overall Skill Score</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ position: 'relative', width: 72, height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="72" height="72" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="36" cy="36" r="28" fill="none" stroke="#e2e8f0" strokeWidth="7" />
                <circle
                  cx="36" cy="36" r="28" fill="none" stroke="#10b981" strokeWidth="7"
                  strokeDasharray={`${2 * Math.PI * 28 * 0.76} ${2 * Math.PI * 28}`}
                  strokeLinecap="round"
                />
              </svg>
              <span style={{ position: 'absolute', fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>76%</span>
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: '#16a34a', marginBottom: 4 }}>Good Progress!</div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.4 }}>
                Keep learning to unlock more opportunities.
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ── 5 Stat Cards Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 16 }}>
        {[
          { val: '5', label: 'Assessments Taken', sub: '+2 this month', icon: <FiCheckCircle style={{ color: '#10b981' }} />, bg: '#ecfdf5' },
          { val: '12', label: 'Skills Evaluated', sub: 'Across domains', icon: <FiBarChart2 style={{ color: '#2563eb' }} />, bg: '#eff6ff' },
          { val: '8', label: 'Strengths Identified', sub: 'Keep it up!', icon: <FiStar style={{ color: '#f59e0b' }} />, bg: '#fffbe8' },
          { val: '4', label: 'Areas to Improve', sub: 'Focus more', icon: <FiAlertCircle style={{ color: '#ef4444' }} />, bg: '#fef2f2' },
          { val: '6', label: 'Recommended Courses', sub: 'Based on your results', icon: <FiBookOpen style={{ color: '#8b5cf6' }} />, bg: '#f3e8ff' },
        ].map((item, i) => (
          <div key={i} style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #e2e8f0', padding: 16, display: 'flex', gap: 12, alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>
              {item.icon}
            </div>
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}>{item.val}</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#334155' }}>{item.label}</div>
              <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main Two Column Section ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, alignItems: 'start' }}>
        
        {/* Left Column: Available Assessments */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 22, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          {/* Sub-tabs */}
          <div style={{ display: 'flex', gap: 16, borderBottom: '1px solid #f1f5f9', paddingBottom: 12, marginBottom: 20 }}>
            {['Available Assessments', 'My Results', 'Recommended for You'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                style={{
                  background: 'none', border: 'none', fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer',
                  color: activeSubTab === tab ? '#2563eb' : '#64748b',
                  borderBottom: activeSubTab === tab ? '2px solid #2563eb' : '2px solid transparent',
                  paddingBottom: 6
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Sub-tabs content */}
          {activeSubTab === 'Available Assessments' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {assessments.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: item.bg, color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 800, flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>{item.title}</h4>
                      <p style={{ margin: '2px 0 6px 0', fontSize: '0.78rem', color: '#64748b' }}>{item.desc}</p>
                      <div style={{ display: 'flex', gap: 16, fontSize: '0.72rem', color: '#94a3b8' }}>
                        <span>📑 {item.questions} Questions</span>
                        <span>⏱️ {item.duration}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleStartTest(item)}
                    style={{
                      background: '#2563eb', color: '#ffffff', border: 'none',
                      padding: '8px 16px', borderRadius: 8, fontWeight: 700, fontSize: '0.8rem',
                      cursor: 'pointer', flexShrink: 0
                    }}
                  >
                    Start Assessment
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSubTab === 'My Results' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                <div style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Average Score</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10b981', marginTop: 2 }}>84.5%</div>
                </div>
                <div style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Global Percentile</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#2563eb', marginTop: 2 }}>Top 8%</div>
                </div>
                <div style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Badges Earned</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#8b5cf6', marginTop: 2 }}>5 Badges</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { title: 'Programming Fundamentals', score: '92%', date: 'Sep 02, 2026', percentile: '96th %ile', status: 'Passed', cert: 'Download Cert' },
                  { title: 'Database & SQL', score: '88%', date: 'Aug 24, 2026', percentile: '91st %ile', status: 'Passed', cert: 'Download Cert' },
                  { title: 'Data Structures & Algorithms', score: '78%', date: 'Aug 10, 2026', percentile: '84th %ile', status: 'Passed', cert: 'Download Cert' },
                  { title: 'Communication Skills', score: '85%', date: 'Jul 28, 2026', percentile: '89th %ile', status: 'Passed', cert: 'Download Cert' },
                  { title: 'Web Development', score: '80%', date: 'Jul 15, 2026', percentile: '86th %ile', status: 'Passed', cert: 'Download Cert' },
                ].map((res, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>{res.title}</div>
                      <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>Taken on {res.date} • {res.percentile}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#10b981' }}>{res.score}</span>
                      <button style={{ background: '#eff6ff', color: '#2563eb', border: 'none', padding: '6px 12px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>{res.cert}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSubTab === 'Recommended for You' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { title: 'System Design Interview Mastery', reason: 'Recommended based on low System Design score (52%)', tag: 'High Priority', time: '10 hours', level: 'Intermediate' },
                { title: 'Cloud Architecture with AWS', reason: 'Recommended based on Cloud Computing score (48%)', tag: 'High Priority', time: '14 hours', level: 'Beginner' },
                { title: 'Advanced SQL Query Optimization', reason: 'Recommended to reach expert tier in SQL', tag: 'Medium Priority', time: '6 hours', level: 'Advanced' },
              ].map((rec, i) => (
                <div key={i} style={{ padding: 16, borderRadius: 12, background: '#f8fafc', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ background: rec.tag === 'High Priority' ? '#fee2e2' : '#fef3c7', color: rec.tag === 'High Priority' ? '#dc2626' : '#d97706', fontSize: '0.7rem', fontWeight: 800, padding: '3px 8px', borderRadius: 4 }}>{rec.tag}</span>
                    <h4 style={{ margin: '6px 0 2px 0', fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>{rec.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b' }}>{rec.reason}</p>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: 4 }}>⏱️ {rec.time} • Level: {rec.level}</div>
                  </div>
                  <button style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Enroll Course</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Skill Distribution & Strengths */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          
          {/* Skill Distribution Donut Card */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Skill Distribution</h3>
              <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View Details →</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="40" cy="40" r="30" fill="none" stroke="#ef4444" strokeWidth="8" />
                  <circle cx="40" cy="40" r="30" fill="none" stroke="#eab308" strokeWidth="8" strokeDasharray="188" strokeDashoffset="40" />
                  <circle cx="40" cy="40" r="30" fill="none" stroke="#3b82f6" strokeWidth="8" strokeDasharray="188" strokeDashoffset="80" />
                  <circle cx="40" cy="40" r="30" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray="188" strokeDashoffset="120" />
                </svg>
                <div style={{ position: 'absolute', textAlign: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>12</div>
                  <div style={{ fontSize: '0.6rem', color: '#94a3b8' }}>Skills</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.75rem', fontWeight: 600 }}>
                <span style={{ color: '#10b981' }}>● Strong (5)</span>
                <span style={{ color: '#3b82f6' }}>● Moderate (4)</span>
                <span style={{ color: '#eab308' }}>● Basic (2)</span>
                <span style={{ color: '#ef4444' }}>● Needs Improvement (1)</span>
              </div>
            </div>
          </div>

          {/* Top Strengths Card */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Top Strengths</h3>
              <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { name: 'Problem Solving', score: 92, icon: '🧩' },
                { name: 'Logical Thinking', score: 88, icon: '🧠' },
                { name: 'Team Collaboration', score: 85, icon: '🤝' },
              ].map(s => (
                <div key={s.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: '#334155' }}>{s.icon} {s.name}</span>
                    <span style={{ color: '#64748b' }}>Score: {s.score}%</span>
                  </div>
                  <div style={{ height: 6, background: '#f1f5f9', borderRadius: 10, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${s.score}%`, background: '#10b981', borderRadius: 10 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Areas to Improve Card */}
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 20, boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 800, color: '#0f172a' }}>Areas to Improve</h3>
              <span style={{ fontSize: '0.78rem', color: '#2563eb', fontWeight: 700, cursor: 'pointer' }}>View All →</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { name: 'System Design', score: 52, icon: '⚙️' },
                { name: 'Cloud Computing', score: 48, icon: '☁️' },
                { name: 'Advanced SQL', score: 56, icon: '🛢️' },
              ].map(s => (
                <div key={s.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, color: '#334155' }}>{s.icon} {s.name}</span>
                    <span style={{ color: '#64748b' }}>Score: {s.score}%</span>
                  </div>
                  <div style={{ height: 6, background: '#f1f5f9', borderRadius: 10, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${s.score}%`, background: '#ef4444', borderRadius: 10 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* QUIZ MODAL */}
      {activeQuizTest && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 580, borderRadius: 20, padding: 28, boxShadow: '0 20px 40px rgba(0,0,0,0.2)', position: 'relative' }}>
            <button onClick={() => setActiveQuizTest(null)} style={{ position: 'absolute', top: 20, right: 20, background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              <FiX />
            </button>

            {!quizResult && quizResult !== 0 ? (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#2563eb', fontSize: '0.8rem', fontWeight: 700, marginBottom: 8, textTransform: 'uppercase' }}>
                  <FiClock /> Question {currentQIndex + 1} of {SAMPLE_QUESTIONS.length}
                </div>
                <h3 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', lineHeight: 1.4 }}>
                  {SAMPLE_QUESTIONS[currentQIndex].q}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                  {SAMPLE_QUESTIONS[currentQIndex].options.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => setUserAnswers(prev => ({ ...prev, [currentQIndex]: oIdx }))}
                      style={{
                        textAlign: 'left', padding: '12px 16px', borderRadius: 10, fontSize: '0.88rem', fontWeight: 600,
                        border: userAnswers[currentQIndex] === oIdx ? '2px solid #2563eb' : '1px solid #cbd5e1',
                        background: userAnswers[currentQIndex] === oIdx ? '#eff6ff' : '#fff',
                        color: userAnswers[currentQIndex] === oIdx ? '#1d4ed8' : '#334155',
                        cursor: 'pointer'
                      }}
                    >
                      {String.fromCharCode(65 + oIdx)}. {opt}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    disabled={currentQIndex === 0}
                    onClick={() => setCurrentQIndex(i => i - 1)}
                    style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', color: '#64748b', fontWeight: 600, cursor: currentQIndex === 0 ? 'not-allowed' : 'pointer' }}
                  >
                    Previous
                  </button>

                  {currentQIndex < SAMPLE_QUESTIONS.length - 1 ? (
                    <button
                      onClick={() => setCurrentQIndex(i => i + 1)}
                      style={{ padding: '8px 20px', borderRadius: 8, background: '#2563eb', color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer' }}
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmitQuiz}
                      style={{ padding: '8px 20px', borderRadius: 8, background: '#10b981', color: '#fff', fontWeight: 600, border: 'none', cursor: 'pointer' }}
                    >
                      Submit Test
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '12px 0' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#dcfce7', color: '#16a34a', fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                  <FiAward />
                </div>
                <h3 style={{ margin: '0 0 6px 0', fontSize: '1.3rem', fontWeight: 800, color: '#0f172a' }}>Assessment Completed!</h3>
                <p style={{ margin: '0 0 16px 0', color: '#64748b', fontSize: '0.9rem' }}>You scored <strong>{quizResult}%</strong> on {activeQuizTest.title}</p>

                <button
                  onClick={() => setActiveQuizTest(null)}
                  style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}
                >
                  View Updated Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
