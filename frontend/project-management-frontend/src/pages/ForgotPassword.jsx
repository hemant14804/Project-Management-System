import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { api } from '../lib/api.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      await api('/auth/forgot-password', {
        method: 'POST',
        body: { email },
        auth: false,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <AuthLayout
      title="Reset your password"
      subtitle="We’ll send a reset link to your registered email."
    >
      {submitted ? (
        <div className="success-box">
          Check your inbox for the password reset email.
        </div>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="error">{error}</div>}

          <label>
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <button type="submit" className="primary wide">
            Send reset link
          </button>

          <p className="switch">
            <Link to="/login">← Back to sign in</Link>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
