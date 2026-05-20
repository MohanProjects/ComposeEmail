import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import OtpInput from '../components/auth/OtpInput';
import AuthButton from '../components/auth/AuthButton';
import { useAuth } from '../hooks/useAuth';

const TOTAL_SECONDS = 5 * 60;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ── Success Check Animation ──
const SuccessCheck = () => (
  <svg width="80" height="80" viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="38" fill="#dcfce7" />
    <circle cx="40" cy="40" r="38" fill="none" stroke="#22c55e" strokeWidth="2" />
    <path
      className="animate-draw-check"
      d="M24 40l12 12 20-24"
      fill="none"
      stroke="#22c55e"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="100"
      strokeDashoffset="100"
      style={{ animation: 'drawCheck 600ms ease-out forwards' }}
    />
  </svg>
);

// ── Toast Component ──
function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        background: '#1a2035',
        color: '#fff',
        borderRadius: 10,
        padding: '12px 24px',
        fontSize: 14,
        fontFamily: "'DM Sans', sans-serif",
        boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        zIndex: 9999,
        whiteSpace: 'nowrap',
      }}
    >
      {message}
    </div>
  );
}

export default function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || 'your email';

  const { verifyOtp, resendOtp, loading } = useAuth();

  const [otp, setOtp] = useState('');
  const [state, setState] = useState('pending'); // pending | verifying | success | error
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(5);
  const [shake, setShake] = useState(false);
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  const startTimer = useCallback(() => {
    setTimeLeft(TOTAL_SECONDS);
    setCanResend(false);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setCanResend(true);
          return 0;
        }
        if (prev === 61) setCanResend(false); // reset if resend becomes available after 60s
        return prev - 1;
      });
    }, 1000);
  }, []);

  useEffect(() => {
    startTimer();
    // Allow resend after 60s even if timer hasn't expired
    const resendTimer = setTimeout(() => setCanResend(true), 60000);
    return () => {
      clearInterval(timerRef.current);
      clearTimeout(resendTimer);
    };
  }, [startTimer]);

  // Auto-redirect on success
  useEffect(() => {
    if (state === 'success') {
      const t = setTimeout(() => navigate('/dashboard'), 2500);
      return () => clearTimeout(t);
    }
  }, [state, navigate]);

  const handleVerify = async () => {
    if (otp.length < 6) return;
    setState('verifying');

    const result = await verifyOtp({ email, otp });
    if (result.success) {
      setState('success');
    } else {
      const left = result.attemptsLeft ?? attemptsLeft - 1;
      setAttemptsLeft(left);
      setState('error');
      setShake(true);
      setTimeout(() => {
        setShake(false);
        setState('pending');
      }, 600);
    }
  };

  const handleResend = async () => {
    if (!canResend) return;
    setOtp('');
    setState('pending');
    const result = await resendOtp({ email });
    if (result.success) {
      setToast('A new code has been sent to your email ✓');
      startTimer();
    } else {
      setToast('Failed to resend. Please try again.');
    }
  };

  const isExpired = timeLeft === 0;
  const timerColor = timeLeft < 60 ? '#ef4444' : '#6b7280';

  // ── VERIFYING STATE ──
  if (state === 'verifying') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff', fontFamily: "'DM Sans', sans-serif" }}>
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          style={{ animation: 'spinLoader 1s linear infinite', marginBottom: 20 }}
        >
          <circle cx="12" cy="12" r="10" stroke="#e5e7eb" strokeWidth="3" />
          <path d="M12 2a10 10 0 0 1 10 10" stroke="#e8622a" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p style={{ color: '#6b7280', fontSize: 16 }}>Verifying your code...</p>
      </div>
    );
  }

  // ── SUCCESS STATE ──
  if (state === 'success') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff', fontFamily: "'DM Sans', sans-serif", padding: 24 }}>
        <SuccessCheck />
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, color: '#111827', marginTop: 24, marginBottom: 8 }}>
          Email verified!
        </h2>
        <p style={{ color: '#6b7280', fontSize: 15, textAlign: 'center', marginBottom: 28, maxWidth: 320 }}>
          Your account is ready. Redirecting to dashboard...
        </p>
        <AuthButton onClick={() => navigate('/dashboard')} style={{ maxWidth: 220 }}>
          Go to dashboard →
        </AuthButton>
      </div>
    );
  }

  // ── PENDING / ERROR STATE ──
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fff',
        fontFamily: "'DM Sans', sans-serif",
        padding: '40px 24px',
      }}
    >
      {/* Envelope illustration */}
      <div style={{ position: 'relative', marginBottom: 32 }}>
        {/* Pulse rings */}
        {[1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              inset: -(i * 16),
              borderRadius: '50%',
              border: '2px solid rgba(232,98,42,0.2)',
              animation: `pulseRing ${1.5 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #e8622a, #f97316)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
            boxShadow: '0 8px 24px rgba(232,98,42,0.35)',
          }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
            <path d="M3 8L10.89 13.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <h2
        style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 32,
          color: '#111827',
          marginBottom: 10,
          textAlign: 'center',
        }}
      >
        Check your inbox
      </h2>

      <p style={{ fontSize: 15, color: '#6b7280', textAlign: 'center', marginBottom: 32, maxWidth: 360, lineHeight: 1.6 }}>
        We've sent a 6-digit verification code to{' '}
        <strong style={{ color: '#e8622a' }}>{email}</strong>
      </p>

      {/* OTP Input */}
      <div
        style={{
          animation: shake ? 'shake 500ms' : undefined,
          marginBottom: 8,
          width: '100%',
          maxWidth: 380,
        }}
      >
        <OtpInput
          value={otp}
          onChange={setOtp}
          disabled={loading}
          hasError={state === 'error'}
        />
      </div>

      {/* Error message */}
      {state === 'error' && (
        <p style={{ fontSize: 13, color: '#ef4444', marginBottom: 8, textAlign: 'center' }}>
          Incorrect code. {attemptsLeft} attempt{attemptsLeft !== 1 ? 's' : ''} remaining.
        </p>
      )}

      {/* Timer */}
      <div style={{ marginBottom: 28, textAlign: 'center' }}>
        {isExpired ? (
          <span style={{ fontSize: 14, color: '#ef4444', fontWeight: 500 }}>Code expired</span>
        ) : (
          <span style={{ fontSize: 14, color: timerColor }}>
            Code expires in <strong>{formatTime(timeLeft)}</strong>
          </span>
        )}
      </div>

      {/* Verify button */}
      <div style={{ width: '100%', maxWidth: 380, marginBottom: 16 }}>
        <AuthButton
          onClick={handleVerify}
          loading={loading}
          disabled={otp.length < 6 || loading}
        >
          Verify my email
        </AuthButton>
      </div>

      {/* Resend link */}
      <p style={{ fontSize: 14, color: '#6b7280', textAlign: 'center' }}>
        Didn't receive it?{' '}
        <button
          onClick={handleResend}
          disabled={!canResend}
          style={{
            background: 'none',
            border: 'none',
            cursor: canResend ? 'pointer' : 'not-allowed',
            color: canResend ? '#e8622a' : '#9ca3af',
            fontWeight: 600,
            fontSize: 14,
            fontFamily: "'DM Sans', sans-serif",
            padding: 0,
            textDecoration: canResend ? 'underline' : 'none',
          }}
        >
          Resend code
        </button>
      </p>

      <p style={{ marginTop: 24, fontSize: 14, color: '#9ca3af' }}>
        <Link to="/login" style={{ color: '#6b7280', textDecoration: 'none' }}>← Back to sign in</Link>
      </p>

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </div>
  );
}
