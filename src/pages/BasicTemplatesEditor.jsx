import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BasicTemplatesEditor() {
  const navigate = useNavigate();

  // ── Load state from localStorage ──
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem('nivohra_contacts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [subject, setSubject] = useState(() => localStorage.getItem('campaign_subject') || '');
  const [body, setBody] = useState(() => localStorage.getItem('campaign_body') || 'Hi {{first_name}},\n\nWe are excited to share some updates with you!\n\nBest regards,\n{{sender_name}}');
  const [name, setName] = useState(() => localStorage.getItem('campaign_name') || 'Mohan');
  const [senderName, setSenderName] = useState(() => localStorage.getItem('campaign_sender_name') || 'Mohan Munigadapa');
  const [senderEmail, setSenderEmail] = useState(() => localStorage.getItem('campaign_sender_email') || 'mohanmunigadapa1218@gmail.com');
  const [recipientListName, setRecipientListName] = useState(() => localStorage.getItem('campaign_recipient') || 'Imported Contacts');
  const [tags, setTags] = useState('Create and Edit Snippets');
  const [owner, setOwner] = useState('Mohan Munigadapa (You)');

  // ── Loaded configurations on mount ──
  useEffect(() => {
    // Only fetch contacts here if needed, but we already set it in lazy initializer
  }, []);

  // Save body to localStorage as they edit
  useEffect(() => {
    if (body) {
      localStorage.setItem('campaign_body', body);
    }
  }, [body]);

  // Save subject to localStorage
  useEffect(() => {
    localStorage.setItem('campaign_subject', subject);
  }, [subject]);

  // Save campaign name to localStorage
  useEffect(() => {
    if (name) {
      localStorage.setItem('campaign_name', name);
    }
  }, [name]);

  // ── Pagination for previews ──
  const [previewIndex, setPreviewIndex] = useState(0);

  // Fallback contact list if none imported
  const sampleContacts = [
    { first_name: 'John', last_name: 'Doe', email: 'john.doe@example.com', company: 'Google' },
    { first_name: 'Jane', last_name: 'Smith', email: 'jane.smith@example.com', company: 'Apple' },
    { first_name: 'Alex', last_name: 'Jones', email: 'alex.jones@example.com', company: 'Microsoft' },
  ];

  const activeContacts = contacts.length > 0 ? contacts : sampleContacts;
  const currentContact = activeContacts[previewIndex] || activeContacts[0];

  // ── Dynamic Merge Tags detection ──
  // Extract key columns from active contacts to provide as merge tag selectors
  const mergeTags = Object.keys(currentContact).filter(key => typeof currentContact[key] === 'string' || typeof currentContact[key] === 'number');
  // Always ensure some common fallback tags
  if (!mergeTags.includes('first_name')) mergeTags.push('first_name');
  if (!mergeTags.includes('email')) mergeTags.push('email');

  // Add campaign-wide tags
  const campaignTags = ['sender_name', 'sender_email', 'campaign_name'];

  // Ref pointers to insert merge tags at cursor position
  const bodyRef = useRef(null);
  const subjectRef = useRef(null);
  const [activeInput, setActiveInput] = useState('body'); // 'subject' | 'body'

  const insertMergeTag = (tag) => {
    const tagPlaceholder = `{{${tag}}}`;
    if (activeInput === 'subject') {
      const start = subjectRef.current.selectionStart;
      const end = subjectRef.current.selectionEnd;
      const newSubject = subject.substring(0, start) + tagPlaceholder + subject.substring(end);
      setSubject(newSubject);
      setTimeout(() => {
        subjectRef.current.focus();
        subjectRef.current.setSelectionRange(start + tagPlaceholder.length, start + tagPlaceholder.length);
      }, 0);
    } else {
      const start = bodyRef.current.selectionStart;
      const end = bodyRef.current.selectionEnd;
      const newBody = body.substring(0, start) + tagPlaceholder + body.substring(end);
      setBody(newBody);
      setTimeout(() => {
        bodyRef.current.focus();
        bodyRef.current.setSelectionRange(start + tagPlaceholder.length, start + tagPlaceholder.length);
      }, 0);
    }
  };

  // ── Resolve merge tags in text ──
  const resolveMergeTags = (text) => {
    if (!text) return '';
    let resolved = text;

    // Find keys dynamically
    const emailKey = Object.keys(currentContact).find(k => k.toLowerCase().includes('email') || k.toLowerCase().includes('mail')) || 'email';
    const firstNameKey = Object.keys(currentContact).find(k => k.toLowerCase().includes('first') || k.toLowerCase().includes('name')) || 'first_name';
    const lastNameKey = Object.keys(currentContact).find(k => k.toLowerCase().includes('last')) || 'last_name';
    const companyKey = Object.keys(currentContact).find(k => k.toLowerCase().includes('company') || k.toLowerCase().includes('org')) || 'company';

    // Replace exact column names
    Object.keys(currentContact).forEach(key => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      resolved = resolved.replace(regex, currentContact[key]);
    });

    // Replace common tag aliases
    resolved = resolved.replace(/{{email}}/gi, currentContact[emailKey] || 'recipient@domain.com');
    resolved = resolved.replace(/{{first_name}}/gi, currentContact[firstNameKey] || 'Subscriber');
    resolved = resolved.replace(/{{last_name}}/gi, currentContact[lastNameKey] || '');
    resolved = resolved.replace(/{{company}}/gi, currentContact[companyKey] || 'your company');

    // Replace campaign wide tags
    resolved = resolved.replace(/{{sender_name}}/gi, senderName);
    resolved = resolved.replace(/{{sender_email}}/gi, senderEmail);
    resolved = resolved.replace(/{{campaign_name}}/gi, name);

    return resolved;
  };

  const handleSave = () => {
    alert(`Template saved for campaign "${name}". It is ready to send to ${activeContacts.length} recipient(s)!`);
    navigate('/campaign-builder');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#18181b', // matching dark dashboard/editor theme
      color: '#f4f4f5',
      fontFamily: "'DM Sans', sans-serif",
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* ── Header ── */}
      <div style={{
        background: '#27272a',
        padding: '16px 32px',
        borderBottom: '1px solid #3f3f46',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#a1a1aa', display: 'flex' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#ffffff' }}>New Template</h1>
          <span style={{ fontSize: 12, color: '#e8622a', background: 'rgba(232,98,42,0.15)', padding: '2px 8px', borderRadius: 12, border: '1px solid rgba(232,98,42,0.3)', fontWeight: 600 }}>
            {contacts.length > 0 ? `${contacts.length} Contacts Imported` : 'Sample Data Mode'}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: '#27272a',
              color: '#d4d4d8',
              border: '1.5px solid #52525b',
              borderRadius: 8,
              padding: '8px 20px',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#3f3f46'}
            onMouseLeave={e => e.currentTarget.style.background = '#27272a'}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              background: '#facc15', // premium bright yellow matching screenshot
              color: '#18181b',
              border: 'none',
              borderRadius: 8,
              padding: '8px 24px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'transform 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Save
          </button>
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: 32,
        padding: '32px',
        maxWidth: 1500,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
        flex: 1,
      }}>

        {/* ── Left Column: Email Template Form ── */}
        <div style={{
          background: '#242427',
          borderRadius: 12,
          border: '1px solid #3f3f46',
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}>
          {/* Section Title */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #3f3f46', paddingBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#ffffff' }}>Email Template</h2>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <path d="M22 6l-10 7L2 6"/>
            </svg>
          </div>

          {/* Merge Tags Helper Bar */}
          <div style={{
            background: '#1c1c1f',
            border: '1px dashed #e8622a',
            borderRadius: 8,
            padding: '12px 16px',
          }}>
            <p style={{ margin: '0 0 8px 0', fontSize: 12, fontWeight: 600, color: '#e8622a' }}>
              💡 Click dynamic merge tags below to insert at cursor:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {mergeTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => insertMergeTag(tag)}
                  style={{
                    background: '#242427',
                    border: '1px solid #52525b',
                    borderRadius: 6,
                    padding: '4px 10px',
                    fontSize: 12,
                    color: '#f4f4f5',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#e8622a'; e.currentTarget.style.color = '#e8622a'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#52525b'; e.currentTarget.style.color = '#f4f4f5'; }}
                >
                  &#123;&#123;{tag}&#125;&#125;
                </button>
              ))}
              {campaignTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => insertMergeTag(tag)}
                  style={{
                    background: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: 6,
                    padding: '4px 10px',
                    fontSize: 12,
                    color: '#93c5fd',
                    cursor: 'pointer',
                  }}
                >
                  &#123;&#123;{tag}&#125;&#125;
                </button>
              ))}
            </div>
          </div>

          {/* Name Field */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Name:</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              style={{
                width: '100%', boxSizing: 'border-box',
                background: '#18181b', border: '1px solid #52525b',
                borderRadius: 8, padding: '10px 14px', fontSize: 14, color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          {/* Folder & Tags Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Folder:</label>
              <button style={{
                background: '#333336', border: '1px solid #52525b', borderRadius: 8,
                padding: '9px 18px', color: '#f4f4f5', fontSize: 13, fontWeight: 500,
                cursor: 'pointer', display: 'block', width: 'fit-content',
              }}>
                Browse
              </button>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Tags:</label>
              <select
                value={tags}
                onChange={e => setTags(e.target.value)}
                style={{
                  width: '100%', boxSizing: 'border-box',
                  background: '#18181b', border: '1px solid #52525b',
                  borderRadius: 8, padding: '10px 12px', fontSize: 13, color: '#ffffff',
                  outline: 'none', cursor: 'pointer',
                }}
              >
                <option>Create and Edit Snippets</option>
                <option>Marketing</option>
                <option>Sales</option>
              </select>
            </div>
          </div>

          {/* Owner */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Owner:</label>
            <select
              value={owner}
              onChange={e => setOwner(e.target.value)}
              style={{
                width: '100%', boxSizing: 'border-box',
                background: '#18181b', border: '1px solid #52525b',
                borderRadius: 8, padding: '10px 12px', fontSize: 13, color: '#ffffff',
                outline: 'none', cursor: 'pointer',
              }}
            >
              <option>Mohan Munigadapa (You)</option>
              <option>Nivohra Mail Admin</option>
            </select>
          </div>

          {/* Subject */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Subject:</label>
            <input
              ref={subjectRef}
              onFocus={() => setActiveInput('subject')}
              type="text"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              style={{
                width: '100%', boxSizing: 'border-box',
                background: '#18181b', border: '1px solid #52525b',
                borderRadius: 8, padding: '10px 14px', fontSize: 14, color: '#ffffff',
                outline: 'none',
              }}
            />
          </div>

          {/* Body */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#a1a1aa', marginBottom: 8 }}>Body:</label>
            <textarea
              ref={bodyRef}
              onFocus={() => setActiveInput('body')}
              value={body}
              onChange={e => setBody(e.target.value)}
              placeholder="Start typing your email body here..."
              style={{
                width: '100%', boxSizing: 'border-box', flex: 1, minHeight: 280,
                background: '#18181b', border: '1px solid #52525b',
                borderRadius: 8, padding: '14px', fontSize: 14, color: '#ffffff',
                outline: 'none', fontFamily: 'inherit', resize: 'vertical',
                lineHeight: 1.5,
              }}
            />
          </div>
        </div>

        {/* ── Right Column: Template Preview ── */}
        <div style={{
          background: '#242427',
          borderRadius: 12,
          border: '1px solid #3f3f46',
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
        }}>
          {/* Section Title */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #3f3f46', paddingBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#ffffff' }}>Template Preview</h2>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a1a1aa" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>

          {/* Contact Carousel Pagination */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: '#1c1c1f',
            borderRadius: 8,
            padding: '10px 16px',
            border: '1px solid #3f3f46',
          }}>
            <button
              disabled={previewIndex === 0}
              onClick={() => setPreviewIndex(prev => prev - 1)}
              style={{
                background: 'none', border: 'none', color: previewIndex === 0 ? '#52525b' : '#e8622a',
                cursor: previewIndex === 0 ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 700,
              }}
            >
              ◀ Previous
            </button>
            <span style={{ fontSize: 12, color: '#a1a1aa' }}>
              Previewing Contact <strong>{previewIndex + 1}</strong> of <strong>{activeContacts.length}</strong>
            </span>
            <button
              disabled={previewIndex >= activeContacts.length - 1}
              onClick={() => setPreviewIndex(prev => prev + 1)}
              style={{
                background: 'none', border: 'none', color: previewIndex >= activeContacts.length - 1 ? '#52525b' : '#e8622a',
                cursor: previewIndex >= activeContacts.length - 1 ? 'not-allowed' : 'pointer', fontSize: 13, fontWeight: 700,
              }}
            >
              Next ▶
            </button>
          </div>

          <p style={{ margin: 0, fontSize: 13, color: '#a1a1aa', lineHeight: 1.6 }}>
            This is a resolved preview. Merge tags like <code>&#123;&#123;first_name&#125;&#125;</code> resolve dynamically per recipient.
          </p>

          {/* Email Preview Box */}
          <div style={{
            background: '#18181b',
            border: '1px solid #3f3f46',
            borderRadius: 8,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            minHeight: 220,
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
          }}>
            <p style={{ margin: 0, fontSize: 13, color: '#ffffff', fontWeight: 600 }}>
              From: <span style={{ fontWeight: 400, color: '#a1a1aa' }}>{senderName} &lt;{senderEmail}&gt;</span>
            </p>
            <p style={{ margin: 0, fontSize: 13, color: '#ffffff', fontWeight: 600 }}>
              To: <span style={{ fontWeight: 400, color: '#a1a1aa' }}>
                {activeContacts.map(c => {
                  const emailKey = Object.keys(c).find(k => k.toLowerCase().includes('email') || k.toLowerCase().includes('mail')) || 'email';
                  const nameKey = Object.keys(c).find(k => k.toLowerCase().includes('first') || k.toLowerCase().includes('name')) || 'first_name';
                  return `${c[nameKey] || 'Subscriber'} <${c[emailKey] || 'recipient@domain.com'}>`;
                }).join(', ')}
              </span>
            </p>
            <p style={{ margin: 0, fontSize: 13, color: '#ffffff', fontWeight: 600 }}>
              Subject: <span style={{ fontWeight: 400, color: '#e8622a' }}>{resolveMergeTags(subject) || '(No subject)'}</span>
            </p>
            <div style={{
              height: 1, background: '#3f3f46', margin: '8px 0',
            }} />
            <div style={{
              fontSize: 13, color: '#e4e4e7', whiteSpace: 'pre-wrap', lineHeight: 1.6, flex: 1,
            }}>
              {resolveMergeTags(body) || '(Empty body)'}
            </div>
            <div style={{ fontSize: 12, color: '#a1a1aa', marginTop: 16 }}>
              --<br />
              {senderName}
            </div>
          </div>

          {/* Send Test Email button */}
          <div style={{ marginTop: 8 }}>
            <button style={{
              background: '#facc15', // matching screenshot yellow
              color: '#18181b',
              border: 'none',
              borderRadius: 8,
              padding: '11px 24px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'transform 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Send Test Email to Me
            </button>
            <p style={{ margin: '10px 0 0 0', fontSize: 11, color: '#71717a' }}>
              Tests will deliver from your default mailbox to <span style={{ color: '#a1a1aa' }}>{senderEmail}</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
