import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/* ─── SVG illustrations ─── */
const SavedTemplateIcon = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <rect x="10" y="8" width="44" height="52" rx="4" stroke="#d1d5db" strokeWidth="2"/>
    <rect x="16" y="16" width="32" height="6" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="26" width="24" height="4" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="34" width="28" height="4" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="42" width="20" height="4" rx="2" fill="#e5e7eb"/>
    <circle cx="48" cy="50" r="10" fill="#fff" stroke="#e8622a" strokeWidth="2"/>
    <path d="M44 50l3 3 5-5" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const PredesignedIcon = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <rect x="10" y="8" width="52" height="56" rx="4" stroke="#d1d5db" strokeWidth="2"/>
    <rect x="16" y="14" width="40" height="20" rx="2" fill="#e5e7eb"/>
    <rect x="20" y="18" width="12" height="12" rx="1" fill="#cbd5e1"/>
    <path d="M32 22h16M32 26h12" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round"/>
    <rect x="16" y="38" width="18" height="6" rx="2" fill="#e5e7eb"/>
    <rect x="38" y="38" width="14" height="6" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="48" width="36" height="4" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="56" width="28" height="4" rx="2" fill="#e5e7eb"/>
  </svg>
);

const BasicTemplateIcon = () => (
  <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
    <rect x="10" y="8" width="52" height="56" rx="4" stroke="#d1d5db" strokeWidth="2"/>
    <rect x="16" y="14" width="40" height="10" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="28" width="40" height="6" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="38" width="30" height="6" rx="2" fill="#e5e7eb"/>
    <rect x="16" y="48" width="40" height="6" rx="2" fill="#e5e7eb"/>
    <rect x="24" y="58" width="24" height="4" rx="2" fill="#e8622a" opacity="0.3"/>
  </svg>
);

const HtmlIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="4" y="4" width="32" height="32" rx="6" stroke="#e8622a" strokeWidth="1.5"/>
    <path d="M14 15l-5 5 5 5M26 15l5 5-5 5" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 13l-4 14" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const PlainTextIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="6" y="4" width="28" height="32" rx="4" stroke="#e8622a" strokeWidth="1.5"/>
    <path d="M12 13h16M12 19h16M12 25h10" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M28 28l3 4-3 2" stroke="#e8622a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ImportIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <path d="M8 28a7 7 0 01.8-13.9A10 10 0 0128 18a6 6 0 01-1 11.9" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 22v10M16 28l4 4 4-4" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RecentIcon = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
    <rect x="6" y="10" width="28" height="22" rx="3" stroke="#e8622a" strokeWidth="1.5"/>
    <path d="M6 16l14 9 14-9" stroke="#e8622a" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M28 33l4-4" stroke="#e8622a" strokeWidth="1.8" strokeLinecap="round"/>
    <circle cx="32" cy="33" r="4" fill="#fff" stroke="#e8622a" strokeWidth="1.5"/>
    <path d="M32 31v2l1 1" stroke="#e8622a" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const mainOptions = [
  {
    id: 'saved',
    title: 'Saved Templates',
    description: 'Use templates that you\'ve saved previously.',
    icon: <SavedTemplateIcon />,
  },
  {
    id: 'predesigned',
    title: 'Pre-designed Templates',
    description: 'Use our pre-designed templates, personalize the content, and send emails quickly.',
    icon: <PredesignedIcon />,
    highlight: true,
  },
  {
    id: 'basic',
    title: 'Basic Templates',
    description: 'Pick one of our plain and simple layouts and add just text and images to your content.',
    icon: <BasicTemplateIcon />,
  },
];

const editorOptions = [
  { id: 'html', title: 'HTML Code Editor', description: 'Create your campaign content by manually adding HTML codes', icon: <HtmlIcon /> },
  { id: 'plain', title: 'Plain Text Editor', description: 'Create and send a simple email without any image or logo.', icon: <PlainTextIcon /> },
  { id: 'import', title: 'Import/Upload HTML', description: 'Import/upload your HTML and CSS files, and use them for your content.', icon: <ImportIcon /> },
  { id: 'recent', title: 'Recently Sent', description: 'Use the template from a recently sent campaign.', icon: <RecentIcon /> },
];

