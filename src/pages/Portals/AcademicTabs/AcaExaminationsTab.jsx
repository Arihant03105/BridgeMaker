import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiCalendar, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export default function AcaExaminationsTab() {
  const [exams, setExams] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newExam, setNewExam] = useState({ subject: '', date: '', time: '', type: 'Mid-Sem', room: '' });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aca_exams');
      if (saved) setExams(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  const save = (data) => { setExams(data); localStorage.setItem('aca_exams', JSON.stringify(data)); };

  const handleAdd = () => {
    if (!newExam.subject) return;
    save([...exams, { id: Date.now(), ...newExam, status: 'Upcoming' }]);
    setNewExam({ subject: '', date: '', time: '', type: 'Mid-Sem', room: '' });
    setShowAdd(false);
  };

  const cardStyle = { background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' };
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: '0.88rem', outline: 'none', fontFamily: 'inherit' };
  const btnPrimary = { background: '#1d4176', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 };
  const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 };
  const modalBox = { background: '#fff', borderRadius: 20, padding: 28, width: 420, maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' };

  const typeColors = {
    'Mid-Sem': { bg: '#fefce8', color: '#ca8a04' },
    'End-Sem': { bg: '#fef2f2', color: '#dc2626' },
    'Internal': { bg: '#eff6ff', color: '#2563eb' },
    'Practical': { bg: '#f0fdf4', color: '#16a34a' },
    'Quiz': { bg: '#f5f3ff', color: '#7c3aed' },
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Examinations</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>View and manage your upcoming exams.</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={btnPrimary}><FiPlus /> Add Exam</button>
      </div>

      {exams.length === 0 ? (
        <div style={{ ...cardStyle, textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
          <FiCalendar style={{ fontSize: '2.5rem', marginBottom: 12 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>No exams scheduled</p>
          <p style={{ fontSize: '0.85rem' }}>Click "Add Exam" to add your examination schedule.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {exams.map(e => {
            const tc = typeColors[e.type] || typeColors['Internal'];
            return (
              <div key={e.id} style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ background: tc.bg, color: tc.color, padding: '3px 10px', borderRadius: 8, fontSize: '0.72rem', fontWeight: 800 }}>{e.type}</span>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>{e.subject}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: 4, display: 'flex', gap: 14 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiCalendar size={13} /> {e.date || '—'}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiClock size={13} /> {e.time || '—'}</span>
                    {e.room && <span>📍 {e.room}</span>}
                  </div>
                </div>
                <button onClick={() => save(exams.filter(x => x.id !== e.id))} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer' }}><FiTrash2 size={16} /></button>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && (
        <div style={modalOverlay} onClick={() => setShowAdd(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Exam</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Subject Name" value={newExam.subject} onChange={e => setNewExam({ ...newExam, subject: e.target.value })} />
              <select style={inputStyle} value={newExam.type} onChange={e => setNewExam({ ...newExam, type: e.target.value })}>
                <option>Mid-Sem</option><option>End-Sem</option><option>Internal</option><option>Practical</option><option>Quiz</option>
              </select>
              <input style={inputStyle} placeholder="Date (e.g. 15 Oct 2025)" value={newExam.date} onChange={e => setNewExam({ ...newExam, date: e.target.value })} />
              <input style={inputStyle} placeholder="Time (e.g. 10:00 AM)" value={newExam.time} onChange={e => setNewExam({ ...newExam, time: e.target.value })} />
              <input style={inputStyle} placeholder="Room / Venue" value={newExam.room} onChange={e => setNewExam({ ...newExam, room: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAdd(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleAdd} style={btnPrimary}>Add Exam</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
