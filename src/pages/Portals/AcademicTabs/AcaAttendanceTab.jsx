import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiBook, FiPercent, FiChevronDown } from 'react-icons/fi';

export default function AcaAttendanceTab() {
  const [subjects, setSubjects] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newSubject, setNewSubject] = useState({ name: '', totalClasses: '', attended: '' });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aca_attendance');
      if (saved) setSubjects(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  const save = (data) => { setSubjects(data); localStorage.setItem('aca_attendance', JSON.stringify(data)); };

  const handleAdd = () => {
    if (!newSubject.name) return;
    const total = parseInt(newSubject.totalClasses) || 0;
    const attended = parseInt(newSubject.attended) || 0;
    save([...subjects, { id: Date.now(), name: newSubject.name, totalClasses: total, attended, percentage: total > 0 ? Math.round((attended / total) * 100) : 0 }]);
    setNewSubject({ name: '', totalClasses: '', attended: '' });
    setShowAdd(false);
  };

  const markAttendance = (id, present) => {
    save(subjects.map(s => {
      if (s.id !== id) return s;
      const newTotal = s.totalClasses + 1;
      const newAttended = present ? s.attended + 1 : s.attended;
      return { ...s, totalClasses: newTotal, attended: newAttended, percentage: Math.round((newAttended / newTotal) * 100) };
    }));
  };

  const overallPercentage = subjects.length > 0
    ? Math.round(subjects.reduce((a, s) => a + s.percentage, 0) / subjects.length)
    : 0;

  const cardStyle = { background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' };
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: '0.88rem', outline: 'none', fontFamily: 'inherit' };
  const btnPrimary = { background: '#1d4176', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 };
  const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 };
  const modalBox = { background: '#fff', borderRadius: 20, padding: 28, width: 420, maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Attendance</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>Track your attendance for each subject.</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={btnPrimary}><FiPlus /> Add Subject</button>
      </div>

      {/* Overall */}
      <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 70, height: 70, borderRadius: '50%', border: `4px solid ${overallPercentage >= 75 ? '#16a34a' : overallPercentage >= 50 ? '#f59e0b' : '#dc2626'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '1.3rem', fontWeight: 900, color: overallPercentage >= 75 ? '#16a34a' : overallPercentage >= 50 ? '#f59e0b' : '#dc2626' }}>{overallPercentage}%</span>
        </div>
        <div>
          <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>Overall Attendance</div>
          <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{subjects.length} subject(s) tracked</div>
        </div>
      </div>

      {/* Subject List */}
      {subjects.length === 0 ? (
        <div style={{ ...cardStyle, textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
          <FiBook style={{ fontSize: '2.5rem', marginBottom: 12 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>No subjects added yet</p>
          <p style={{ fontSize: '0.85rem' }}>Click "Add Subject" to start tracking your attendance.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {subjects.map(s => (
            <div key={s.id} style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>{s.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 2 }}>
                  {s.attended} / {s.totalClasses} classes attended
                </div>
                {/* Progress bar */}
                <div style={{ marginTop: 8, height: 6, background: '#f1f5f9', borderRadius: 3, overflow: 'hidden', width: 200 }}>
                  <div style={{ width: `${s.percentage}%`, height: '100%', background: s.percentage >= 75 ? '#16a34a' : s.percentage >= 50 ? '#f59e0b' : '#dc2626', borderRadius: 3, transition: 'width 0.3s' }} />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: '1.3rem', fontWeight: 900, color: s.percentage >= 75 ? '#16a34a' : s.percentage >= 50 ? '#f59e0b' : '#dc2626' }}>{s.percentage}%</span>
                <button onClick={() => markAttendance(s.id, true)} style={{ background: '#f0fdf4', color: '#16a34a', border: '1px solid #dcfce7', padding: '6px 12px', borderRadius: 8, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Present</button>
                <button onClick={() => markAttendance(s.id, false)} style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fee2e2', padding: '6px 12px', borderRadius: 8, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>Absent</button>
                <button onClick={() => save(subjects.filter(x => x.id !== s.id))} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer' }}><FiTrash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Subject Modal */}
      {showAdd && (
        <div style={modalOverlay} onClick={() => setShowAdd(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Subject</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Subject Name" value={newSubject.name} onChange={e => setNewSubject({ ...newSubject, name: e.target.value })} />
              <input style={inputStyle} placeholder="Total Classes (so far)" type="number" value={newSubject.totalClasses} onChange={e => setNewSubject({ ...newSubject, totalClasses: e.target.value })} />
              <input style={inputStyle} placeholder="Classes Attended" type="number" value={newSubject.attended} onChange={e => setNewSubject({ ...newSubject, attended: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAdd(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleAdd} style={btnPrimary}>Add Subject</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
