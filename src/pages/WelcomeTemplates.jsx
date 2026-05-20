import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const templates = [
  {
    id: 'product',
    name: 'Welcome product',
    image: '/templates/welcome_product.png',
  },
  {
    id: 'health',
    name: 'Welcome Health',
    image: '/templates/welcome_health.png',
  },
  {
    id: 'travel',
    name: 'Welcome Travel',
    image: '/templates/welcome_travel.png',
  },
  {
    id: 'nutrition',
    name: 'Welcome Nutrition',
    image: '/templates/welcome_nutrition.png',
  },
];

export default function WelcomeTemplates() {
  const navigate = useNavigate();
  const location = useLocation();
  const campaignName = location.state?.campaignName || 'Mohan';
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleSelectTemplate = (templateName) => {
    // Prototyping action: Show feedback and return to campaigns list
    alert(`Success! "${templateName}" template selected for campaign: ${campaignName}`);
    navigate('/campaigns');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f5f6f9', fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── Breadcrumb Bar ── */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e5e7eb', padding: '12px 32px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <button onClick={() => navigate('/campaigns')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280', fontSize: 13, padding: 0 }}>Campaigns</button>
        <span style={{ color: '#d1d5db' }}>›</span>
        <span style={{ color: '#6b7280', fontSize: 13 }}>Email Campaigns</span>
        <span style={{ color: '#d1d5db' }}>›</span>
        <span style={{ color: '#111827', fontSize: 13, fontWeight: 500 }}>{campaignName}</span>
      </div>

      {/* ── Title Section ── */}
      <div style={{ padding: '24px 32px 0px 32px' }}>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: '#1a2035', margin: 0 }}>
          Welcome
        </h1>
      </div>

      {/* ── Templates Grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, padding: '24px 32px' }}>
        {templates.map((tpl) => {
          const isHovered = hoveredCard === tpl.id;
          return (
            <div
              key={tpl.id}
              onMouseEnter={() => setHoveredCard(tpl.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleSelectTemplate(tpl.name)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              {/* Image Card Container */}
              <div style={{
                width: '100%',
                aspectRatio: '0.85',
                background: '#fff',
                border: `1.5px solid ${isHovered ? '#e8622a' : '#e5e7eb'}`,
                borderRadius: 12,
                overflow: 'hidden',
                boxShadow: isHovered ? '0 12px 24px rgba(232,98,42,0.12)' : '0 2px 8px rgba(0,0,0,0.04)',
                transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}>
                {/* Background overlay on hover */}
                {isHovered && (
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(26,32,53,0.4)',
                    backdropFilter: 'blur(2px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10,
                  }}>
                    <button style={{
                      background: '#e8622a',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 24,
                      padding: '10px 24px',
                      fontSize: 13,
                      fontWeight: 600,
                      boxShadow: '0 4px 12px rgba(232,98,42,0.4)',
                      cursor: 'pointer',
                    }}>
                      Select Template
                    </button>
                  </div>
                )}
                {/* Template Preview Image */}
                <img
                  src={tpl.image}
                  alt={tpl.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>

              {/* Title under card */}
              <span style={{
                marginTop: 14,
                fontSize: 14,
                fontWeight: 600,
                color: isHovered ? '#e8622a' : '#1a2035',
                transition: 'color 0.2s',
              }}>
                {tpl.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Show More Button ── */}
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12, paddingBottom: 48 }}>
        <button
          style={{
            background: 'none',
            border: '1.5px solid #2563eb',
            color: '#2563eb',
            borderRadius: 24,
            padding: '10px 36px',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#eff6ff';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          Show more
        </button>
      </div>

    </div>
  );
}
