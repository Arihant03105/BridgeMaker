import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import {
  FiBook, FiCheckCircle, FiStar, FiFileText,
  FiCalendar, FiBell, FiArrowRight, FiDownload,
  FiSend, FiCreditCard, FiClock, FiPlus, FiTrash2
} from 'react-icons/fi';

export default function AcaDashboardTab() {
  const { user } = useAuth();

  // All data fetched from backend / user-entered — no demo data
  const [stats, setStats] = useState({ subjects: 0, attendance: '0%', cgpa: '0.0', pendingAssignments: 0 });
  const [schedule, setSchedule] = useState([]);
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);

  // Modal for adding schedule item
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [newSchedule, setNewSchedule] = useState({ time: '', subject: '', room: '' });

  const [showAddNotice, setShowAddNotice] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', date: '' });

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', location: '', date: '' });

  // Load data from localStorage on mount
  useEffect(() => {
    try {
      const savedStats = localStorage.getItem('aca_stats');
      if (savedStats) setStats(JSON.parse(savedStats));
      const savedSchedule = localStorage.getItem('aca_schedule');
      if (savedSchedule) setSchedule(JSON.parse(savedSchedule));
      const savedNotices = localStorage.getItem('aca_notices');
      if (savedNotices) setNotices(JSON.parse(savedNotices));
      const savedEvents = localStorage.getItem('aca_events');
      if (savedEvents) setEvents(JSON.parse(savedEvents));
    } catch { /* ignore */ }
  }, []);

  // Save helpers
  const saveSchedule = (data) => { setSchedule(data); localStorage.setItem('aca_schedule', JSON.stringify(data)); };
  const saveNotices = (data) => { setNotices(data); localStorage.setItem('aca_notices', JSON.stringify(data)); };
  const saveEvents = (data) => { setEvents(data); localStorage.setItem('aca_events', JSON.stringify(data)); };

  const handleAddSchedule = () => {
    if (!newSchedule.time || !newSchedule.subject) return;
    const updated = [...schedule, { id: Date.now(), ...newSchedule, status: 'Upcoming' }];
    saveSchedule(updated);
    setNewSchedule({ time: '', subject: '', room: '' });
    setShowAddSchedule(false);
  };

  const handleAddNotice = () => {
    if (!newNotice.title) return;
    const updated = [...notices, { id: Date.now(), title: newNotice.title, date: newNotice.date || new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }), isNew: true }];
    saveNotices(updated);
    setNewNotice({ title: '', date: '' });
    setShowAddNotice(false);
  };

  const handleAddEvent = () => {
    if (!newEvent.title) return;
    const updated = [...events, { id: Date.now(), ...newEvent }];
    saveEvents(updated);
    setNewEvent({ title: '', location: '', date: '' });
    setShowAddEvent(false);
  };

  const deleteSchedule = (id) => saveSchedule(schedule.filter(s => s.id !== id));
  const deleteNotice = (id) => saveNotices(notices.filter(n => n.id !== id));
  const deleteEvent = (id) => saveEvents(events.filter(e => e.id !== id));

  const cardStyle = { background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' };
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: '0.88rem', outline: 'none', fontFamily: 'inherit' };
  const btnPrimary = { background: '#1d4176', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 };
  const btnOutline = { background: 'transparent', color: '#64748b', border: '1px solid #e2e8f0', padding: '8px 14px', borderRadius: 8, fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer' };

  // Modal overlay
  const modalOverlay = {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
  };
  const modalBox = { background: '#fff', borderRadius: 20, padding: 28, width: 420, maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1d4176 0%, #2563eb 60%, #60a5fa 100%)',
        borderRadius: 20, padding: '28px 36px', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 8px 24px rgba(37,99,235,0.18)', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', right: -40, top: -30, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ maxWidth: 560 }}>
          <h1 style={{ margin: '0 0 6px 0', fontSize: '1.6rem', fontWeight: 900 }}>
            Welcome Back, {user?.name || 'Student'} 👋
          </h1>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#bfdbfe', lineHeight: 1.5 }}>
            Stay focused, keep learning, and make it happen!
          </p>
        </div>
        <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#e0f2fe', fontWeight: 600, lineHeight: 1.7 }}>
          Knowledge<br />Today<br />A Better<br />Tomorrow
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { icon: <FiBook />, value: stats.subjects, label: 'Subjects', sub: 'This Semester', bg: '#eff6ff', color: '#2563eb' },
          { icon: <FiCheckCircle />, value: stats.attendance, label: 'Attendance', sub: 'Overall', bg: '#f0fdf4', color: '#16a34a' },
          { icon: <FiStar />, value: stats.cgpa, label: 'CGPA', sub: '(Till Now)', bg: '#fefce8', color: '#ca8a04' },
          { icon: <FiFileText />, value: stats.pendingAssignments, label: 'Pending', sub: 'Assignments', bg: '#fef2f2', color: '#dc2626' },
        ].map((s, i) => (
          <div key={i} style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0 }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0f172a' }}>{s.value}</div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>{s.label}</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Two Column: Schedule + Notices/Events */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Today's Schedule */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiCalendar style={{ color: '#2563eb' }} /> Today's Schedule
            </h3>
            <button onClick={() => setShowAddSchedule(true)} style={{ ...btnPrimary, padding: '6px 12px', fontSize: '0.78rem' }}>
              <FiPlus /> Add
            </button>
          </div>

          {schedule.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center', color: '#94a3b8', fontSize: '0.88rem' }}>
              <FiCalendar style={{ fontSize: '2rem', marginBottom: 8, display: 'block', margin: '0 auto 8px' }} />
              No classes scheduled yet. Click "Add" to add your schedule.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {schedule.map(s => (
                <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600, minWidth: 80 }}>{s.time}</div>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563eb', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0f172a' }}>{s.subject}</div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{s.room}</div>
                  </div>
                  <button onClick={() => deleteSchedule(s.id)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: 4 }}>
                    <FiTrash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Notices + Events */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Notices */}
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiBell style={{ color: '#f59e0b' }} /> Notices & Announcements
              </h3>
              <button onClick={() => setShowAddNotice(true)} style={{ ...btnPrimary, padding: '6px 12px', fontSize: '0.78rem' }}>
                <FiPlus /> Add
              </button>
            </div>

            {notices.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
                No notices yet. Add your first notice.
              </div>
            ) : (
              notices.map(n => (
                <div key={n.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>{n.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{n.date}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {n.isNew && <span style={{ background: '#fef2f2', color: '#dc2626', padding: '2px 8px', borderRadius: 6, fontSize: '0.68rem', fontWeight: 800 }}>New</span>}
                    <button onClick={() => deleteNotice(n.id)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: 4 }}><FiTrash2 size={13} /></button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Upcoming Events */}
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiCalendar style={{ color: '#16a34a' }} /> Upcoming Events
              </h3>
              <button onClick={() => setShowAddEvent(true)} style={{ ...btnPrimary, padding: '6px 12px', fontSize: '0.78rem' }}>
                <FiPlus /> Add
              </button>
            </div>

            {events.length === 0 ? (
              <div style={{ padding: '24px 12px', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
                No upcoming events. Add one to get started.
              </div>
            ) : (
              events.map(e => (
                <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ width: 48, textAlign: 'center', padding: '6px 0', borderRadius: 10, background: '#eff6ff' }}>
                    <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#2563eb' }}>{e.date?.split(' ')[0] || '—'}</div>
                    <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#dc2626' }}>{e.date?.split(' ')[1] || ''}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#0f172a' }}>{e.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>{e.location}</div>
                  </div>
                  <button onClick={() => deleteEvent(e.id)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: 4 }}><FiTrash2 size={13} /></button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={cardStyle}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
          ⚡ Quick Actions
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {[
            { icon: <FiFileText />, label: 'View Result', color: '#2563eb', bg: '#eff6ff' },
            { icon: <FiDownload />, label: 'Download Admit Card', color: '#16a34a', bg: '#f0fdf4' },
            { icon: <FiSend />, label: 'Apply for Leave', color: '#7c3aed', bg: '#f5f3ff' },
            { icon: <FiCreditCard />, label: 'Pay Fees', color: '#dc2626', bg: '#fef2f2' },
          ].map((a, i) => (
            <button key={i} onClick={() => alert(`${a.label} — Feature coming soon!`)} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
              padding: '20px 10px', borderRadius: 14, border: '1px solid #e2e8f0',
              background: a.bg, cursor: 'pointer', transition: 'all 0.2s'
            }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fff', color: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                {a.icon}
              </div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: a.color }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Motivational Footer Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderRadius: 16,
        padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        border: '1px solid #bae6fd'
      }}>
        <div>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '1.1rem', fontWeight: 800, color: '#0f172a' }}>
            Your Journey Towards a Brighter Future Starts Here.
          </h3>
          <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>Education is the most powerful weapon you can use to change the world.</p>
        </div>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#2563eb', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          <FiArrowRight />
        </div>
      </div>

      {/* ── Add Schedule Modal ── */}
      {showAddSchedule && (
        <div style={modalOverlay} onClick={() => setShowAddSchedule(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Class to Schedule</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Time (e.g. 09:00 AM)" value={newSchedule.time} onChange={e => setNewSchedule({ ...newSchedule, time: e.target.value })} />
              <input style={inputStyle} placeholder="Subject Name" value={newSchedule.subject} onChange={e => setNewSchedule({ ...newSchedule, subject: e.target.value })} />
              <input style={inputStyle} placeholder="Room (e.g. Room A-201)" value={newSchedule.room} onChange={e => setNewSchedule({ ...newSchedule, room: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAddSchedule(false)} style={btnOutline}>Cancel</button>
                <button onClick={handleAddSchedule} style={btnPrimary}>Add Class</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Notice Modal ── */}
      {showAddNotice && (
        <div style={modalOverlay} onClick={() => setShowAddNotice(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Notice</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Notice Title" value={newNotice.title} onChange={e => setNewNotice({ ...newNotice, title: e.target.value })} />
              <input style={inputStyle} placeholder="Date (e.g. 10 Sep 2025)" value={newNotice.date} onChange={e => setNewNotice({ ...newNotice, date: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAddNotice(false)} style={btnOutline}>Cancel</button>
                <button onClick={handleAddNotice} style={btnPrimary}>Add Notice</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Event Modal ── */}
      {showAddEvent && (
        <div style={modalOverlay} onClick={() => setShowAddEvent(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Event</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Event Title" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
              <input style={inputStyle} placeholder="Location (e.g. College Auditorium)" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
              <input style={inputStyle} placeholder="Date (e.g. 12 Sep)" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAddEvent(false)} style={btnOutline}>Cancel</button>
                <button onClick={handleAddEvent} style={btnPrimary}>Add Event</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
