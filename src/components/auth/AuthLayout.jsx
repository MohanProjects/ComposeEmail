import React from 'react';

const features = [
  'Send bulk emails individually (no CC visible)',
  'Upload contacts from CSV or Excel',
  'Track opens, clicks and conversions',
];

export default function AuthLayout({ children }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        fontFamily: "'DM Sans', sans-serif",
        background: '#f5f6f9',
      }}
    >
      {/* ── LEFT PANEL ── */}
      <div
        style={{
          width: '40%',
          minHeight: '100vh',
          background: '#1a2035',
          display: 'flex',
          flexDirection: 'column',
          padding: '48px 40px',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
        className="auth-left-panel"
      >
        {/* Dot-grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            pointerEvents: 'none',
          }}
        />

        {/* Decorative glows */}
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 280,
            height: 280,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,98,42,0.18) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 100,
            left: -60,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,98,42,0.10) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 56, position: 'relative', zIndex: 1 }}>
          <div
            style={{
              width: 38,
              height: 38,
              background: '#e8622a',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 8L10.89 13.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              color: '#fff',
              letterSpacing: '-0.3px',
            }}
          >
            Nivohra Mail
          </span>
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(28px, 3vw, 40px)',
            color: '#fff',
            lineHeight: 1.2,
            marginBottom: 16,
            position: 'relative',
            zIndex: 1,
          }}
        >
          Send smarter.<br />
          <span style={{ color: '#e8622a', fontStyle: 'italic' }}>Grow faster.</span>
        </h1>

        <p
          style={{
            fontSize: 15,
            color: 'rgba(255,255,255,0.62)',
            lineHeight: 1.65,
            marginBottom: 36,
            position: 'relative',
            zIndex: 1,
          }}
        >
          The email marketing platform built for modern teams.
        </p>

        {/* Feature bullets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 48, position: 'relative', zIndex: 1 }}>
          {features.map((f) => (
            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: 'rgba(232,98,42,0.18)',
                  border: '1.5px solid rgba(232,98,42,0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#e8622a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Email card mockup */}
        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 16,
            padding: '20px 24px',
            backdropFilter: 'blur(8px)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: '#e8622a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M3 8L10.89 13.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Summer Campaign</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>Sent 2 mins ago</div>
            </div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 6 }}>1,248</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 14 }}>contacts reached</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 20, padding: '4px 12px', fontSize: 12, color: '#4ade80', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span>✓</span> Delivered
            </div>
            <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 20, padding: '4px 12px', fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
              42% opened
            </div>
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 32px',
          background: '#fff',
          minHeight: '100vh',
          overflowY: 'auto',
        }}
      >
        <div
          className="animate-fade-up"
          style={{
            width: '100%',
            maxWidth: 420,
          }}
        >
          {children}
        </div>
      </div>

      {/* Mobile: hide left panel */}
      <style>{`
        @media (max-width: 768px) {
          .auth-left-panel { display: none !important; }
        }
      `}</style>
    </div>
  );
}
