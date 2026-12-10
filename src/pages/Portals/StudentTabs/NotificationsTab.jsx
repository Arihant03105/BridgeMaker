import React, { useState, useEffect } from 'react';
import { FiBell, FiCheckCircle, FiBriefcase, FiAlertCircle, FiTrash2, FiCheck } from 'react-icons/fi';
import api from '../../../services/api';

const DEFAULT_NOTIFS = [
  { id: 1, type: 'success', title: 'Application Shortlisted!', desc: 'TechCorp India shortlisted your resume for Frontend Developer Intern.', time: '10 mins ago', read: false },
  { id: 2, type: 'info', title: 'New Opportunity Match', desc: 'React Developer job matching 92% of your skills posted by Infosys.', time: '2 hours ago', read: false },
  { id: 3, type: 'warning', title: 'Resume Score Alert', desc: 'Your ATS score for Cloud Engineer role is low (65%). Consider adding AWS keywords.', time: '1 day ago', read: true }
];

export default function NotificationsTab() {
  const [notifs, setNotifs] = useState(DEFAULT_NOTIFS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifs();
  }, []);

  const loadNotifs = async () => {
    setLoading(true);
    try {
      const data = await api.getNotifications();
      if (data && data.length > 0) setNotifs(data);
    } catch (err) {
      console.warn("Using default notifications", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id) => {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    await api.markNotificationRead(id);
  };

  const handleClearAll = async () => {
    setNotifs([]);
    await api.clearAllNotifications();
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return <FiCheckCircle style={{ color: '#16a34a' }} />;
      case 'warning': return <FiAlertCircle style={{ color: '#eab308' }} />;
      case 'info':
      default: return <FiBriefcase style={{ color: '#2563eb' }} />;
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>🔔 Notifications & Updates</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>Stay informed on your applications, job recommendations, and skill alerts</p>
        </div>
        {notifs.length > 0 && (
          <button
            onClick={handleClearAll}
            style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, color: '#475569', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <FiTrash2 /> Clear All
          </button>
        )}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>Loading notifications...</div>
      ) : notifs.length === 0 ? (
        <div style={{ background: '#fff', padding: 40, borderRadius: 16, border: '1px dashed #cbd5e1', textAlign: 'center', color: '#64748b' }}>
          <FiBell style={{ fontSize: '2.5rem', color: '#cbd5e1', marginBottom: 8 }} />
          <div style={{ fontWeight: 600 }}>All caught up! No unread notifications.</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {notifs.map(n => (
            <div
              key={n.id}
              onClick={() => !n.read && handleMarkRead(n.id)}
              style={{
                background: n.read ? '#fff' : '#f0f7ff', padding: 18, borderRadius: 12,
                border: n.read ? '1px solid #e2e8f0' : '1px solid #bfdbfe',
                display: 'flex', gap: 16, alignItems: 'flex-start', boxShadow: '0 1px 3px rgba(0,0,0,0.02)',
                cursor: 'pointer', transition: 'all 0.15s'
              }}
            >
              <div style={{ fontSize: '1.4rem', marginTop: 2 }}>{getIcon(n.type)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
                    {n.title}
                    {!n.read && <span style={{ background: '#3b82f6', width: 8, height: 8, borderRadius: '50%', display: 'inline-block' }} />}
                  </h4>
                  <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{n.time}</span>
                </div>
                <p style={{ margin: '4px 0 0 0', color: '#475569', fontSize: '0.88rem', lineHeight: 1.4 }}>{n.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
