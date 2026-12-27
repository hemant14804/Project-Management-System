import React from 'react';
import { Navigate } from 'react-router-dom';
import { TOKEN_KEY } from '../lib/api.js';

export default function ProtectedRoute({ children }) {
  const hasToken = Boolean(localStorage.getItem(TOKEN_KEY));
  return hasToken ? children : <Navigate to="/login" replace />;
}
