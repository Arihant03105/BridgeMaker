import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiEdit, FiCamera,
  FiBookOpen, FiAward, FiSave, FiX
} from 'react-icons/fi';

export default function AcaProfileTab() {
  const { user } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    location: '',
    studentId: '',
    program: '',
    year: '',
    section: '',
    joiningYear: '',
    graduationYear: '',
    about: '',
    college: '',
  });

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('aca_profile');
      if (saved) {
        setProfile(prev => ({ ...prev, ...JSON.parse(saved) }));
      } else {
        // Pre-fill from auth context
        setProfile(prev => ({
          ...prev,
          name: user?.name || '',
          email: user?.email || '',
        }));
      }
    } catch { /* ignore */ }
  }, [user]);

  const handleSave = () => {
    localStorage.setItem('aca_profile', JSON.stringify(profile));
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const cardStyle = { background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' };
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: '0.88rem', outline: 'none', fontFamily: 'inherit', background: '#f8fafc' };
  const labelStyle = { fontSize: '0.78rem', fontWeight: 700, color: '#64748b', marginBottom: 4 };
  const btnPrimary = { background: '#1d4176', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>My Profile</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>Manage your personal and academic information.</p>
        </div>
        {isEditing ? (
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setIsEditing(false)} style={{ ...btnPrimary, background: '#f1f5f9', color: '#64748b' }}><FiX /> Cancel</button>
            <button onClick={handleSave} style={btnPrimary}><FiSave /> Save Profile</button>
          </div>
        ) : (
          <button onClick={() => setIsEditing(true)} style={btnPrimary}><FiEdit /> Edit Profile</button>
        )}
      </div>

      {/* Profile Card */}
      <div style={cardStyle}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 32, alignItems: 'start' }}>
          {/* Left: Avatar & Personal Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{ position: 'relative' }}>
                <img
                  src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.name || 'User'}`}
                  alt={profile.name}
                  style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: '3px solid #eff6ff', background: '#f1f5f9' }}
                />
                {isEditing && (
                  <button style={{
                    position: 'absolute', bottom: 2, right: 2, width: 28, height: 28,
                    borderRadius: '50%', background: '#1e293b', color: '#fff', border: '2px solid #fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
                  }}><FiCamera size={13} /></button>
                )}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {isEditing ? (
                  <input style={{ ...inputStyle, fontSize: '1.2rem', fontWeight: 800 }} value={profile.name} onChange={e => handleChange('name', e.target.value)} placeholder="Your Name" />
                ) : (
                  <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>{profile.name || 'Your Name'}</h2>
                )}
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#64748b' }}>
                  {profile.program || 'Program'} {profile.section ? `- Section ${profile.section}` : ''}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{profile.college || 'College / University'}</div>
              </div>
            </div>
          </div>

          {/* Right: Academic Details */}
          <div style={{ borderLeft: '1px solid #f1f5f9', paddingLeft: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Student ID', field: 'studentId', icon: '🆔' },
              { label: 'Program', field: 'program', icon: '🎓' },
              { label: 'Year', field: 'year', icon: '📅' },
              { label: 'Section', field: 'section', icon: '🏫' },
              { label: 'Joining Year', field: 'joiningYear', icon: '🗓️' },
              { label: 'Graduation Year', field: 'graduationYear', icon: '🎓' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.83rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#64748b' }}>
                  <span>{item.icon}</span> {item.label}
                </span>
                {isEditing ? (
                  <input style={{ ...inputStyle, width: 140, padding: '6px 10px', fontSize: '0.82rem' }} value={profile[item.field]} onChange={e => handleChange(item.field, e.target.value)} placeholder={`Enter ${item.label}`} />
                ) : (
                  <span style={{ fontWeight: 700, color: '#0f172a' }}>{profile[item.field] || '—'}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact & About */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 16px 0', fontWeight: 800, fontSize: '1rem' }}>📞 Contact Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Email', field: 'email', icon: <FiMail /> },
              { label: 'Phone', field: 'phone', icon: <FiPhone /> },
              { label: 'Location', field: 'location', icon: <FiMapPin /> },
              { label: 'College', field: 'college', icon: <FiBookOpen /> },
            ].map(item => (
              <div key={item.label}>
                <div style={labelStyle}>{item.label}</div>
                {isEditing ? (
                  <input style={inputStyle} value={profile[item.field]} onChange={e => handleChange(item.field, e.target.value)} placeholder={`Enter ${item.label}`} />
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: '#0f172a' }}>
                    <span style={{ color: '#64748b' }}>{item.icon}</span> {profile[item.field] || '—'}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={cardStyle}>
          <h3 style={{ margin: '0 0 16px 0', fontWeight: 800, fontSize: '1rem' }}>📝 About Me</h3>
          {isEditing ? (
            <textarea
              style={{ ...inputStyle, minHeight: 160, resize: 'vertical' }}
              value={profile.about}
              onChange={e => handleChange('about', e.target.value)}
              placeholder="Write a short bio about yourself..."
            />
          ) : (
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: 1.6 }}>
              {profile.about || 'No bio added yet. Click "Edit Profile" to add your bio.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
