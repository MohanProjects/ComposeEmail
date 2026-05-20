import React from 'react';

const Spinner = () => (
  <svg
    className="animate-spin-loader"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    style={{ animation: 'spinLoader 1s linear infinite' }}
  >
    <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
    <path d="M12 2a10 10 0 0 1 10 10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export default function AuthButton({
  children,
  onClick,
  loading = false,
  disabled = false,
  variant = 'primary', // 'primary' | 'secondary'
  type = 'button',
  style: extraStyle = {},
}) {
  const isPrimary = variant === 'primary';

  const base = {
    width: '100%',
    padding: '14px 20px',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    transition: 'all 0.2s',
    border: isPrimary ? 'none' : '1.5px solid #e5e7eb',
    opacity: disabled || loading ? 0.75 : 1,
    ...extraStyle,
  };

  const primary = {
    background: '#e8622a',
    color: '#fff',
    boxShadow: '0 2px 8px rgba(232,98,42,0.3)',
  };

  const secondary = {
    background: '#fff',
    color: '#374151',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{ ...base, ...(isPrimary ? primary : secondary) }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          if (isPrimary) {
            e.currentTarget.style.background = '#d4541f';
            e.currentTarget.style.boxShadow = '0 4px 16px rgba(232,98,42,0.4)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          } else {
            e.currentTarget.style.background = '#f9fafb';
          }
        }
      }}
      onMouseLeave={(e) => {
        if (isPrimary) {
          e.currentTarget.style.background = '#e8622a';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(232,98,42,0.3)';
          e.currentTarget.style.transform = 'translateY(0)';
        } else {
          e.currentTarget.style.background = '#fff';
        }
      }}
      onMouseDown={(e) => {
        if (!disabled && !loading) e.currentTarget.style.transform = 'scale(0.98)';
      }}
      onMouseUp={(e) => {
        if (!disabled && !loading) e.currentTarget.style.transform = 'translateY(-1px)';
      }}
    >
      {loading ? <Spinner /> : children}
    </button>
  );
}
