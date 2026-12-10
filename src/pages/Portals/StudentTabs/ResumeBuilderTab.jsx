import React, { useState, useEffect } from 'react';
import { FiDownload, FiSave, FiEdit3, FiPlus, FiTrash2, FiCheckCircle } from 'react-icons/fi';
import api from '../../../services/api';

const TEMPLATES = [
  { id: 1, name: 'Modern Professional', preview: '🎯', font: 'Inter, sans-serif' },
  { id: 2, name: 'Clean Minimal', preview: '📄', font: 'Georgia, serif' },
  { id: 3, name: 'Corporate Classic', preview: '🎨', font: 'Garamond, serif' },
];

export default function ResumeBuilderTab() {
  const [activeTemplate, setActiveTemplate] = useState(1);
  const [downloading, setDownloading] = useState(false);
  const [downloadMsg, setDownloadMsg] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState(false);

  // Editable Form State
  const [fullName, setFullName] = useState('Rahul Sharma');
  const [roleTitle, setRoleTitle] = useState('Frontend & React Developer');
  const [email, setEmail] = useState('rahul.sharma@bridgemaker.edu');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [location, setLocation] = useState('Bengaluru, India');
  const [summary, setSummary] = useState('Passionate Final Year CSE Student proficient in React, JavaScript (ES6+), and UI/UX design. Experienced in building responsive web apps with REST APIs.');
  const [skillsStr, setSkillsStr] = useState('React.js, JavaScript, Tailwind CSS, Node.js, Python, Git, REST APIs, SQL');

  const [experience, setExperience] = useState([
    { role: 'Frontend Developer Intern', company: 'TechCorp India', period: 'June 2024 – Aug 2024', desc: 'Built responsive UI components in React & Tailwind. Reduced page load times by 25%.' },
  ]);

  const [projects, setProjects] = useState([
    { name: 'BridgeMaker Platform', tech: 'React, Vite, Python HTTP Server', desc: 'Full-stack career dashboard connecting students, academicians, and corporate recruiters.' },
    { name: 'ATS Resume Evaluator', tech: 'Python, NLP, React', desc: 'AI-driven tool calculating keyword compatibility scores against job descriptions.' },
  ]);

  useEffect(() => {
    loadResumeData();
  }, []);

  const loadResumeData = async () => {
    try {
      const data = await api.getResume();
      if (data) {
        if (data.fullName) setFullName(data.fullName);
        if (data.roleTitle) setRoleTitle(data.roleTitle);
        if (data.email) setEmail(data.email);
        if (data.phone) setPhone(data.phone);
        if (data.location) setLocation(data.location);
        if (data.summary) setSummary(data.summary);
        if (data.skillsStr) setSkillsStr(data.skillsStr);
        if (data.experience) setExperience(data.experience);
        if (data.projects) setProjects(data.projects);
      }
    } catch (err) {
      console.warn("Using default resume values", err);
    }
  };

  const handleSaveResume = async () => {
    setSaving(true);
    try {
      const resumeData = {
        fullName, roleTitle, email, phone, location, summary, skillsStr, experience, projects
      };
      await api.saveResume(resumeData);
      setSaveMsg(true);
      setTimeout(() => setSaveMsg(false), 3000);
    } catch (err) {
      console.warn("Save failed", err);
    } finally {
      setSaving(false);
    }
  };

  const currentTemplateObj = TEMPLATES.find(t => t.id === activeTemplate);

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadMsg(true);
      setTimeout(() => setDownloadMsg(false), 3500);

      // Trigger printable PDF window
      const printWindow = window.open('', '_blank');
      printWindow.document.write(`
        <html>
          <head>
            <title>${fullName} - Resume</title>
            <style>
              body { font-family: ${currentTemplateObj.font}; padding: 40px; color: #0f172a; max-width: 800px; margin: 0 auto; }
              h1 { font-size: 26px; margin-bottom: 4px; text-align: center; }
              .headline { text-align: center; color: #2563eb; font-weight: 600; margin-bottom: 4px; }
              .contact { text-align: center; color: #64748b; font-size: 13px; margin-bottom: 24px; }
              .section-title { font-size: 14px; font-weight: 800; border-bottom: 2px solid #0f172a; padding-bottom: 4px; margin-top: 18px; margin-bottom: 10px; text-transform: uppercase; }
              p { font-size: 14px; line-height: 1.5; color: #334155; margin: 0; }
              .item-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 14px; }
              .company { font-style: italic; color: #64748b; font-size: 13px; margin-bottom: 4px; }
            </style>
          </head>
          <body>
            <h1>${fullName}</h1>
            <div class="headline">${roleTitle}</div>
            <div class="contact">${email} | ${phone} | ${location}</div>

            <div class="section-title">Professional Summary</div>
            <p>${summary}</p>

            <div class="section-title">Experience</div>
            ${experience.map(exp => `
              <div style="margin-bottom: 12px;">
                <div class="item-header"><span>${exp.role}</span><span>${exp.period}</span></div>
                <div class="company">${exp.company}</div>
                <p>${exp.desc}</p>
              </div>
            `).join('')}

            <div class="section-title">Key Projects</div>
            ${projects.map(p => `
              <div style="margin-bottom: 12px;">
                <div class="item-header"><span>${p.name}</span><span style="font-weight:400; font-style:italic;">${p.tech}</span></div>
                <p>${p.desc}</p>
              </div>
            `).join('')}

            <div class="section-title">Technical Skills</div>
            <p>${skillsStr.split(',').map(s => s.trim()).join(' • ')}</p>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }, 800);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>Real-Time Resume Builder & Preview</h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Edit your details and see your ATS-optimized resume update live</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {saveMsg && (
            <span style={{ fontSize: '0.82rem', color: '#15803d', background: '#dcfce7', padding: '6px 12px', borderRadius: 8, fontWeight: 600 }}>
              ✓ Resume Saved!
            </span>
          )}
          {downloadMsg && (
            <span style={{ fontSize: '0.82rem', color: '#15803d', background: '#dcfce7', padding: '6px 12px', borderRadius: 8, fontWeight: 600 }}>
              ✓ PDF Generated!
            </span>
          )}
          <button
            onClick={handleSaveResume}
            disabled={saving}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', borderRadius: 9, background: '#f1f5f9', color: '#334155', border: '1px solid #cbd5e1', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}
          >
            <FiSave size={15} /> {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            onClick={handleDownload}
            disabled={downloading}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', borderRadius: 9, background: '#4f8ef7', color: '#fff', fontWeight: 600, fontSize: '0.85rem', border: 'none', cursor: 'pointer' }}
          >
            <FiDownload size={15} /> {downloading ? 'Generating PDF...' : 'Export PDF'}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 24, alignItems: 'start' }}>

        {/* Left — Form Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="portal-card" style={{ background: '#fff', padding: 20, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a', marginBottom: 12 }}>Choose Template Style</div>
            <div style={{ display: 'flex', gap: 10 }}>
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTemplate(t.id)}
                  style={{
                    flex: 1, padding: 12, borderRadius: 10, textAlign: 'center', cursor: 'pointer',
                    background: activeTemplate === t.id ? '#eff6ff' : '#f8fafc',
                    border: `2px solid ${activeTemplate === t.id ? '#3b82f6' : '#e2e8f0'}`,
                    color: activeTemplate === t.id ? '#1d4ed8' : '#334155', fontWeight: 700, fontSize: '0.82rem'
                  }}
                >
                  <div style={{ fontSize: '1.4rem', marginBottom: 4 }}>{t.preview}</div>
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="portal-card" style={{ background: '#fff', padding: 20, borderRadius: 14, border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0f172a', marginBottom: 12 }}>Personal & Professional Info</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Full Name</label>
                  <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Role / Headline</label>
                  <input type="text" value={roleTitle} onChange={e => setRoleTitle(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Phone</label>
                  <input type="text" value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Professional Summary</label>
                <textarea rows={3} value={summary} onChange={e => setSummary(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', fontSize: '0.82rem', resize: 'vertical' }} />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: 4 }}>Skills (Comma Separated)</label>
                <input type="text" value={skillsStr} onChange={e => setSkillsStr(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #cbd5e1', fontSize: '0.85rem' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right — Live Resume Preview Pane */}
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0', fontFamily: currentTemplateObj.font, boxShadow: '0 10px 25px rgba(0,0,0,0.06)' }}>
          <div style={{ padding: 32 }}>
            {/* Resume Header */}
            <div style={{ textAlign: 'center', borderBottom: '2px solid #0f172a', paddingBottom: 16, marginBottom: 20 }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', margin: '0 0 4px 0', fontFamily: 'inherit' }}>{fullName || 'Your Name'}</h1>
              <p style={{ fontSize: '0.88rem', fontWeight: 600, color: '#2563eb', margin: '0 0 6px 0' }}>{roleTitle}</p>
              <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>{email} · {phone} · {location}</p>
            </div>

            {/* Summary */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f172a', marginBottom: 6, borderBottom: '1px solid #e2e8f0', paddingBottom: 4 }}>PROFESSIONAL SUMMARY</div>
              <p style={{ fontSize: '0.825rem', color: '#334155', lineHeight: 1.55, margin: 0 }}>
                {summary}
              </p>
            </div>

            {/* Experience */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f172a', marginBottom: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 4 }}>EXPERIENCE</div>
              {experience.map((exp, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0f172a' }}>{exp.role}</span>
                    <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{exp.period}</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#475569', fontStyle: 'italic', marginBottom: 4 }}>{exp.company}</div>
                  <p style={{ fontSize: '0.8rem', color: '#334155', margin: 0, lineHeight: 1.5 }}>{exp.desc}</p>
                </div>
              ))}
            </div>

            {/* Projects */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f172a', marginBottom: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 4 }}>KEY PROJECTS</div>
              {projects.map((p, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.875rem', color: '#0f172a' }}>{p.name}</span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b', fontStyle: 'italic' }}>{p.tech}</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#334155', margin: '4px 0 0 0', lineHeight: 1.5 }}>{p.desc}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f172a', marginBottom: 8, borderBottom: '1px solid #e2e8f0', paddingBottom: 4 }}>TECHNICAL SKILLS</div>
              <p style={{ fontSize: '0.825rem', color: '#334155', margin: 0, lineHeight: 1.8 }}>
                {skillsStr.split(',').map(s => s.trim()).join(' · ')}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
