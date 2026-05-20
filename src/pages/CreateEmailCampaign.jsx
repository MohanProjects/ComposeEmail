import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const campaignTypes = [
  {
    id: 'regular',
    title: 'Regular Email',
    subtitle: 'Create a regular email campaign to your target audience',
    color: '#e8622a',
    bg: '#fff5f0',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="4" y="10" width="40" height="28" rx="4" stroke="#e8622a" strokeWidth="2"/>
        <path d="M4 17l20 13 20-13" stroke="#e8622a" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    popular: true,
  },
  {
    id: 'automated',
    title: 'Automated Campaign',
    subtitle: 'Send emails automatically based on triggers and user actions',
    color: '#6366f1',
    bg: '#eef2ff',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="18" stroke="#6366f1" strokeWidth="2"/>
        <path d="M24 14v10l6 4" stroke="#6366f1" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    popular: false,
  },
  {
    id: 'ab-test',
    title: 'A/B Test Campaign',
    subtitle: 'Test two versions of your email to find the winner',
    color: '#10b981',
    bg: '#ecfdf5',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="4" y="14" width="16" height="20" rx="3" stroke="#10b981" strokeWidth="2"/>
        <rect x="28" y="14" width="16" height="20" rx="3" stroke="#10b981" strokeWidth="2"/>
        <path d="M20 24h8" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2"/>
        <text x="9" y="28" fontSize="10" fill="#10b981" fontWeight="700">A</text>
        <text x="33" y="28" fontSize="10" fill="#10b981" fontWeight="700">B</text>
      </svg>
    ),
    popular: false,
  },
  {
    id: 'webinar',
    title: 'GoToWebinar',
    subtitle: 'Promote webinars via email campaigns',
    color: '#06b6d4',
    bg: '#ecfeff',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="6" y="12" width="36" height="24" rx="4" stroke="#06b6d4" strokeWidth="2"/>
        <circle cx="24" cy="24" r="7" stroke="#06b6d4" strokeWidth="2"/>
        <path d="M22 21l6 3-6 3v-6z" fill="#06b6d4"/>
      </svg>
    ),
    popular: false,
  },
];

