/**
 * Login Page
 * Authentication page with email and password form
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingIndicator from '../components/common/LoadingIndicator.jsx';
import { ROUTE_PATHS } from '../utils/constants.js';

const Login = React.memo(({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (error) setError('');
  };

  const validateForm = () => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }

    if (!password) {
      setError('Password is required');
      return false;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate authentication delay
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Simulate successful login
      const userData = {
        email,
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        loginTime: new Date().toLocaleString(),
      };

      onLoginSuccess(userData);
      navigate(ROUTE_PATHS.DASHBOARD);
    } catch (err) {
      setError('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="page-container login-page">
      <LoadingIndicator isLoading={isLoading} message="Authenticating..." />

      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1 className="login-title">Welcome Back</h1>
            <p className="login-subtitle">Sign in to your learning dashboard</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="your.email@example.com"
                value={email}
                onChange={handleEmailChange}
                disabled={isLoading}
                aria-label="Email address"
                aria-describedby={error ? 'email-error' : undefined}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={handlePasswordChange}
                disabled={isLoading}
                aria-label="Password"
                aria-describedby={error ? 'password-error' : undefined}
              />
            </div>

            {error && (
              <div className="form-error" id="error-message" role="alert">
                ⚠️ {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-submit"
              disabled={isLoading}
              aria-busy={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="login-footer">
            <p className="login-hint">Demo credentials: Use any valid email format</p>
            <p className="login-hint" style={{ fontSize: '12px' }}>
              Password must be at least 6 characters
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});

Login.displayName = 'Login';

export default Login;
