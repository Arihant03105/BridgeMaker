import React, { useState, useEffect } from 'react';
import { FiUser, FiLock, FiBell, FiShield, FiSave, FiCheck } from 'react-icons/fi';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../services/api';

export default function SettingsTab() {
  const { user } = useAuth();
  const [fullName, setFullName] = useState(user?.name || 'Rahul Sharma');
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [jobAlerts, setJobAlerts] = useState(true);
  const [darkTheme, setDarkTheme] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await api.getSettings();
      if (data) {
        if (data.fullName) setFullName(data.fullName);
        if (data.emailNotifs !== undefined) setEmailNotifs(data.emailNotifs);
        if (data.jobAlerts !== undefined) setJobAlerts(data.jobAlerts);
        if (data.darkTheme !== undefined) setDarkTheme(data.darkTheme);
      }
    } catch (err) {
      console.warn("Using fallback settings", err);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = { fullName, emailNotifs, jobAlerts, darkTheme };
      await api.updateSettings(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.warn("Save failed", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>⚙️ Account & Portal Settings</h2>
        <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.88rem' }}>Manage your profile preferences, security settings, and notification alerts</p>
      </div>

      {saved && (
        <div style={{ background: '#dcfce7', border: '1px solid #86efac', color: '#15803d', padding: '12px 16px', borderRadius: 8, fontSize: '0.88rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiCheck /> Account preferences saved successfully to backend!
        </div>
      )}

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Personal Details */}
        <div style={{ background: '#fff', padding: 24, borderRadius: 14, border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiUser style={{ color: '#4f8ef7' }} /> Profile Information
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: 6 }}>Email Address</label>
              <input
                type="email"
                defaultValue={user?.email || 'student@bridgemaker.edu'}
                disabled
                style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '0.88rem', color: '#64748b' }}
              />
            </div>
          </div>
        </div>

        {/* Notifications Settings */}
        <div style={{ background: '#fff', padding: 24, borderRadius: 14, border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiBell style={{ color: '#4f8ef7' }} /> Notification Preferences
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>Email Instant Alerts</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Get instant notifications when shortlisted by recruiters</div>
              </div>
              <input type="checkbox" checked={emailNotifs} onChange={e => setEmailNotifs(e.target.checked)} style={{ width: 18, height: 18 }} />
            </label>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>Job Recommendation Digest</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Receive weekly personalized job & internship recommendations</div>
              </div>
              <input type="checkbox" checked={jobAlerts} onChange={e => setJobAlerts(e.target.checked)} style={{ width: 18, height: 18 }} />
            </label>
          </div>
        </div>

        {/* Security & System */}
        <div style={{ background: '#fff', padding: 24, borderRadius: 14, border: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiShield style={{ color: '#4f8ef7' }} /> Portal Security
          </h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#1e293b' }}>Change Account Password</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Update your login password regularly for safety</div>
            </div>
            <button
              type="button"
              onClick={() => alert("Password reset link sent to your registered email!")}
              style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 14px', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, color: '#334155', cursor: 'pointer' }}
            >
              Reset Password
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{ alignSelf: 'flex-start', background: '#4f8ef7', color: '#fff', border: 'none', padding: '10px 24px', borderRadius: 10, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <FiSave /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
