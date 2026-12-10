import React, { useState, useEffect } from 'react';
import { FiSearch, FiPlay, FiStar, FiClock, FiCheck, FiBookmark } from 'react-icons/fi';
import api from '../../../services/api';

const DEFAULT_COURSES = [
  { id: 1, emoji: '⚛️', bg: '#eff6ff', title: 'React – The Complete Guide 2026', provider: 'Udemy', rating: 4.8, hours: 42, progress: 72, level: 'Intermediate', enrolled: 145000, bookmarked: false },
  { id: 2, emoji: '🐍', bg: '#f0fdf4', title: 'Python for Data Science & ML', provider: 'Coursera', rating: 4.7, hours: 36, progress: 45, level: 'Beginner', enrolled: 89000, bookmarked: false },
  { id: 3, emoji: '🎨', bg: '#fdf4ff', title: 'UI/UX Design Fundamentals', provider: 'Skillshare', rating: 4.6, hours: 18, progress: 28, level: 'Beginner', enrolled: 32000, bookmarked: true },
  { id: 4, emoji: '☁️', bg: '#f0fdfa', title: 'AWS Cloud Practitioner', provider: 'AWS Training', rating: 4.9, hours: 24, progress: 0, level: 'Beginner', enrolled: 210000, bookmarked: false },
  { id: 5, emoji: '🔧', bg: '#fff7ed', title: 'Node.js & Express.js Masterclass', provider: 'Udemy', rating: 4.7, hours: 30, progress: 0, level: 'Advanced', enrolled: 67000, bookmarked: false },
  { id: 6, emoji: '📊', bg: '#fefce8', title: 'Data Structures & Algorithms', provider: 'Coursera', rating: 4.8, hours: 48, progress: 100, level: 'Intermediate', enrolled: 124000, bookmarked: true },
];

const CATEGORIES = ['All', 'In Progress', 'Completed', 'Bookmarked'];

