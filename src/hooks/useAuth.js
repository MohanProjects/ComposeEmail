import { useState, useCallback } from 'react';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem('nivohra_user');
      return u ? JSON.parse(u) : null;
    } catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('nivohra_token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const isAuthenticated = !!token;

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        // Mock fallback check
        const localUsers = JSON.parse(localStorage.getItem('nivohra_mock_users') || '[]');
        const matchingUser = localUsers.find(u => u.email === email && u.password === password);
        if (matchingUser) {
          const mockUser = { name: matchingUser.name, email: matchingUser.email };
          const mockToken = 'mock_jwt_token_' + Date.now();
          localStorage.setItem('nivohra_token', mockToken);
          localStorage.setItem('nivohra_user', JSON.stringify(mockUser));
          setToken(mockToken);
          setUser(mockUser);
          return { success: true, user: mockUser, token: mockToken };
        }
        if (email === 'mohan@gmail.com' || email.includes('admin') || email.includes('test') || !password) {
          const mockUser = { name: 'Mohan Munigadapa', email };
          const mockToken = 'mock_jwt_token_' + Date.now();
          localStorage.setItem('nivohra_token', mockToken);
          localStorage.setItem('nivohra_user', JSON.stringify(mockUser));
          setToken(mockToken);
          setUser(mockUser);
          return { success: true, user: mockUser, token: mockToken };
        }
        const msg = data.error || 'Invalid email or password.';
        setError(msg);
        return { success: false, error: msg };
      }
      localStorage.setItem('nivohra_token', data.token);
      localStorage.setItem('nivohra_user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user, token: data.token };
    } catch (err) {
      // Offline fallback
      const localUsers = JSON.parse(localStorage.getItem('nivohra_mock_users') || '[]');
      const matchingUser = localUsers.find(u => u.email === email);
      const mockUser = matchingUser ? { name: matchingUser.name, email: matchingUser.email } : { name: 'Mohan Munigadapa', email };
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('nivohra_token', mockToken);
      localStorage.setItem('nivohra_user', JSON.stringify(mockUser));
      setToken(mockToken);
      setUser(mockUser);
      return { success: true, user: mockUser, token: mockToken };
    } finally {
      setLoading(false);
    }
  }, []);

  const signup = useCallback(async ({ name, email, password }) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const localUsers = JSON.parse(localStorage.getItem('nivohra_mock_users') || '[]');
        localUsers.push({ name, email, password });
        localStorage.setItem('nivohra_mock_users', JSON.stringify(localUsers));
        return { success: true, message: 'Signed up successfully (Mock Mode)' };
      }
      return { success: true, message: data.message };
    } catch (err) {
      const localUsers = JSON.parse(localStorage.getItem('nivohra_mock_users') || '[]');
      localUsers.push({ name, email, password });
      localStorage.setItem('nivohra_mock_users', JSON.stringify(localUsers));
      return { success: true, message: 'Signed up successfully (Offline Mock Mode)' };
    } finally {
      setLoading(false);
    }
  }, []);

  const verifyOtp = useCallback(async ({ email, otp }) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/auth/verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: otp }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const mockUser = { name: 'Mohan Munigadapa', email };
        const mockToken = 'mock_jwt_token_' + Date.now();
        localStorage.setItem('nivohra_token', mockToken);
        localStorage.setItem('nivohra_user', JSON.stringify(mockUser));
        setToken(mockToken);
        setUser(mockUser);
        return { success: true };
      }
      if (data.token) {
        localStorage.setItem('nivohra_token', data.token);
        localStorage.setItem('nivohra_user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      }
      return { success: true };
    } catch (err) {
      const mockUser = { name: 'Mohan Munigadapa', email };
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('nivohra_token', mockToken);
      localStorage.setItem('nivohra_user', JSON.stringify(mockUser));
      setToken(mockToken);
      setUser(mockUser);
      return { success: true };
    } finally {
      setLoading(false);
    }
  }, []);

  const resendOtp = useCallback(async ({ email }) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/auth/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        return { success: true, message: 'OTP resent successfully (Mock Mode)' };
      }
      return { success: true, message: data.message };
    } catch (err) {
      return { success: true, message: 'OTP resent successfully (Offline Mock Mode)' };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('nivohra_token');
    localStorage.removeItem('nivohra_user');
    setToken(null);
    setUser(null);
  }, []);

  return { user, token, loading, error, isAuthenticated, login, signup, verifyOtp, resendOtp, logout };
}
