// src/context/AuthContext.jsx
'use client'
import { createContext, useContext, useState, useEffect } from 'react';

// AuthContext will provide user info and auth actions for both logged-in and not-logged-in users
const AuthContext = createContext({
  user: null,           // null if not logged in, user object if logged in
  loading: true,        // true while checking auth status
  isLoggedIn: false,    // true if user is logged in
  login: async () => {},// login function
  logout: async () => {},// logout function
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/auth/session');
        if (res.ok) {
          const data = await res.json();
          if (data && data.user) {
            setUser(data.user);
          } else {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // Show a console.log if user is logged in
  useEffect(() => {
    if (user) {
      console.log('User is logged in:', user);
    }else{
        console.log(`User is not LogedIn: ${user}`);
        
    }
  }, [user]);

  // Login function
  const login = async (credentials) => {
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      const data = await res.json();
      if (res.ok && data.user) {
        setUser(data.user);
        return { success: true };
      } else {
        setUser(null);
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch (err) {
      setUser(null);
      return { success: false, error: 'Network error' };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      return { success: true };
    } catch (err) {
      return { success: false, error: 'Logout failed' };
    } finally {
      setLoading(false);
    }
  };

  // isLoggedIn is true if user is not null
  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider value={{ user, loading, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  return useContext(AuthContext);
}

