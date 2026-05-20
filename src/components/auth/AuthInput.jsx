import React from 'react';

/* ─────────── AuthInput ─────────── */
export default function AuthInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  icon,
  rightElement,
  id,
  autoComplete,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label
          htmlFor={id}
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: '#374151',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {label}
        </label>
      )}

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && (
          <div
            style={{
              position: 'absolute',
              left: 14,
              color: '#9ca3af',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            {icon}
          </div>
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          style={{
            width: '100%',
            padding: icon ? '13px 44px 13px 42px' : '13px 44px 13px 16px',
            border: `1.5px solid ${error ? '#ef4444' : '#e5e7eb'}`,
            borderRadius: 10,
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
            color: '#111827',
            background: '#fff',
            outline: 'none',
            boxSizing: 'border-box',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxShadow: error ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = error ? '#ef4444' : '#e8622a';
            e.target.style.boxShadow = error
              ? '0 0 0 3px rgba(239,68,68,0.12)'
              : '0 0 0 3px rgba(232,98,42,0.15)';
          }}
          onBlurCapture={(e) => {
            e.target.style.borderColor = error ? '#ef4444' : '#e5e7eb';
            e.target.style.boxShadow = error ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none';
            if (onBlur) onBlur(e);
          }}
        />

        {rightElement && (
          <div
            style={{
              position: 'absolute',
              right: 14,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {rightElement}
          </div>
        )}
      </div>

      {error && (
        <span style={{ fontSize: 12, color: '#ef4444', fontFamily: "'DM Sans', sans-serif" }}>
          {error}
        </span>
      )}
    </div>
  );
}
