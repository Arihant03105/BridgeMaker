import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiFileText, FiClock, FiCheckCircle, FiUpload } from 'react-icons/fi';

export default function AcaAssignmentsTab() {
  const [assignments, setAssignments] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newAssignment, setNewAssignment] = useState({ title: '', subject: '', deadline: '', status: 'Pending' });

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aca_assignments');
      if (saved) setAssignments(JSON.parse(saved));
    } catch { /* ignore */ }
  }, []);

  const save = (data) => { setAssignments(data); localStorage.setItem('aca_assignments', JSON.stringify(data)); };

  const handleAdd = () => {
    if (!newAssignment.title) return;
    save([...assignments, { id: Date.now(), ...newAssignment }]);
    setNewAssignment({ title: '', subject: '', deadline: '', status: 'Pending' });
    setShowAdd(false);
  };

  const toggleStatus = (id) => {
    save(assignments.map(a => a.id === id ? { ...a, status: a.status === 'Pending' ? 'Submitted' : 'Pending' } : a));
  };

  const pendingCount = assignments.filter(a => a.status === 'Pending').length;
  const submittedCount = assignments.filter(a => a.status === 'Submitted').length;

  const cardStyle = { background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' };
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: '0.88rem', outline: 'none', fontFamily: 'inherit' };
  const btnPrimary = { background: '#1d4176', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 };
  const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 };
  const modalBox = { background: '#fff', borderRadius: 20, padding: 28, width: 420, maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>Assignments</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>Manage all your assignments and submissions.</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={btnPrimary}><FiPlus /> Add Assignment</button>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><FiFileText /></div>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 900 }}>{assignments.length}</div><div style={{ fontSize: '0.78rem', color: '#64748b' }}>Total</div></div>
        </div>
        <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fef2f2', color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><FiClock /></div>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#dc2626' }}>{pendingCount}</div><div style={{ fontSize: '0.78rem', color: '#64748b' }}>Pending</div></div>
        </div>
        <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f0fdf4', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><FiCheckCircle /></div>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#16a34a' }}>{submittedCount}</div><div style={{ fontSize: '0.78rem', color: '#64748b' }}>Submitted</div></div>
        </div>
      </div>

      {assignments.length === 0 ? (
        <div style={{ ...cardStyle, textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
          <FiFileText style={{ fontSize: '2.5rem', marginBottom: 12 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>No assignments yet</p>
          <p style={{ fontSize: '0.85rem' }}>Click "Add Assignment" to add your first assignment.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {assignments.map(a => (
            <div key={a.id} style={{ ...cardStyle, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>{a.title}</div>
                <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: 4 }}>
                  {a.subject && <span>{a.subject} • </span>}
                  Deadline: {a.deadline || '—'}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{
                  background: a.status === 'Submitted' ? '#f0fdf4' : '#fef2f2',
                  color: a.status === 'Submitted' ? '#16a34a' : '#dc2626',
                  padding: '4px 12px', borderRadius: 8, fontSize: '0.78rem', fontWeight: 800
                }}>{a.status}</span>
                <button onClick={() => toggleStatus(a.id)} style={{
                  background: a.status === 'Pending' ? '#f0fdf4' : '#fef2f2',
                  color: a.status === 'Pending' ? '#16a34a' : '#dc2626',
                  border: 'none', padding: '6px 12px', borderRadius: 8, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer'
                }}>
                  {a.status === 'Pending' ? '✓ Mark Submitted' : '↺ Mark Pending'}
                </button>
                <button onClick={() => save(assignments.filter(x => x.id !== a.id))} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer' }}><FiTrash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div style={modalOverlay} onClick={() => setShowAdd(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Assignment</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Assignment Title" value={newAssignment.title} onChange={e => setNewAssignment({ ...newAssignment, title: e.target.value })} />
              <input style={inputStyle} placeholder="Subject" value={newAssignment.subject} onChange={e => setNewAssignment({ ...newAssignment, subject: e.target.value })} />
              <input style={inputStyle} placeholder="Deadline (e.g. 20 Oct 2025)" value={newAssignment.deadline} onChange={e => setNewAssignment({ ...newAssignment, deadline: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAdd(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleAdd} style={btnPrimary}>Add Assignment</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
