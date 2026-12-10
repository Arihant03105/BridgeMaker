import React, { useState, useEffect } from 'react';
import { FiCalendar, FiClock, FiVideo, FiUser, FiPlus, FiX, FiCheck, FiFilter, FiTrash2, FiRefreshCw } from 'react-icons/fi';
import api from '../../../services/api';

const FALLBACK_MEETINGS = [];

const MEETING_TYPES = ['All', 'Interview', 'Mentorship', 'Webinar', '1:1 Mentorship'];

const STATUS_COLORS = {
  Confirmed: { bg: '#dcfce7', color: '#15803d' },
  Upcoming: { bg: '#dbeafe', color: '#1d4ed8' },
  Completed: { bg: '#f1f5f9', color: '#64748b' },
  Cancelled: { bg: '#fee2e2', color: '#dc2626' }
};

export default function MeetingsTab() {
  const [meetings, setMeetings] = useState(FALLBACK_MEETINGS);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formData, setFormData] = useState({ title: '', type: 'Mentorship', host: '', date: '', time: '' });
  const [scheduling, setScheduling] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    setLoading(true);
    try {
      const data = await api.getMeetings();
      if (data && data.length > 0) setMeetings(data);
    } catch { /* use fallback */ }
    setLoading(false);
  };

  const handleSchedule = async (e) => {
    e.preventDefault();
    setScheduling(true);
    try {
      const res = await api.scheduleMeeting(formData);
      if (res?.meeting) {
        setMeetings(prev => [...prev, { ...res.meeting, id: prev.length + 1 }]);
      } else {
        setMeetings(prev => [...prev, { id: prev.length + 1, ...formData, status: 'Confirmed', meetLink: '#' }]);
      }
      setToast('✅ Meeting scheduled successfully!');
      setTimeout(() => setToast(null), 3000);
      setShowModal(false);
      setFormData({ title: '', type: 'Mentorship', host: '', date: '', time: '' });
    } catch {
      setToast('❌ Failed to schedule. Added locally.');
      setTimeout(() => setToast(null), 3000);
      setMeetings(prev => [...prev, { id: prev.length + 1, ...formData, status: 'Confirmed', meetLink: '#' }]);
      setShowModal(false);
    }
    setScheduling(false);
  };

  const cancelMeeting = (id) => {
    setMeetings(prev => prev.map(m => m.id === id ? { ...m, status: 'Cancelled' } : m));
    setToast('Meeting cancelled.');
    setTimeout(() => setToast(null), 3000);
  };

  const filtered = activeFilter === 'All' ? meetings : meetings.filter(m => m.type === activeFilter);

  const upcomingCount = meetings.filter(m => m.status === 'Confirmed' || m.status === 'Upcoming').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: 'fixed', top: 24, right: 24, background: '#0f172a', color: '#fff', padding: '12px 20px', borderRadius: 10, fontSize: '0.88rem', fontWeight: 600, zIndex: 9999, boxShadow: '0 8px 24px rgba(0,0,0,0.2)' }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>📅 Scheduled Meetings & Interviews</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>
            Manage your upcoming 1:1 sessions, mock interviews, and webinars •{' '}
            <span style={{ color: '#2563eb', fontWeight: 600 }}>{upcomingCount} upcoming</span>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={loadMeetings} style={{ background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '10px 14px', borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, color: '#475569', fontSize: '0.85rem' }}>
            <FiRefreshCw size={14} /> Refresh
          </button>
          <button onClick={() => setShowModal(true)} style={{ background: '#4f8ef7', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 10, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FiPlus /> Schedule Session
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {[
          { label: 'Total Meetings', val: meetings.length, icon: '📊', bg: '#eff6ff', color: '#2563eb' },
          { label: 'Confirmed', val: meetings.filter(m => m.status === 'Confirmed').length, icon: '✅', bg: '#f0fdf4', color: '#16a34a' },
          { label: 'Upcoming', val: meetings.filter(m => m.status === 'Upcoming').length, icon: '🕐', bg: '#fefce8', color: '#ca8a04' },
          { label: 'Completed', val: meetings.filter(m => m.status === 'Completed').length, icon: '🎯', bg: '#fdf4ff', color: '#9333ea' }
        ].map(s => (
          <div key={s.label} style={{ background: '#fff', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Pills */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <FiFilter style={{ color: '#64748b' }} />
        {MEETING_TYPES.map(t => (
          <button
            key={t}
            onClick={() => setActiveFilter(t)}
            style={{
              padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 600, border: 'none', cursor: 'pointer',
              background: activeFilter === t ? '#4f8ef7' : '#f1f5f9',
              color: activeFilter === t ? '#fff' : '#64748b'
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: 'center', padding: 32, color: '#94a3b8' }}>Loading meetings...</div>
      )}

      {/* Meeting Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {filtered.map(m => {
          const st = STATUS_COLORS[m.status] || STATUS_COLORS.Upcoming;
          return (
            <div key={m.id} style={{ background: '#fff', padding: 20, borderRadius: 14, border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: 14, opacity: m.status === 'Cancelled' ? 0.5 : 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ background: '#eff6ff', color: '#2563eb', fontSize: '0.75rem', fontWeight: 700, padding: '4px 10px', borderRadius: 20 }}>{m.type}</span>
                <span style={{ background: st.bg, color: st.color, fontSize: '0.72rem', fontWeight: 700, padding: '3px 10px', borderRadius: 12 }}>● {m.status}</span>
              </div>

              <div>
                <h3 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>{m.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', fontSize: '0.82rem' }}>
                  <FiUser /> {m.host}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, background: '#f8fafc', padding: 12, borderRadius: 10, fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#334155' }}>
                  <FiCalendar style={{ color: '#4f8ef7' }} /> {m.date}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#334155' }}>
                  <FiClock style={{ color: '#4f8ef7' }} /> {m.time}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                {m.status !== 'Cancelled' && m.status !== 'Completed' && (
                  <>
                    <button style={{ flex: 1, background: '#10b981', color: '#fff', border: 'none', padding: '10px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <FiVideo /> Join
                    </button>
                    <button onClick={() => cancelMeeting(m.id)} style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', padding: '10px 14px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem' }}>
                      <FiTrash2 size={13} /> Cancel
                    </button>
                  </>
                )}
                {m.status === 'Cancelled' && (
                  <div style={{ flex: 1, textAlign: 'center', padding: 10, color: '#dc2626', fontWeight: 600, fontSize: '0.85rem' }}>Cancelled</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && !loading && (
        <div style={{ textAlign: 'center', padding: 48, color: '#94a3b8' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>📅</div>
          <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>No meetings found</div>
          <p>Schedule a new session to get started</p>
        </div>
      )}

      {/* Schedule Meeting Modal */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000 }} onClick={() => setShowModal(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, width: 480, maxHeight: '90vh', overflow: 'auto', padding: 32, boxShadow: '0 24px 48px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: '#0f172a' }}>📅 Schedule New Session</h3>
              <button onClick={() => setShowModal(false)} style={{ background: '#f1f5f9', border: 'none', width: 32, height: 32, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiX />
              </button>
            </div>

            <form onSubmit={handleSchedule} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Meeting Title *</label>
                <input required type="text" value={formData.title} onChange={e => setFormData(p => ({ ...p, title: e.target.value }))} placeholder="e.g., Mock Interview Session" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Type</label>
                  <select value={formData.type} onChange={e => setFormData(p => ({ ...p, type: e.target.value }))} style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem' }}>
                    <option>Mentorship</option>
                    <option>Interview</option>
                    <option>Webinar</option>
                    <option>1:1 Mentorship</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Host / Mentor</label>
                  <input type="text" value={formData.host} onChange={e => setFormData(p => ({ ...p, host: e.target.value }))} placeholder="Name" style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Select Date 📅 *</label>
                  <input
                    required
                    type="date"
                    value={formData.date || '2026-09-20'}
                    onChange={e => setFormData(p => ({ ...p, date: e.target.value }))}
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '2px solid #4f8ef7', fontSize: '0.88rem', fontWeight: 600, color: '#0f172a', background: '#eff6ff', cursor: 'pointer', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Select Time Slot ⏰ *</label>
                  <select
                    value={formData.time || '03:00 PM - 04:00 PM'}
                    onChange={e => setFormData(p => ({ ...p, time: e.target.value }))}
                    style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem', fontWeight: 600, color: '#0f172a', outline: 'none' }}
                  >
                    <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                    <option value="11:30 AM - 12:30 PM">11:30 AM - 12:30 PM</option>
                    <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                    <option value="03:00 PM - 04:00 PM">03:00 PM - 04:00 PM</option>
                    <option value="05:00 PM - 06:00 PM">05:00 PM - 06:00 PM</option>
                  </select>
                </div>
              </div>

              <button type="submit" disabled={scheduling} style={{ background: '#4f8ef7', color: '#fff', border: 'none', padding: '12px', borderRadius: 10, fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }}>
                <FiCheck /> {scheduling ? 'Scheduling...' : 'Confirm & Schedule'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
