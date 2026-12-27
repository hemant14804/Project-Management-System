import React, { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { api, getStoredUser } from './lib/api.js';
import Dashboard from './pages/Dashboard.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Login from './pages/Login.jsx';
import ProjectDetails from './pages/ProjectDetails.jsx';
import Projects from './pages/Projects.jsx';
import Register from './pages/Register.jsx';

function AuthenticatedPage({ user, onLogout, children }) {
  return (
    <ProtectedRoute>
      <AppShell user={user} onLogout={onLogout}>
        {children}
      </AppShell>
    </ProtectedRoute>
  );
}

export default function App() {
  const [user, setUser] = useState(() => getStoredUser(null));

  function handleLogin(nextUser) {
    setUser(nextUser);
  }

  function handleLogout() {
    api('/auth/logout', { method: 'POST' })
      .catch(() => {})
      .finally(() => {
        localStorage.clear();
        setUser(null);
        window.location.href = '/login';
      });
  }

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={handleLogin} />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="/dashboard"
        element={
          <AuthenticatedPage user={user} onLogout={handleLogout}>
            <Dashboard />
          </AuthenticatedPage>
        }
      />

      <Route
        path="/projects"
        element={
          <AuthenticatedPage user={user} onLogout={handleLogout}>
            <Projects />
          </AuthenticatedPage>
        }
      />

      <Route
        path="/projects/:id"
        element={
          <AuthenticatedPage user={user} onLogout={handleLogout}>
            <ProjectDetails />
          </AuthenticatedPage>
        }
      />

      <Route
        path="*"
        element={<Navigate to={user ? '/dashboard' : '/login'} replace />}
      />
    </Routes>
  );
}