export default function CreateContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const campaignName = location.state?.campaignName || 'Campaign';
  const [hoveredMain, setHoveredMain] = useState(null);
  const [hoveredEditor, setHoveredEditor] = useState(null);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6f9', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── Breadcrumb ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '10px 32px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => navigate('/campaigns')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: 13, padding: 0 }}>Campaigns</button>
        <span style={{ color: '#d1d5db' }}>›</span>
        <span style={{ color: '#6b7280', fontSize: 13 }}>Email Campaigns</span>
        <span style={{ color: '#d1d5db' }}>›</span>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: 13, padding: 0 }}>{campaignName}</button>
      </div>

      {/* ── Top bar ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '14px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', padding: 0, display: 'flex' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
          </button>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#111827' }}>{campaignName}</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 20, padding: '6px 14px' }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none"><path d="M12 8v4m0 4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10z" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"/></svg>
          </div>
          <span style={{ fontSize: 12, color: '#3b82f6', fontWeight: 500 }}>Bot filter enabled</span>
        </div>
      </div>

      {/* ── Main content ── */}
      <div style={{ maxWidth: 960, margin: '48px auto', padding: '0 24px' }}>

        {/* Section heading */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: '#111827', margin: '0 0 8px', letterSpacing: '-0.3px' }}>
            Choose your content type
          </h2>
          <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>
            Select how you'd like to create the content for this campaign
          </p>
        </div>

        {/* ── Main 3 cards ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
          {mainOptions.map((opt) => {
            const isHovered = hoveredMain === opt.id;
            const handleClick = () => {
              if (opt.id === 'predesigned') {
                navigate('/welcome-templates', { state: { campaignName } });
              } else if (opt.id === 'basic') {
                navigate('/basic-templates-editor', { state: { campaignName } });
              } else {
                navigate('/campaigns', { state: { campaignName } });
              }
            };
            return (
              <div
                key={opt.id}
                onClick={handleClick}
                onMouseEnter={() => setHoveredMain(opt.id)}
                onMouseLeave={() => setHoveredMain(null)}
                style={{
                  background: '#fff',
                  border: `2px solid ${isHovered ? '#e8622a' : opt.highlight ? '#e5e7eb' : '#e5e7eb'}`,
                  borderRadius: 16,
                  padding: '36px 24px 28px',
                  cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'all 0.2s',
                  boxShadow: isHovered ? '0 8px 28px rgba(232,98,42,0.14)' : opt.highlight ? '0 4px 16px rgba(0,0,0,0.06)' : '0 1px 4px rgba(0,0,0,0.04)',
                  transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                }}
              >
                {opt.highlight && (
                  <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: '#e8622a', color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 14px', borderRadius: 20, letterSpacing: '0.5px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                    ⭐ Recommended
                  </div>
                )}

                {/* Illustration container */}
                <div style={{
                  width: 100, height: 100, borderRadius: 16,
                  background: isHovered ? '#fff5f0' : '#f9fafb',
                  border: `1.5px solid ${isHovered ? '#fcd9c8' : '#e5e7eb'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}>
                  {opt.icon}
                </div>

                <div>
                  <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 700, color: isHovered ? '#e8622a' : '#111827', transition: 'color 0.2s' }}>
                    {opt.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>
                    {opt.description}
                  </p>
                </div>

                <div style={{
                  marginTop: 4, width: '100%', padding: '9px',
                  borderRadius: 8, border: `1.5px solid ${isHovered ? '#e8622a' : '#e5e7eb'}`,
                  background: isHovered ? '#e8622a' : 'transparent',
                  color: isHovered ? '#fff' : '#9ca3af',
                  fontSize: 13, fontWeight: 600, textAlign: 'center',
                  transition: 'all 0.2s',
                }}>
                  Select →
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Divider ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
          <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
          <span style={{ fontSize: 13, color: '#9ca3af', fontWeight: 500 }}>or use an editor</span>
          <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
        </div>

        {/* ── Bottom 4 editor options ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {editorOptions.map((opt) => {
            const isHovered = hoveredEditor === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => navigate('/campaigns', { state: { campaignName } })}
                onMouseEnter={() => setHoveredEditor(opt.id)}
                onMouseLeave={() => setHoveredEditor(null)}
                style={{
                  background: '#fff',
                  border: `1.5px solid ${isHovered ? '#fcd9c8' : '#e5e7eb'}`,
                  borderRadius: 14,
                  padding: '24px 16px',
                  cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
                  textAlign: 'center',
                  transition: 'all 0.2s',
                  boxShadow: isHovered ? '0 6px 20px rgba(232,98,42,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
                  transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
                  background: isHovered ? '#fffaf8' : '#fff',
                }}
              >
                <div style={{
                  width: 56, height: 56, borderRadius: 12,
                  background: isHovered ? '#fff5f0' : '#f9fafb',
                  border: `1.5px solid ${isHovered ? '#fcd9c8' : '#f3f4f6'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s',
                }}>
                  {opt.icon}
                </div>
                <div>
                  <h4 style={{ margin: '0 0 6px', fontSize: 13, fontWeight: 700, color: isHovered ? '#e8622a' : '#374151', transition: 'color 0.2s' }}>
                    {opt.title}
                  </h4>
                  <p style={{ margin: 0, fontSize: 11.5, color: '#9ca3af', lineHeight: 1.55 }}>
                    {opt.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Bottom note ── */}
        <p style={{ textAlign: 'center', marginTop: 36, fontSize: 13, color: '#9ca3af' }}>
          🔒 All templates are fully customizable after selection
        </p>
      </div>
    </div>
  );
}
