import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiBook, FiSearch, FiCheckCircle, FiClock } from 'react-icons/fi';

export default function AcaLibraryTab() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', isbn: '', status: 'Available' });

  useEffect(() => {
    try { const s = localStorage.getItem('aca_library'); if (s) setBooks(JSON.parse(s)); } catch {}
  }, []);
  const save = (d) => { setBooks(d); localStorage.setItem('aca_library', JSON.stringify(d)); };

  const handleAdd = () => {
    if (!newBook.title) return;
    save([...books, { id: Date.now(), ...newBook, borrowDate: '' }]);
    setNewBook({ title: '', author: '', isbn: '', status: 'Available' });
    setShowAdd(false);
  };

  const toggleBorrow = (id) => {
    save(books.map(b => b.id === id ? {
      ...b,
      status: b.status === 'Available' ? 'Borrowed' : 'Available',
      borrowDate: b.status === 'Available' ? new Date().toLocaleDateString('en-IN') : ''
    } : b));
  };

  const filtered = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  const cardStyle = { background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.03)' };
  const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: 10, border: '1px solid #e2e8f0', fontSize: '0.88rem', outline: 'none', fontFamily: 'inherit' };
  const btnPrimary = { background: '#1d4176', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 };
  const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 };
  const modalBox = { background: '#fff', borderRadius: 20, padding: 28, width: 420, maxWidth: '90vw', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0f172a' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 800 }}>📚 Library</h2>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '0.9rem' }}>Manage your library books and borrowing history.</p>
        </div>
        <button onClick={() => setShowAdd(true)} style={btnPrimary}><FiPlus /> Add Book</button>
      </div>

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <FiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
        <input style={{ ...inputStyle, paddingLeft: 40 }} placeholder="Search books by title or author..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><FiBook /></div>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 900 }}>{books.length}</div><div style={{ fontSize: '0.78rem', color: '#64748b' }}>Total Books</div></div>
        </div>
        <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#f0fdf4', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><FiCheckCircle /></div>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#16a34a' }}>{books.filter(b => b.status === 'Available').length}</div><div style={{ fontSize: '0.78rem', color: '#64748b' }}>Available</div></div>
        </div>
        <div style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fefce8', color: '#ca8a04', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}><FiClock /></div>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#ca8a04' }}>{books.filter(b => b.status === 'Borrowed').length}</div><div style={{ fontSize: '0.78rem', color: '#64748b' }}>Borrowed</div></div>
        </div>
      </div>

      {filtered.length === 0 && books.length === 0 ? (
        <div style={{ ...cardStyle, textAlign: 'center', padding: '60px 20px', color: '#94a3b8' }}>
          <FiBook style={{ fontSize: '2.5rem', marginBottom: 12 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>No books in your library</p>
          <p style={{ fontSize: '0.85rem' }}>Click "Add Book" to start building your collection.</p>
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ ...cardStyle, textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>No books match "{search}"</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
          {filtered.map(b => (
            <div key={b.id} style={{ ...cardStyle, padding: '18px 22px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f172a' }}>{b.title}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: 4 }}>by {b.author || '—'}</div>
                  {b.isbn && <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 2 }}>ISBN: {b.isbn}</div>}
                  {b.borrowDate && <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: 2 }}>Borrowed: {b.borrowDate}</div>}
                </div>
                <button onClick={() => save(books.filter(x => x.id !== b.id))} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer' }}><FiTrash2 size={14} /></button>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <span style={{
                  background: b.status === 'Available' ? '#f0fdf4' : '#fefce8',
                  color: b.status === 'Available' ? '#16a34a' : '#ca8a04',
                  padding: '3px 10px', borderRadius: 8, fontSize: '0.72rem', fontWeight: 800
                }}>{b.status}</span>
                <button onClick={() => toggleBorrow(b.id)} style={{
                  background: b.status === 'Available' ? '#eff6ff' : '#f0fdf4',
                  color: b.status === 'Available' ? '#2563eb' : '#16a34a',
                  border: 'none', padding: '4px 12px', borderRadius: 8, fontWeight: 700, fontSize: '0.72rem', cursor: 'pointer'
                }}>
                  {b.status === 'Available' ? 'Borrow' : 'Return'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <div style={modalOverlay} onClick={() => setShowAdd(false)}>
          <div style={modalBox} onClick={e => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 16px 0', fontWeight: 800 }}>Add Book</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input style={inputStyle} placeholder="Book Title" value={newBook.title} onChange={e => setNewBook({ ...newBook, title: e.target.value })} />
              <input style={inputStyle} placeholder="Author" value={newBook.author} onChange={e => setNewBook({ ...newBook, author: e.target.value })} />
              <input style={inputStyle} placeholder="ISBN (optional)" value={newBook.isbn} onChange={e => setNewBook({ ...newBook, isbn: e.target.value })} />
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
                <button onClick={() => setShowAdd(false)} style={{ background: '#f1f5f9', color: '#64748b', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>Cancel</button>
                <button onClick={handleAdd} style={btnPrimary}>Add Book</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
