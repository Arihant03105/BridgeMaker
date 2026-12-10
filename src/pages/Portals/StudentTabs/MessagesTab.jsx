import React, { useState, useEffect } from 'react';
import { FiSend, FiSearch, FiCheck, FiMoreVertical, FiPaperclip } from 'react-icons/fi';
import api from '../../../services/api';

const DEFAULT_CONVERSATIONS = [
  { id: 1, name: 'TechCorp Recruiter (Ananya)', avatar: '👩‍💼', role: 'Talent Acquisition', unread: 2, lastMsg: 'Your resume looks great! Are you available for a technical discussion this Friday at 3 PM?', time: '10:42 AM', online: true },
  { id: 2, name: 'Dr. R.K. Sharma', avatar: '👨‍🏫', role: 'Academic Advisor', unread: 0, lastMsg: 'Please submit your final semester project proposal by tomorrow evening.', time: 'Yesterday', online: false },
  { id: 3, name: 'BridgeMaker AI Career Assistant', avatar: '🤖', role: 'AI Mentor', unread: 0, lastMsg: 'Your ATS score improved to 88%! Would you like recommendations for missing skills?', time: '2 days ago', online: true }
];

const DEFAULT_CHAT = [
  { sender: 'them', text: 'Hi Rahul, we reviewed your application for the Frontend Developer Intern role.', time: '10:30 AM' },
  { sender: 'me', text: 'Thank you Ananya! I am really excited about this opportunity.', time: '10:35 AM' },
  { sender: 'them', text: 'Your resume looks great! Are you available for a technical discussion this Friday at 3 PM?', time: '10:42 AM' }
];

export default function MessagesTab() {
  const [conversations, setConversations] = useState(DEFAULT_CONVERSATIONS);
  const [activeConv, setActiveConv] = useState(DEFAULT_CONVERSATIONS[0]);
  const [chatHistory, setChatHistory] = useState(DEFAULT_CHAT);
  const [msgInput, setMsgInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      const data = await api.getConversations();
      if (data && data.length > 0) {
        setConversations(data);
        setActiveConv(data[0]);
      }
    } catch (err) {
      console.warn("Using default conversations", err);
    }
  };

  const handleSelectConv = async (conv) => {
    setActiveConv(conv);
    // Clear unread
    setConversations(prev => prev.map(c => c.id === conv.id ? { ...c, unread: 0 } : c));
    setLoading(true);
    try {
      const history = await api.getChatHistory(conv.id);
      if (history && history.length > 0) {
        setChatHistory(history);
      } else {
        setChatHistory([
          { sender: 'them', text: `Hello! Connecting regarding ${conv.role}. How can I assist you today?`, time: '10:00 AM' }
        ]);
      }
    } catch (err) {
      console.warn("Using default history", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!msgInput.trim()) return;

    const newMsg = { sender: 'me', text: msgInput.trim(), time: 'Just now' };
    setChatHistory(prev => [...prev, newMsg]);

    // Update conversation list last message
    setConversations(prev => prev.map(c => c.id === activeConv.id ? { ...c, lastMsg: msgInput.trim(), time: 'Just now' } : c));

    const sentText = msgInput.trim();
    setMsgInput('');

    try {
      await api.sendMessage(activeConv.id, sentText);
      // Simulate reply from AI or Recruiter if AI assistant
      if (activeConv.id === 3) {
        setTimeout(() => {
          setChatHistory(prev => [...prev, {
            sender: 'them',
            text: 'I have analyzed your request! Based on your target profile, I recommend completing the Data Structures and AWS Cloud Practitioner modules in Learning Hub.',
            time: 'Just now'
          }]);
        }, 1200);
      }
    } catch (err) {
      console.warn("Error sending message to API", err);
    }
  };

  const filteredConvs = conversations.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 0, background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', minHeight: 600, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
      {/* Left Conversation List */}
      <div style={{ borderRight: '1px solid #e2e8f0', background: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 16, borderBottom: '1px solid #e2e8f0' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>Messages & Inbox</h3>
          <div style={{ position: 'relative' }}>
            <FiSearch style={{ position: 'absolute', left: 10, top: 10, color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%', padding: '8px 12px 8px 32px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.85rem', outline: 'none' }}
            />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredConvs.map(c => (
            <div
              key={c.id}
              onClick={() => handleSelectConv(c)}
              style={{
                padding: 16, cursor: 'pointer', borderBottom: '1px solid #f1f5f9',
                background: activeConv.id === c.id ? '#eff6ff' : 'transparent',
                display: 'flex', gap: 12, alignItems: 'center', transition: 'all 0.15s'
              }}
            >
              <div style={{ position: 'relative' }}>
                <span style={{ fontSize: '1.8rem' }}>{c.avatar}</span>
                {c.online && <div style={{ position: 'absolute', bottom: 2, right: 0, width: 10, height: 10, borderRadius: '50%', background: '#22c55e', border: '2px solid #fff' }} />}
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem', color: '#0f172a' }}>{c.name}</span>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{c.time}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.lastMsg}</div>
              </div>
              {c.unread > 0 && <span style={{ background: '#3b82f6', color: '#fff', fontSize: '0.7rem', fontWeight: 700, padding: '2px 6px', borderRadius: 10 }}>{c.unread}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Right Chat Area */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Chat Header */}
        <div style={{ padding: '14px 20px', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '1.8rem' }}>{activeConv.avatar}</span>
            <div>
              <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>{activeConv.name}</h4>
              <span style={{ fontSize: '0.75rem', color: activeConv.online ? '#16a34a' : '#64748b' }}>
                {activeConv.online ? '● Online' : 'Offline'} • {activeConv.role}
              </span>
            </div>
          </div>
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: '1.2rem' }}><FiMoreVertical /></button>
        </div>

        {/* Message Thread */}
        <div style={{ flex: 1, padding: 20, overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: 30, color: '#64748b' }}>Loading messages...</div>
          ) : (
            chatHistory.map((m, i) => (
              <div key={i} style={{ alignSelf: m.sender === 'me' ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
                <div style={{
                  padding: '10px 16px', borderRadius: 14, fontSize: '0.88rem', lineHeight: 1.4,
                  background: m.sender === 'me' ? '#3b82f6' : '#fff',
                  color: m.sender === 'me' ? '#fff' : '#1e293b',
                  border: m.sender === 'me' ? 'none' : '1px solid #e2e8f0',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
                }}>
                  {m.text}
                </div>
                <span style={{ fontSize: '0.68rem', color: '#94a3b8', marginTop: 4, display: 'block', textAlign: m.sender === 'me' ? 'right' : 'left' }}>{m.time}</span>
              </div>
            ))
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} style={{ padding: 14, borderTop: '1px solid #e2e8f0', display: 'flex', gap: 10, background: '#fff', alignItems: 'center' }}>
          <button type="button" style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '1.2rem', cursor: 'pointer' }}><FiPaperclip /></button>
          <input
            type="text"
            value={msgInput}
            onChange={e => setMsgInput(e.target.value)}
            placeholder="Type your message..."
            style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.88rem', outline: 'none' }}
          />
          <button type="submit" style={{ background: '#3b82f6', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FiSend /> Send
          </button>
        </form>
      </div>
    </div>
  );
}
