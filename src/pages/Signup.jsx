import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import AuthButton from '../components/auth/AuthButton';
import { useAuth } from '../hooks/useAuth';

const EyeIcon = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getStrength(pass) {
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/\d/.test(pass)) score++;
  if (/[^a-zA-Z0-9]/.test(pass)) score++;
  return score;
}

const strengthMeta = [
  { label: '', color: '' },
  { label: 'Weak', color: '#ef4444' },
  { label: 'Fair', color: '#f97316' },
  { label: 'Good', color: '#eab308' },
  { label: 'Strong', color: '#22c55e' },
];

export default function Signup() {
  const navigate = useNavigate();
  const { signup, loading } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [agreeError, setAgreeError] = useState('');
  const [apiError, setApiError] = useState('');

  const strength = getStrength(form.password);

  const validate = (f = form) => {
    const e = {};
    if (!f.name || f.name.trim().length < 2) e.name = 'Full name must be at least 2 characters.';
    if (/\d/.test(f.name)) e.name = 'Name should not contain numbers.';
    if (!f.email) e.email = 'Email is required.';
    else if (!emailRegex.test(f.email)) e.email = 'Enter a valid email address.';
    if (!f.password) e.password = 'Password is required.';
    else if (f.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (!f.confirm) e.confirm = 'Please confirm your password.';
    else if (f.confirm !== f.password) e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate());
  };

  const handleChange = (field, val) => {
    const updated = { ...form, [field]: val };
    setForm(updated);
    if (touched[field]) setErrors(validate(updated));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setTouched({ name: true, email: true, password: true, confirm: true });
    const errs = validate();
    setErrors(errs);
    if (!agreed) {
      setAgreeError('You must agree to the terms to continue.');
    } else {
      setAgreeError('');
    }
    if (Object.keys(errs).length > 0 || !agreed) return;

    setApiError('');
    const result = await signup({ name: form.name, email: form.email, password: form.password });
    if (result.success) {
      navigate('/verify-email', { state: { email: form.email } });
    } else {
      setApiError(result.error);
    }
  };

  const confirmMatches = form.confirm && form.confirm === form.password;

  return (
    <AuthLayout>
      <div>
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 30,
            color: '#111827',
            marginBottom: 6,
            letterSpacing: '-0.5px',
          }}
        >
          Create your account
        </h2>
        <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 28 }}>
          Start sending smarter emails today. Free forever.
        </p>

        {apiError && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              borderRadius: 10,
              padding: '12px 16px',
              marginBottom: 20,
              fontSize: 14,
              color: '#dc2626',
            }}
          >
            ⚠️ {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AuthInput
              id="signup-name"
              label="Full name"
              placeholder="Mohan Munigadapa"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              error={touched.name && errors.name}
              autoComplete="name"
            />

            <AuthInput
              id="signup-email"
              label="Work email"
              type="email"
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              error={touched.email && errors.email}
              autoComplete="email"
            />

            {/* Password with strength */}
            <div>
              <AuthInput
                id="signup-password"
                label="Password"
                type={showPass ? 'text' : 'password'}
                placeholder="Create a strong password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                onBlur={() => handleBlur('password')}
                error={touched.password && errors.password}
                autoComplete="new-password"
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                  >
                    <EyeIcon open={showPass} />
                  </button>
                }
              />
              {form.password && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: 4,
                          borderRadius: 4,
                          background: i <= strength ? strengthMeta[strength].color : '#e5e7eb',
                          transition: 'background 0.3s',
                        }}
                      />
                    ))}
                  </div>
                  {strength > 0 && (
                    <span style={{ fontSize: 12, color: strengthMeta[strength].color, fontWeight: 500 }}>
                      {strengthMeta[strength].label}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div style={{ position: 'relative' }}>
              <AuthInput
                id="signup-confirm"
                label="Confirm password"
                type={showConfirm ? 'text' : 'password'}
                placeholder="Repeat your password"
                value={form.confirm}
                onChange={(e) => handleChange('confirm', e.target.value)}
                onBlur={() => handleBlur('confirm')}
                error={touched.confirm && errors.confirm}
                autoComplete="new-password"
                rightElement={
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {confirmMatches && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" fill="#22c55e" />
                        <path d="M8 12l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowConfirm((s) => !s)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                    >
                      <EyeIcon open={showConfirm} />
                    </button>
                  </div>
                }
              />
            </div>

            {/* Terms checkbox */}
            <div>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', fontSize: 14, color: '#374151', lineHeight: 1.5 }}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => { setAgreed(e.target.checked); if (e.target.checked) setAgreeError(''); }}
                  style={{ accentColor: '#e8622a', width: 15, height: 15, flexShrink: 0, marginTop: 2 }}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms" style={{ color: '#e8622a', textDecoration: 'none', fontWeight: 500 }}>Terms of Service</Link>
                  {' '}and{' '}
                  <Link to="/privacy" style={{ color: '#e8622a', textDecoration: 'none', fontWeight: 500 }}>Privacy Policy</Link>
                </span>
              </label>
              {agreeError && <span style={{ fontSize: 12, color: '#ef4444', marginTop: 4, display: 'block' }}>{agreeError}</span>}
            </div>

            <AuthButton type="submit" loading={loading}>
              Create free account →
            </AuthButton>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
              <span style={{ fontSize: 13, color: '#9ca3af' }}>OR</span>
              <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
            </div>

            <AuthButton variant="secondary" type="button" onClick={() => {
              localStorage.setItem('nivohra_token', 'demo_token');
              localStorage.setItem('nivohra_user', JSON.stringify({ name: 'Google User', email: 'user@gmail.com' }));
              window.location.href = '/dashboard';
            }}>
              <GoogleIcon />
              Continue with Google
            </AuthButton>
          </div>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: '#9ca3af' }}>
          🔒 No credit card required. Cancel anytime.
        </p>

        <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: '#6b7280' }}>
          Already have an account?{' '}
          <Link
            to="/login"
            style={{ color: '#e8622a', fontWeight: 600, textDecoration: 'none' }}
            onMouseEnter={(e) => (e.target.style.textDecoration = 'underline')}
            onMouseLeave={(e) => (e.target.style.textDecoration = 'none')}
          >
            Sign in →
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