/* ── Campaign Name Modal ── */
function CampaignNameModal({ onClose, onProceed }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleProceed = () => {
    if (!name.trim()) { setError('Campaign name is required.'); return; }
    if (name.trim().length < 3) { setError('Name must be at least 3 characters.'); return; }
    onProceed(name.trim());
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(17,24,39,0.55)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
      animation: 'fadeUp 250ms ease-out',
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 20,
        width: '100%', maxWidth: 500,
        boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
        overflow: 'hidden',
      }}>
        {/* Modal header */}
        <div style={{
          background: 'linear-gradient(135deg, #1a2035 0%, #2d3a5c 100%)',
          padding: '28px 32px',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'rgba(232,98,42,0.2)', border: '1px solid rgba(232,98,42,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8L10.89 13.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#e8622a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                Regular Email Campaign
              </span>
            </div>
            <h2 style={{ color: '#fff', fontSize: 22, fontWeight: 700, margin: 0, fontFamily: "'DM Serif Display', serif", letterSpacing: '-0.3px' }}>
              Name your campaign
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '6px 0 0' }}>
              Give your campaign a clear, descriptive name
            </p>
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8,
            width: 32, height: 32, cursor: 'pointer', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Modal body */}
        <div style={{ padding: '32px 32px 28px' }}>
          <div style={{ marginBottom: 24 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: '#374151', display: 'block', marginBottom: 8 }}>
              Campaign Name <span style={{ color: '#e8622a' }}>*</span>
            </label>
            <input
              autoFocus
              type="text"
              placeholder="e.g. Summer Sale Newsletter — June 2025"
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleProceed()}
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '13px 16px',
                border: `1.5px solid ${error ? '#ef4444' : '#e5e7eb'}`,
                borderRadius: 10, fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
                color: '#111827', outline: 'none',
                boxShadow: error ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none',
                transition: 'all 0.2s',
              }}
              onFocus={e => { e.target.style.borderColor = '#e8622a'; e.target.style.boxShadow = '0 0 0 3px rgba(232,98,42,0.15)'; }}
              onBlur={e => { e.target.style.borderColor = error ? '#ef4444' : '#e5e7eb'; e.target.style.boxShadow = error ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none'; }}
            />
            {error && <p style={{ color: '#ef4444', fontSize: 12, marginTop: 6 }}>{error}</p>}
            <p style={{ color: '#9ca3af', fontSize: 12, marginTop: 6 }}>
              This name is for internal use only — your recipients won't see it.
            </p>
          </div>

          {/* Tips */}
          <div style={{
            background: '#f8fafc', border: '1px solid #e5e7eb',
            borderRadius: 10, padding: '14px 16px', marginBottom: 28,
          }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.4px' }}>
              💡 Naming Tips
            </p>
            {['Include the date or month for easy tracking', 'Describe the goal (e.g. "Promo", "Newsletter", "Onboarding")', 'Keep it under 60 characters'].map((tip, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: i < 2 ? 6 : 0 }}>
                <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#e8622a', marginTop: 5, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: '#6b7280', lineHeight: 1.5 }}>{tip}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={onClose}
              style={{
                flex: 1, padding: '13px', borderRadius: 10,
                border: '1.5px solid #e5e7eb', background: '#fff',
                fontSize: 14, fontWeight: 500, color: '#374151',
                cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              Cancel
            </button>
            <button
              onClick={handleProceed}
              style={{
                flex: 2, padding: '13px',
                background: name.trim().length >= 3 ? '#e8622a' : '#f3f4f6',
                color: name.trim().length >= 3 ? '#fff' : '#9ca3af',
                border: 'none', borderRadius: 10,
                fontSize: 14, fontWeight: 600,
                cursor: name.trim().length >= 3 ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
                boxShadow: name.trim().length >= 3 ? '0 2px 8px rgba(232,98,42,0.3)' : 'none',
              }}
              onMouseEnter={e => { if (name.trim().length >= 3) { e.currentTarget.style.background = '#d4541f'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
              onMouseLeave={e => { e.currentTarget.style.background = name.trim().length >= 3 ? '#e8622a' : '#f3f4f6'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Save and Proceed →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function CreateEmailCampaign() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleContinue = () => {
    if (selected === 'regular') { setShowModal(true); return; }
    if (selected) navigate('/campaigns');
  };

  const handleProceed = (campaignName) => {
    setShowModal(false);
    navigate('/campaign-builder', { state: { campaignName, type: selected } });
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6f9', fontFamily: "'DM Sans', sans-serif" }}>
      {showModal && <CampaignNameModal onClose={() => setShowModal(false)} onProceed={handleProceed} />}

      {/* Breadcrumb */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '14px 32px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4, padding: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
          Campaigns
        </button>
        <span style={{ color: '#d1d5db' }}>›</span>
        <span style={{ color: '#111827', fontSize: 13, fontWeight: 500 }}>Create Email Campaign</span>
      </div>

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, #fff5f0, #ffe4d6)', border: '2px solid rgba(232,98,42,0.15)', marginBottom: 18 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M3 8L10.89 13.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#e8622a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 34, color: '#111827', margin: '0 0 10px', letterSpacing: '-0.5px' }}>
            Email Campaigns
          </h1>
          <p style={{ fontSize: 15, color: '#6b7280', margin: 0 }}>Choose the type of email campaign you want to create</p>
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20, marginBottom: 36 }}>
          {campaignTypes.map((type) => {
            const isSelected = selected === type.id;
            return (
              <div
                key={type.id}
                onClick={() => setSelected(type.id)}
                style={{
                  background: '#fff',
                  border: `2px solid ${isSelected ? type.color : '#e5e7eb'}`,
                  borderRadius: 16, padding: '28px 24px',
                  cursor: 'pointer', position: 'relative',
                  transition: 'all 0.2s',
                  boxShadow: isSelected ? `0 0 0 4px ${type.color}20, 0 4px 16px ${type.color}18` : '0 1px 4px rgba(0,0,0,0.04)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16,
                }}
                onMouseEnter={e => { if (!isSelected) e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'; }}
                onMouseLeave={e => { if (!isSelected) e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)'; }}
              >
                {isSelected && (
                  <div style={{ position: 'absolute', top: 14, right: 14, width: 22, height: 22, borderRadius: '50%', background: type.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
                {type.popular && (
                  <div style={{ position: 'absolute', top: 14, left: 14, background: '#fff5f0', border: '1px solid #fcd9c8', color: '#e8622a', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    ⭐ Most Used
                  </div>
                )}
                <div style={{ width: 140, height: 96, background: type.bg, border: `1.5px solid ${isSelected ? type.color + '60' : '#e5e7eb'}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', transition: 'all 0.2s' }}>
                  <div style={{ position: 'absolute', top: 8, left: 10, display: 'flex', gap: 4 }}>
                    {['#fca5a5','#fde68a','#86efac'].map((c,i) => (
                      <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                  <div style={{ marginTop: 8 }}>{type.icon}</div>
                </div>
                <div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#111827', margin: '0 0 6px' }}>{type.title}</h3>
                  <p style={{ fontSize: 13, color: '#6b7280', margin: 0, lineHeight: 1.55 }}>{type.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: '1.5px solid #e5e7eb', borderRadius: 10, padding: '12px 24px', fontSize: 14, fontWeight: 500, color: '#374151', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
            ← Cancel
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {!selected && <p style={{ fontSize: 13, color: '#9ca3af', margin: 0 }}>Select a campaign type to continue</p>}
            <button
              onClick={handleContinue}
              disabled={!selected}
              style={{
                background: selected ? '#e8622a' : '#f3f4f6', color: selected ? '#fff' : '#9ca3af',
                border: 'none', borderRadius: 10, padding: '12px 32px',
                fontSize: 14, fontWeight: 600, cursor: selected ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s', boxShadow: selected ? '0 2px 8px rgba(232,98,42,0.3)' : 'none',
              }}
              onMouseEnter={e => { if (selected) { e.currentTarget.style.background = '#d4541f'; e.currentTarget.style.transform = 'translateY(-1px)'; }}}
              onMouseLeave={e => { e.currentTarget.style.background = selected ? '#e8622a' : '#f3f4f6'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              Continue →
            </button>
          </div>
        </div>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#9ca3af' }}>
          You can change the campaign type later from settings
        </p>
      </div>
    </div>
  );
}
