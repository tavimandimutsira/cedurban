import React, { createContext, useContext, useState } from 'react';
import axios from '../api/axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

  function save(t, u) {
    if (t) {
      localStorage.setItem('token', t);
      localStorage.setItem('user', JSON.stringify(u));
      axios.defaults.headers.common['Authorization'] = `Bearer ${t}`;
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      delete axios.defaults.headers.common['Authorization'];
    }
    setToken(t);
    setUser(u);
  }

  return <AuthContext.Provider value={{ token, user, save }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}