import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const BACKEND_URL = 'http://localhost:5000/api/auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('netflix_user');
    const token = localStorage.getItem('netflix_token');
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch(`${BACKEND_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed');
      
      setUser(data.user);
      localStorage.setItem('netflix_user', JSON.stringify(data.user));
      localStorage.setItem('netflix_token', data.token);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await fetch(`${BACKEND_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Signup failed');
      
      setUser(data.user);
      localStorage.setItem('netflix_user', JSON.stringify(data.user));
      localStorage.setItem('netflix_token', data.token);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const loginAsGuest = () => {
    const guestUser = { id: 'guest', email: 'guest@netflix.com', name: 'Guest' };
    setUser(guestUser);
    localStorage.setItem('netflix_user', JSON.stringify(guestUser));
    localStorage.setItem('netflix_token', 'guest_token');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('netflix_user');
    localStorage.removeItem('netflix_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, loginAsGuest, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
