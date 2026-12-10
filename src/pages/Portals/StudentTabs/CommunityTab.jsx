import React, { useState, useEffect } from 'react';
import { FiMessageSquare, FiThumbsUp, FiShare2, FiPlus, FiUsers, FiAward, FiX, FiCheck, FiFilter } from 'react-icons/fi';
import api from '../../../services/api';

const DEFAULT_POSTS = [
  { id: 1, author: 'Priya Sharma', role: 'Final Year CSE', avatar: '👩‍💻', time: '2 hours ago', title: 'How to prepare for System Design interviews at top tech companies?', content: 'Hey everyone! I have an upcoming interview next week. What are the key topics and best resources for Low-Level and High-Level Design?', likes: 24, replies: 12, tags: ['Interview Prep', 'System Design'], liked: false },
  { id: 2, author: 'Aman Verma', role: 'AI Enthusiast', avatar: '👨‍🔬', time: '5 hours ago', title: 'Building a RAG application with LangChain & OpenAI', content: 'Just published a project guide on building a custom knowledge base Q&A bot. Check out the GitHub repo and share feedback!', likes: 45, replies: 19, tags: ['Machine Learning', 'Projects'], liked: false },
  { id: 3, author: 'Rohan Mehta', role: 'UI/UX Designer', avatar: '🎨', time: '1 day ago', title: 'Best practices for design systems in 2026', content: 'Creating cohesive component libraries with Tailwind and Figma tokens. Let’s discuss token naming conventions!', likes: 18, replies: 7, tags: ['Design', 'Frontend'], liked: false }
];

const DEFAULT_GROUPS = [
  { id: 1, name: 'Web Dev Innovators', members: '1.2k', topic: 'Frontend & Fullstack', icon: '💻', joined: false },
  { id: 2, name: 'AI & Data Science Hub', members: '2.4k', topic: 'ML / DL / PyTorch', icon: '🤖', joined: false },
  { id: 3, name: 'Competitive Coding Club', members: '850', topic: 'DSA & LeetCode', icon: '⚡', joined: false },
];

