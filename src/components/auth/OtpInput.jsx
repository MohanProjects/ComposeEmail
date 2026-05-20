import React, { useRef, useEffect, useCallback } from 'react';

export default function OtpInput({ value = '', onChange, disabled = false, hasError = false }) {
  const inputRefs = useRef([]);
  const boxes = Array(6).fill('');
  const digits = value.split('');

  const updateValue = useCallback((newDigits) => {
    onChange(newDigits.join(''));
  }, [onChange]);

  // Auto-focus first box on mount
  useEffect(() => {
    if (inputRefs.current[0]) inputRefs.current[0].focus();
  }, []);

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
      const newDigits = [...digits];
      if (newDigits[index]) {
        newDigits[index] = '';
        updateValue(newDigits);
      } else if (index > 0) {
        newDigits[index - 1] = '';
        updateValue(newDigits);
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleChange = (e, index) => {
    const rawVal = e.target.value;
    const digit = rawVal.replace(/\D/g, '').slice(-1);
    if (!digit) return;

    const newDigits = [...digits];
    newDigits[index] = digit;
    updateValue(newDigits);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;

    const newDigits = pasted.split('');
    while (newDigits.length < 6) newDigits.push('');
    updateValue(newDigits);

    const lastFilled = Math.min(pasted.length - 1, 5);
    inputRefs.current[lastFilled]?.focus();
  };

  const boxStyle = (index) => {
    const isFilled = !!digits[index];
    return {
      width: 52,
      height: 60,
      border: `1.5px solid ${hasError ? '#ef4444' : isFilled ? '#e8622a' : '#e5e7eb'}`,
      borderRadius: 12,
      fontSize: 24,
      fontWeight: 600,
      fontFamily: "'DM Sans', sans-serif",
      textAlign: 'center',
      background: isFilled ? '#1a2035' : '#fff',
      color: isFilled ? '#fff' : '#111827',
      outline: 'none',
      cursor: disabled ? 'not-allowed' : 'text',
      transition: 'all 0.15s',
      caretColor: '#e8622a',
      boxShadow: hasError ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none',
    };
  };

  return (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
      {boxes.map((_, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digits[index] || ''}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          disabled={disabled}
          style={boxStyle(index)}
          onFocus={(e) => {
            if (!hasError) {
              e.target.style.borderColor = '#e8622a';
              e.target.style.boxShadow = '0 0 0 3px rgba(232,98,42,0.15)';
            }
          }}
          onBlur={(e) => {
            const isFilled = !!digits[index];
            e.target.style.borderColor = hasError ? '#ef4444' : isFilled ? '#e8622a' : '#e5e7eb';
            e.target.style.boxShadow = hasError ? '0 0 0 3px rgba(239,68,68,0.12)' : 'none';
          }}
        />
      ))}
    </div>
  );
}
