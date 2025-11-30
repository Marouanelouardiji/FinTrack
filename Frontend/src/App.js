import React, { useState, useEffect } from 'react';
import { authAPI, setAuthToken } from './api';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './App.css';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState('login');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('fintrack_token');
    if (token) {
      setAuthToken(token);
      setCurrentUser({ loggedIn: true });
      setPage('dashboard');
    }
    setLoading(false);
  }, []);

  const handleRegister = async (data) => {
    try {
      const result = await authAPI.register(data);
      setCurrentUser({ loggedIn: true, ...result.user });
      setPage('dashboard');
    } catch (err) {
      alert('Registration failed: ' + err.message);
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const result = await authAPI.login({ email, password });
      setCurrentUser({ loggedIn: true, ...result.user });
      setPage('dashboard');
    } catch (err) {
      alert('Login failed: ' + err.message);
    }
  };

  const handleLogout = () => {
    setAuthToken(null);
    setCurrentUser(null);
    setPage('login');
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!currentUser) {
    return (
      <div>
        {page === 'login' ? (
          <Login onLogin={handleLogin} onSwitchToRegister={() => setPage('register')} />
        ) : (
          <Register onRegister={handleRegister} onSwitchToLogin={() => setPage('login')} />
        )}
      </div>
    );
  }

  return (
    <Dashboard user={currentUser} onLogout={handleLogout} />
  );
}
