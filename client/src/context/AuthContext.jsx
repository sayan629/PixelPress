import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Temporary frontend fixture mode for Phases 2–5 (replaced by live /api/v1 calls in Phase 10)
const FIXTURE_USER = {
  _id: 'fixture_user_001',
  name: 'Alex Morgan',
  email: 'alex@pixelpress.app',
  avatar: '',
  plan: 'free',
  role: 'user',
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('pixelpress_token');
    if (token) {
      fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((data) => {
          setUser(data.user);
          localStorage.setItem('pixelpress_fixture_user', JSON.stringify(data.user));
        })
        .catch(() => {
          const stored = localStorage.getItem('pixelpress_fixture_user');
          if (stored) setUser(JSON.parse(stored));
        })
        .finally(() => setLoading(false));
      return;
    }
    const stored = localStorage.getItem('pixelpress_fixture_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('pixelpress_fixture_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    localStorage.setItem('pixelpress_token', data.accessToken);
    localStorage.setItem('pixelpress_fixture_user', JSON.stringify(data.user));
    setUser(data.user);
    return data;
  };

  const register = async (name, email, password) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    localStorage.setItem('pixelpress_token', data.accessToken);
    localStorage.setItem('pixelpress_fixture_user', JSON.stringify(data.user));
    setUser(data.user);
    return data;
  };

  const googleLogin = async (credential) => {
    if (credential) {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1'}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Google sign-in failed');
      localStorage.setItem('pixelpress_token', data.accessToken);
      localStorage.setItem('pixelpress_fixture_user', JSON.stringify(data.user));
      setUser(data.user);
      return data;
    }
    const mockUser = { ...FIXTURE_USER, name: 'Google User', email: 'google.user@pixelpress.app' };
    localStorage.setItem('pixelpress_fixture_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return { success: true, user: mockUser };
  };

  const logout = () => {
    localStorage.removeItem('pixelpress_token');
    localStorage.removeItem('pixelpress_fixture_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, login, register, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