export default function LearningHubTab() {
  const [courses, setCourses] = useState(DEFAULT_COURSES);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const data = await api.getCourses();
      if (data && data.length > 0) {
        setCourses(data);
      }
    } catch (err) {
      console.warn("Using fallback courses", err);
    } finally {
      setLoading(false);
    }
  };

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleStartOrContinue = async (course) => {
    if (course.progress === 0) {
      // Enroll / Start
      setCourses(prev => prev.map(c => c.id === course.id ? { ...c, progress: 10 } : c));
      showToastMsg(`🚀 Enrolled in "${course.title}"! Progress: 10%`);
      await api.enrollCourse(course.id);
    } else if (course.progress < 100) {
      const newProgress = Math.min(100, course.progress + 25);
      setCourses(prev => prev.map(c => c.id === course.id ? { ...c, progress: newProgress } : c));
      showToastMsg(`⚡ Continued "${course.title}". Progress: ${newProgress}%`);
      await api.updateCourseProgress(course.id, newProgress);
    } else {
      showToastMsg(`🏆 You have already completed "${course.title}"!`);
    }
  };

  const toggleBookmark = (id) => {
    setCourses(prev => prev.map(c => {
      if (c.id === id) {
        const nb = !c.bookmarked;
        showToastMsg(nb ? 'Added to Bookmarks' : 'Removed from Bookmarks');
        return { ...c, bookmarked: nb };
      }
      return c;
    }));
  };

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.provider.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'In Progress') return matchSearch && c.progress > 0 && c.progress < 100;
    if (activeTab === 'Completed') return matchSearch && c.progress === 100;
    if (activeTab === 'Bookmarked') return matchSearch && c.bookmarked;
    return matchSearch;
  });

  const enrolledCount = courses.filter(c => c.progress > 0).length;
  const completedCount = courses.filter(c => c.progress === 100).length;
  const totalHours = courses.filter(c => c.progress > 0).reduce((acc, c) => acc + Math.round((c.hours * c.progress) / 100), 0);

  return (
    <div style={{ position: 'relative' }}>
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, background: '#0f172a', color: '#fff',
          padding: '12px 20px', borderRadius: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          display: 'flex', alignItems: 'center', gap: 10, zIndex: 1000, fontWeight: 500, fontSize: '0.9rem'
        }}>
          <FiCheck style={{ color: '#10b981' }} /> {toast}
        </div>
      )}

      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>Learning Hub</h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Industry-aligned courses & certifications to bridge your skill gaps</p>
      </div>

      {/* Stats row */}
      <div className="portal-stats-row" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        {[
          { icon: '📚', label: 'Courses Enrolled', val: enrolledCount, bg: '#eff6ff', color: '#3b82f6' },
          { icon: '⏱️', label: 'Hours Learned', val: `${totalHours}h`, bg: '#f0fdf4', color: '#16a34a' },
          { icon: '🎓', label: 'Completed Courses', val: completedCount, bg: '#fdf4ff', color: '#9333ea' },
        ].map(s => (
          <div key={s.label} className="portal-stat-card">
            <div className="portal-stat-icon-wrap" style={{ background: s.bg, fontSize: '1.4rem' }}>{s.icon}</div>
            <div className="portal-stat-info">
              <div className="portal-stat-val">{s.val}</div>
              <div className="portal-stat-label">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <div className="portal-search" style={{ flex: 1 }}>
          <FiSearch className="portal-search-icon" />
          <input type="text" placeholder="Search courses or skills…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="portal-tabs">
        {CATEGORIES.map(t => (
          <button key={t} className={`portal-tab${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>Loading course directory...</div>
      ) : (
        <div className="portal-course-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {filtered.map(c => (
            <div key={c.id} className="portal-course-card" style={{ background: '#fff', borderRadius: 14, overflow: 'hidden', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
              <div className="portal-course-thumb" style={{ background: c.bg, height: 110, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <span style={{ fontSize: '3rem' }}>{c.emoji}</span>
                <button
                  onClick={() => toggleBookmark(c.id)}
                  style={{
                    position: 'absolute', top: 10, right: 10, background: '#fff', border: 'none',
                    borderRadius: '50%', width: 32, height: 32, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', cursor: 'pointer', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>
                  <FiBookmark style={{ color: c.bookmarked ? '#3b82f6' : '#94a3b8', fill: c.bookmarked ? '#3b82f6' : 'none' }} />
                </button>
              </div>
              <div className="portal-course-body" style={{ padding: 16, display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, padding: '2px 8px', borderRadius: 6, background: '#f1f5f9', color: '#64748b' }}>{c.level}</span>
                    <span style={{ fontSize: '0.75rem', color: '#f59e0b', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 2 }}><FiStar />{c.rating}</span>
                  </div>
                  <div className="portal-course-title" style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a', marginBottom: 4 }}>{c.title}</div>
                  <div className="portal-course-provider" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', color: '#64748b', marginBottom: 12 }}>
                    <span>{c.provider}</span>
                    <span style={{ color: '#cbd5e1' }}>·</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><FiClock size={11} />{c.hours}h</span>
                  </div>
                </div>

                <div>
                  {c.progress > 0 ? (
                    <>
                      <div className="portal-progress-bar" style={{ height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden', marginBottom: 6 }}>
                        <div className="portal-progress-fill" style={{ width: `${c.progress}%`, background: c.progress === 100 ? '#10b981' : '#3b82f6', height: '100%' }} />
                      </div>
                      <div className="portal-progress-text" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: 10 }}>
                        <span>Progress</span>
                        <span style={{ fontWeight: 600, color: c.progress === 100 ? '#10b981' : '#3b82f6' }}>{c.progress}%</span>
                      </div>
                      <button
                        onClick={() => handleStartOrContinue(c)}
                        className="portal-continue-btn"
                        style={{
                          width: '100%', padding: '8px 12px', borderRadius: 8, border: 'none',
                          background: c.progress === 100 ? '#ecfdf5' : '#3b82f6',
                          color: c.progress === 100 ? '#059669' : '#fff',
                          fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                        }}>
                        {c.progress === 100 ? 'Completed ✓' : <><FiPlay size={12} /> Continue Learning</>}
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleStartOrContinue(c)}
                      className="portal-continue-btn"
                      style={{
                        width: '100%', padding: '8px 12px', borderRadius: 8, border: 'none',
                        background: '#3b82f6', color: '#fff', fontWeight: 600, fontSize: '0.85rem',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 10
                      }}>
                      <FiPlay size={12} /> Enroll & Start
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="portal-stub" style={{ textAlign: 'center', padding: 40, background: '#fff', borderRadius: 14, border: '1px dashed #cbd5e1' }}>
          <div className="portal-stub-icon" style={{ fontSize: '2.5rem', marginBottom: 8 }}>📚</div>
          <div className="portal-stub-title" style={{ fontWeight: 600, color: '#64748b' }}>No courses match your filter criteria</div>
        </div>
      )}
    </div>
  );
}
