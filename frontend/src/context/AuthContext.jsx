import React from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axiosClient';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  const syncSession = useCallback((newToken, newUser) => {
    if (newToken) {
      localStorage.setItem('token', newToken);
      setToken(newToken);
    } else {
      localStorage.removeItem('token');
      setToken('');
    }

    if (newUser) {
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);
    } else {
      localStorage.removeItem('user');
      setUser(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const verifyToken = async () => {
      const savedToken = localStorage.getItem('token');
      if (!savedToken) {
        if (active) setLoading(false);
        return;
      }
      try {
        const { data } = await api.get('/api/auth/me');
        if (active && data.user) {
          localStorage.setItem('user', JSON.stringify(data.user));
          setUser(data.user);
        }
      } catch {
        if (active) {
          syncSession('', null);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    verifyToken();
    return () => {
      active = false;
    };
  }, [syncSession]);

  const login = async (email, password) => {
    const { data } = await api.post('/api/auth/login', { email, password });
    syncSession(data.token, data.user);
    return data;
  };

  const signup = async (username, email, password) => {
    const { data } = await api.post('/api/auth/signup', { username, email, password });
    syncSession(data.token, data.user);
    return data;
  };

  const logout = () => {
    syncSession('', null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(token),
        login,
        signup,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);