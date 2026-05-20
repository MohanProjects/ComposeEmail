import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/* ── Small modal for each section ── */
function SectionModal({ title, children, onClose }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(17,24,39,0.5)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div style={{ background: '#fff', borderRadius: 16, width: '100%', maxWidth: 480, boxShadow: '0 24px 64px rgba(0,0,0,0.15)', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#111827' }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', padding: 4 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

/* ── Section Row ── */
function SectionRow({ label, description, buttonLabel, buttonFilled, onClick, done, doneValue, children }) {
  return (
    <div style={{
      display: 'flex', gap: 32, padding: '28px 40px',
      borderBottom: '1px solid #f3f4f6', alignItems: 'flex-start',
    }}>
      {/* Left label */}
      <div style={{ width: 120, flexShrink: 0, paddingTop: 2 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '1px', textTransform: 'uppercase' }}>{label}</span>
        {done && (
          <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#22c55e"/>
              <path d="M7 12l4 4 6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontSize: 10, color: '#22c55e', fontWeight: 600 }}>Done</span>
          </div>
        )}
      </div>

      {/* Right content */}
      <div style={{ flex: 1 }}>
        {done && doneValue ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '10px 16px', flex: 1 }}>
              <p style={{ margin: 0, fontSize: 14, color: '#111827', fontWeight: 500 }}>{doneValue}</p>
            </div>
            <button onClick={onClick} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e8622a', fontSize: 13, fontWeight: 500, textDecoration: 'underline' }}>Edit</button>
          </div>
        ) : (
          <>
            <p style={{ margin: '0 0 14px', fontSize: 14, color: '#6b7280', lineHeight: 1.6 }}>{description}</p>
            {children || (
              <button
                onClick={onClick}
                style={{
                  padding: '9px 20px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                  cursor: 'pointer', transition: 'all 0.2s',
                  background: buttonFilled ? '#e8622a' : '#fff',
                  color: buttonFilled ? '#fff' : '#e8622a',
                  border: `1.5px solid ${buttonFilled ? 'transparent' : '#e8622a'}`,
                  boxShadow: buttonFilled ? '0 2px 8px rgba(232,98,42,0.25)' : 'none',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = buttonFilled ? '0 4px 12px rgba(232,98,42,0.35)' : '0 2px 8px rgba(232,98,42,0.15)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = buttonFilled ? '0 2px 8px rgba(232,98,42,0.25)' : 'none'; }}
              >
                {buttonLabel}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function CampaignBuilder() {
  const navigate = useNavigate();
  const location = useLocation();
  const campaignName = location.state?.campaignName || 'Untitled Campaign';
  const createdAt = new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const [editingName, setEditingName] = useState(false);
  const [name, setName] = useState(() => localStorage.getItem('campaign_name') || campaignName);
  const [tempName, setTempName] = useState(name);

  const [modal, setModal] = useState(null); // 'subject' | 'sender' | 'recipient' | 'content'

  const [subject, setSubject] = useState(() => localStorage.getItem('campaign_subject') || '');
  const [previewText, setPreviewText] = useState(() => localStorage.getItem('campaign_preview_text') || '');
  const [senderName, setSenderName] = useState(() => localStorage.getItem('campaign_sender_name') || '');
  const [senderEmail, setSenderEmail] = useState(() => localStorage.getItem('campaign_sender_email') || '');
  const [recipient, setRecipient] = useState(() => localStorage.getItem('campaign_recipient') || '');

  React.useEffect(() => {
    localStorage.setItem('campaign_name', name);
  }, [name]);

  React.useEffect(() => {
    localStorage.setItem('campaign_subject', subject);
  }, [subject]);

  React.useEffect(() => {
    localStorage.setItem('campaign_preview_text', previewText);
  }, [previewText]);

  React.useEffect(() => {
    localStorage.setItem('campaign_sender_name', senderName);
  }, [senderName]);

  React.useEffect(() => {
    localStorage.setItem('campaign_sender_email', senderEmail);
  }, [senderEmail]);

  React.useEffect(() => {
    localStorage.setItem('campaign_recipient', recipient);
  }, [recipient]);

  const allDone = subject && senderName && senderEmail && recipient && localStorage.getItem('campaign_body');

  const [showSendModal, setShowSendModal] = useState(false);

  const handleSendCampaign = () => {
    let contactsCount = 0;
    try {
      const saved = localStorage.getItem('nivohra_contacts');
      contactsCount = saved ? JSON.parse(saved).length : 3; // fallback to 3 sample contacts
    } catch {
      contactsCount = 3;
    }
    alert(`🚀 nivohra Mail: Campaign "${name}" is being sent to ${contactsCount} recipients!`);
    localStorage.removeItem('campaign_body');
    localStorage.removeItem('campaign_subject');
    localStorage.removeItem('campaign_preview_text');
    localStorage.removeItem('campaign_recipient');
    navigate('/campaigns');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6f9', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── Modals ── */}
      {modal === 'subject' && (
        <SectionModal title="Add Subject Line" onClose={() => setModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Subject Line <span style={{ color: '#e8622a' }}>*</span></label>
              <input autoFocus value={subject} onChange={e => setSubject(e.target.value)} placeholder="e.g. Exclusive offer just for you 🎉"
                style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
                onFocus={e => { e.target.style.borderColor = '#e8622a'; e.target.style.boxShadow = '0 0 0 3px rgba(232,98,42,0.15)'; }}
                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Preview Text <span style={{ color: '#9ca3af', fontWeight: 400 }}>(optional)</span></label>
              <input value={previewText} onChange={e => setPreviewText(e.target.value)} placeholder="Short text shown in inbox preview..."
                style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
                onFocus={e => { e.target.style.borderColor = '#e8622a'; e.target.style.boxShadow = '0 0 0 3px rgba(232,98,42,0.15)'; }}
                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <button disabled={!subject.trim()} onClick={() => setModal(null)}
              style={{ marginTop: 6, padding: '12px', borderRadius: 10, border: 'none', background: subject.trim() ? '#e8622a' : '#f3f4f6', color: subject.trim() ? '#fff' : '#9ca3af', fontWeight: 600, fontSize: 14, cursor: subject.trim() ? 'pointer' : 'not-allowed' }}>
              Save Subject
            </button>
          </div>
        </SectionModal>
      )}

      {modal === 'sender' && (
        <SectionModal title="Sender Details" onClose={() => setModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Sender Name <span style={{ color: '#e8622a' }}>*</span></label>
              <input autoFocus value={senderName} onChange={e => setSenderName(e.target.value)} placeholder="e.g. Mohan from Nivohra"
                style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
                onFocus={e => { e.target.style.borderColor = '#e8622a'; e.target.style.boxShadow = '0 0 0 3px rgba(232,98,42,0.15)'; }}
                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 6 }}>Sender Email <span style={{ color: '#e8622a' }}>*</span></label>
              <input type="email" value={senderEmail} onChange={e => setSenderEmail(e.target.value)} placeholder="e.g. hello@nivohra.com"
                style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
                onFocus={e => { e.target.style.borderColor = '#e8622a'; e.target.style.boxShadow = '0 0 0 3px rgba(232,98,42,0.15)'; }}
                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <button disabled={!senderName.trim() || !senderEmail.trim()} onClick={() => setModal(null)}
              style={{ marginTop: 6, padding: '12px', borderRadius: 10, border: 'none', background: (senderName && senderEmail) ? '#e8622a' : '#f3f4f6', color: (senderName && senderEmail) ? '#fff' : '#9ca3af', fontWeight: 600, fontSize: 14, cursor: (senderName && senderEmail) ? 'pointer' : 'not-allowed' }}>
              Save Sender
            </button>
          </div>
        </SectionModal>
      )}

      {modal === 'recipient' && (
        <SectionModal title="Add Recipients" onClose={() => setModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ margin: 0, fontSize: 13, color: '#6b7280' }}>Choose the contact list for this campaign.</p>
            {['All Contacts', 'Imported from Excel', 'Active Subscribers', 'VIP Customers'].map(list => (
              <div key={list} onClick={() => setRecipient(list)}
                style={{ padding: '12px 16px', border: `1.5px solid ${recipient === list ? '#e8622a' : '#e5e7eb'}`, borderRadius: 10, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: recipient === list ? '#fff5f0' : '#fff', transition: 'all 0.15s' }}>
                <span style={{ fontSize: 14, color: '#111827', fontWeight: recipient === list ? 600 : 400 }}>{list}</span>
                {recipient === list && (
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#e8622a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                )}
              </div>
            ))}
            <button disabled={!recipient} onClick={() => setModal(null)}
              style={{ marginTop: 6, padding: '12px', borderRadius: 10, border: 'none', background: recipient ? '#e8622a' : '#f3f4f6', color: recipient ? '#fff' : '#9ca3af', fontWeight: 600, fontSize: 14, cursor: recipient ? 'pointer' : 'not-allowed' }}>
              Confirm Recipients
            </button>
          </div>
        </SectionModal>
      )}

      {/* ── Top breadcrumb bar ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '10px 32px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => navigate('/campaigns')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: 13, padding: 0 }}>Campaigns</button>
        <span style={{ color: '#d1d5db' }}>›</span>
        <span style={{ color: '#6b7280', fontSize: 13 }}>Email Campaigns</span>
        <span style={{ color: '#d1d5db' }}>›</span>
        <span style={{ color: '#111827', fontSize: 13, fontWeight: 500 }}>{name}</span>
      </div>

      {/* ── Campaign header bar ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <button onClick={() => navigate('/campaigns')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', marginTop: 4, padding: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              {editingName ? (
                <input autoFocus value={tempName} onChange={e => setTempName(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { setName(tempName); setEditingName(false); } if (e.key === 'Escape') setEditingName(false); }}
                  onBlur={() => { setName(tempName); setEditingName(false); }}
                  style={{ fontSize: 22, fontWeight: 700, color: '#111827', border: '1.5px solid #e8622a', borderRadius: 8, padding: '2px 10px', outline: 'none', fontFamily: 'inherit' }}
                />
              ) : (
                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#111827' }}>{name}</h1>
              )}
              <button onClick={() => { setTempName(name); setEditingName(true); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 2 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>
                Add to folder
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#9ca3af' }}></div>
              <span style={{ fontSize: 12, color: '#9ca3af' }}>Draft | Created on {createdAt}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 20, padding: '6px 14px' }}>
            <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M12 8v4m0 4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg>
            </div>
            <span style={{ fontSize: 12, color: '#3b82f6', fontWeight: 500 }}>Bot filter enabled</span>
          </div>
          <button style={{ border: '1.5px solid #e5e7eb', background: '#fff', borderRadius: 8, padding: '7px 16px', fontSize: 13, fontWeight: 500, color: '#374151', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            More
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </button>
           {allDone && (
            <button
              onClick={handleSendCampaign}
              style={{ background: '#e8622a', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 8px rgba(232,98,42,0.3)' }}
            >
              Send Campaign →
            </button>
          )}
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ maxWidth: 900, margin: '32px auto', background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', boxShadow: '0 1px 8px rgba(0,0,0,0.05)', overflow: 'hidden' }}>

        <SectionRow
          label="Subject"
          description="Give a suitable subject line to this campaign."
          buttonLabel="Add Subject"
          buttonFilled
          onClick={() => setModal('subject')}
          done={!!subject}
          doneValue={subject}
        />

        <SectionRow
          label="Sender"
          description="Who is sending this email campaign?"
          buttonLabel="Add Sender Details"
          onClick={() => setModal('sender')}
          done={!!(senderName && senderEmail)}
          doneValue={senderName && senderEmail ? `${senderName} <${senderEmail}>` : ''}
        />

        <SectionRow
          label="Recipient"
          description="Choose the contact lists or segments you wish to send your email campaign to."
          buttonLabel="Add Recipients"
          onClick={() => setModal('recipient')}
          done={!!recipient}
          doneValue={recipient}
        />

        {/* Content section */}
        <div style={{ padding: '28px 40px', display: 'flex', gap: 32, alignItems: 'flex-start', borderBottom: '1px solid #f3f4f6' }}>
          <div style={{ width: 120, flexShrink: 0, paddingTop: 2 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', letterSpacing: '1px', textTransform: 'uppercase' }}>Content</span>
            {localStorage.getItem('campaign_body') && (
              <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#22c55e"/>
                  <path d="M7 12l4 4 6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontSize: 10, color: '#22c55e', fontWeight: 600 }}>Done</span>
              </div>
            )}
          </div>
          <div style={{ flex: 1, display: 'flex', gap: 24, alignItems: 'center' }}>
            {localStorage.getItem('campaign_body') ? (
              <>
                <div style={{
                  flex: 1,
                  background: '#f9fafb',
                  border: '1.5px solid #bbf7d0',
                  borderRadius: 10,
                  padding: '12px 18px',
                  fontSize: 13,
                  color: '#374151',
                  maxHeight: 120,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4
                }}>
                  <strong style={{ color: '#111827' }}>Subject: {subject}</strong>
                  <p style={{ margin: 0, color: '#6b7280', fontSize: 12.5, whiteSpace: 'pre-wrap' }}>
                    {localStorage.getItem('campaign_body')}
                  </p>
                </div>
                <button
                  onClick={() => navigate('/create-content', { state: { campaignName: name } })}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e8622a', fontSize: 13, fontWeight: 500, textDecoration: 'underline' }}
                >
                  Edit
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: '100%' }}>
                {/* Email template illustration */}
                <div style={{ width: 120, height: 140, background: '#f8fafc', border: '1.5px solid #e5e7eb', borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: 42, background: 'linear-gradient(135deg, #bfdbfe, #c7d2fe)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="22" height="18" viewBox="0 0 24 20" fill="none">
                      <rect x="2" y="2" width="20" height="16" rx="2" stroke="#60a5fa" strokeWidth="1.5"/>
                      <path d="M6 7h12M6 10h8M6 13h6" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1, padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {[80,65,80,55,70].map((w, i) => (
                      <div key={i} style={{ height: 6, background: '#e5e7eb', borderRadius: 3, width: `${w}%` }} />
                    ))}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 14, color: '#6b7280', textAlign: 'center' }}>Create the content of your campaign.</p>
                <button
                  onClick={() => navigate('/create-content', { state: { campaignName: name } })}
                  style={{ padding: '9px 24px', borderRadius: 8, border: '1.5px solid #e8622a', background: '#fff', color: '#e8622a', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff5f0'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Create Content
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Progress indicator */}
      <div style={{ maxWidth: 900, margin: '0 auto 32px', padding: '0 4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {[{ label: 'Subject', done: !!subject }, { label: 'Sender', done: !!(senderName && senderEmail) }, { label: 'Recipients', done: !!recipient }, { label: 'Content', done: false }].map((step, i) => (
            <React.Fragment key={step.label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: step.done ? '#22c55e' : '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {step.done ? (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  ) : (
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af' }}>{i + 1}</span>
                  )}
                </div>
                <span style={{ fontSize: 12, color: step.done ? '#22c55e' : '#9ca3af', fontWeight: step.done ? 600 : 400 }}>{step.label}</span>
              </div>
              {i < 3 && <div style={{ flex: 1, height: 1, background: step.done ? '#bbf7d0' : '#e5e7eb' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