export default function CommunityTab() {
  const [posts, setPosts] = useState(DEFAULT_POSTS);
  const [groups, setGroups] = useState(DEFAULT_GROUPS);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', tags: 'Interview Prep' });
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadCommunityData();
  }, []);

  const loadCommunityData = async () => {
    setLoading(true);
    try {
      const [fetchedPosts, fetchedGroups] = await Promise.all([
        api.getCommunityPosts(),
        api.getCommunityGroups()
      ]);
      if (fetchedPosts && fetchedPosts.length > 0) setPosts(fetchedPosts);
      if (fetchedGroups && fetchedGroups.length > 0) setGroups(fetchedGroups);
    } catch (err) {
      console.warn("Using fallback community data", err);
    } finally {
      setLoading(false);
    }
  };

  const showToastMsg = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLike = async (postId) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = p.liked;
        return {
          ...p,
          liked: !isLiked,
          likes: isLiked ? p.likes - 1 : p.likes + 1
        };
      }
      return p;
    }));
    await api.likeCommunityPost(postId);
  };

  const handleJoinGroup = async (groupId) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId) {
        const isJoined = g.joined;
        return { ...g, joined: !isJoined };
      }
      return g;
    }));
    const group = groups.find(g => g.id === groupId);
    showToastMsg(group?.joined ? `Left group: ${group.name}` : `Successfully joined ${group?.name}!`);
    await api.joinCommunityGroup(groupId);
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.content) return;
    setSubmitting(true);
    try {
      const newPostObj = {
        title: formData.title,
        content: formData.content,
        author: 'Rahul Sharma (You)',
        role: 'B.Tech CS Student',
        avatar: '🎓',
        tags: [formData.tags]
      };

      const res = await api.createCommunityPost(newPostObj);
      const created = res.post || { id: Date.now(), ...newPostObj, likes: 0, replies: 0, time: 'Just now', liked: false };
      
      setPosts([created, ...posts]);
      setShowModal(false);
      setFormData({ title: '', content: '', tags: 'Interview Prep' });
      showToastMsg('🎉 Discussion post created successfully!');
    } catch (err) {
      showToastMsg('Failed to post discussion.');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredPosts = activeTag === 'All'
    ? posts
    : posts.filter(p => p.tags && p.tags.includes(activeTag));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'relative' }}>
      {/* Toast Notification */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, background: '#0f172a', color: '#fff',
          padding: '12px 20px', borderRadius: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          display: 'flex', alignItems: 'center', gap: 10, zIndex: 1000, fontWeight: 500, fontSize: '0.9rem'
        }}>
          <FiCheck style={{ color: '#10b981' }} /> {toast}
        </div>
      )}

      {/* Header Banner */}
      <div style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', padding: '24px 32px', borderRadius: 16, color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 20px rgba(49,46,129,0.2)' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, margin: 0 }}>🌐 Student Community Hub</h2>
          <p style={{ margin: '6px 0 0 0', opacity: 0.85, fontSize: '0.9rem' }}>Connect with 10,000+ peers, share knowledge, and collaborate on projects</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 10, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.2s' }}>
          <FiPlus /> New Post
        </button>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: 24 }}>
        {/* Left Column: Feed */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              <FiFilter /> Filter:
            </span>
            {['All', 'Interview Prep', 'Machine Learning', 'Projects', 'Design', 'System Design'].map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                style={{
                  padding: '6px 14px', borderRadius: 20, fontSize: '0.8rem', fontWeight: 600, border: 'none', cursor: 'pointer',
                  background: activeTag === tag ? '#4f8ef7' : '#f1f5f9',
                  color: activeTag === tag ? '#fff' : '#64748b',
                  transition: 'all 0.2s'
                }}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Posts Feed */}
          {loading ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>Loading community discussions...</div>
          ) : filteredPosts.length === 0 ? (
            <div style={{ background: '#fff', borderRadius: 14, padding: 30, textAlign: 'center', color: '#64748b', border: '1px dashed #cbd5e1' }}>
              No discussions found for "{activeTag}". Be the first to start a conversation!
            </div>
          ) : (
            filteredPosts.map(post => (
              <div key={post.id} style={{ background: '#fff', borderRadius: 14, padding: 20, border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: '1.5rem', background: '#f1f5f9', width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{post.avatar || '👤'}</span>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, color: '#0f172a' }}>{post.author}</h4>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{post.role} • {post.time}</span>
                    </div>
                  </div>
                </div>

                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: 600, color: '#1e293b' }}>{post.title}</h3>
                <p style={{ margin: '0 0 16px 0', color: '#475569', fontSize: '0.9rem', lineHeight: 1.5 }}>{post.content}</p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {post.tags && post.tags.map(t => (
                      <span key={t} style={{ background: '#eff6ff', color: '#2563eb', padding: '2px 10px', borderRadius: 12, fontSize: '0.72rem', fontWeight: 600 }}>#{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 16, color: '#64748b', fontSize: '0.85rem' }}>
                    <button 
                      onClick={() => handleLike(post.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: post.liked ? '#2563eb' : '#64748b', fontWeight: post.liked ? 700 : 400, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <FiThumbsUp style={{ fill: post.liked ? '#2563eb' : 'none' }} /> {post.likes}
                    </button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <FiMessageSquare /> {post.replies || 0}
                    </button>
                    <button onClick={() => showToastMsg('Link copied to clipboard!')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <FiShare2 />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Column: Groups & Leaderboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Groups */}
          <div style={{ background: '#fff', padding: 20, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiUsers style={{ color: '#4f8ef7' }} /> Recommended Groups
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {groups.map(g => (
                <div key={g.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 10, background: '#f8fafc', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: '1.2rem' }}>{g.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1e293b' }}>{g.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{g.members} members</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleJoinGroup(g.id)}
                    style={{ 
                      background: g.joined ? '#ecfdf5' : '#eff6ff', 
                      color: g.joined ? '#059669' : '#2563eb', 
                      border: 'none', padding: '4px 10px', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' 
                    }}>
                    {g.joined ? 'Joined ✓' : 'Join'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Top Contributors */}
          <div style={{ background: '#fff', padding: 20, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: 700, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 8 }}>
              <FiAward style={{ color: '#eab308' }} /> Top Contributors
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { name: 'Arjun Das', pts: '2,450 pts', badge: '🥇 Top Helper' },
                { name: 'Neha Gupta', pts: '1,890 pts', badge: '🥈 Mentor' },
                { name: 'Karan Sen', pts: '1,420 pts', badge: '🥉 Innovator' }
              ].map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 8, borderBottom: i < 2 ? '1px solid #f1f5f9' : 'none' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1e293b' }}>{c.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{c.badge}</div>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: '#16a34a' }}>{c.pts}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Post Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(15, 23, 42, 0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 16
        }}>
          <div style={{
            background: '#fff', borderRadius: 16, width: '100%', maxWidth: 540, padding: 28,
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700, color: '#0f172a' }}>Create Community Post</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', fontSize: '1.2rem' }}>
                <FiX />
              </button>
            </div>

            <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>Post Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. How to prepare for System Design?"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>Category / Tag</label>
                <select
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', background: '#fff' }}
                >
                  <option value="Interview Prep">Interview Prep</option>
                  <option value="Machine Learning">Machine Learning</option>
                  <option value="Projects">Projects</option>
                  <option value="Design">Design</option>
                  <option value="System Design">System Design</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: '#334155', marginBottom: 6 }}>Content / Discussion Details *</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Share your thoughts, ask questions, or provide guide details..."
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #cbd5e1', fontSize: '0.9rem', outline: 'none', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 10 }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: '10px 18px', borderRadius: 8, border: '1px solid #cbd5e1', background: '#fff', color: '#64748b', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{ padding: '10px 22px', borderRadius: 8, border: 'none', background: '#6366f1', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
                >
                  {submitting ? 'Publishing...' : 'Publish Post'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
