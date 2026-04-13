import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const { signup, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (password.length < 8) {
      alert('Password must be at least 8 characters');
      return;
    }
    
    setLoading(true);
    const result = await signup(username, email, password);
    setLoading(false);
    
    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        {/* Emblem / Logo Section */}
        <div className="auth-header">
          <div className="emblem-container">
            <svg width="60" height="60" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="48" fill="#1e3a8a" />
              <path d="M50 20 L75 75 L25 75 Z" fill="#fff" />
              <path d="M50 35 L65 70 L35 70 Z" fill="#1e3a8a" />
            </svg>
          </div>
          <h1 className="auth-title">RBI FRBM Analytics</h1>
          <p className="auth-subtitle">User Registration • Official Portal</p>
        </div>

        <div className="auth-form-container">
          <h2 className="form-heading">Create Official Account</h2>
          
          {error && <div className="auth-alert error">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="signup-username">Username</label>
              <input
                id="signup-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose a professional username"
                required
                minLength={3}
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Official Email Address</label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="signup-password"
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPass((p) => !p)}
                  tabIndex={-1}
                >
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="signup-confirm">Confirm Password</label>
              <input
                id="signup-confirm"
                type={showPass ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                required
              />
            </div>

            <button
              id="signup-submit"
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Register User'}
            </button>
          </form>
        </div>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign In</Link></p>
          <div className="security-notice">
             🔒 All registered accounts are subject to verification policies.
          </div>
        </div>
      </div>

      <style>{`
        .auth-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f3f4f6;
          background-image: radial-gradient(#d1d5db 0.5px, transparent 0.5px);
          background-size: 24px 24px;
          font-family: 'Inter', -apple-system, sans-serif;
          padding: 20px;
        }

        .auth-card {
          background: #ffffff;
          width: 100%;
          max-width: 440px;
          border-radius: 8px;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
          border-top: 5px solid #1e3a8a;
          overflow: hidden;
        }

        .auth-header {
          text-align: center;
          padding: 40px 30px 20px;
          background: linear-gradient(to bottom, #f8fafc, #ffffff);
        }

        .emblem-container {
          margin-bottom: 16px;
          display: flex;
          justify-content: center;
        }

        .auth-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: #111827;
          margin: 0;
          letter-spacing: -0.025em;
        }

        .auth-subtitle {
          font-size: 0.875rem;
          color: #4b5563;
          margin: 4px 0 0;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }

        .auth-form-container {
          padding: 20px 40px 30px;
        }

        .form-heading {
          font-size: 1.125rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 24px;
          text-align: center;
        }

        .auth-alert {
          padding: 12px 16px;
          border-radius: 6px;
          font-size: 0.875rem;
          margin-bottom: 20px;
        }

        .auth-alert.error {
          background-color: #fef2f2;
          border: 1px solid #fee2e2;
          color: #b91c1c;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #4b5563;
        }

        .form-group input {
          padding: 10px 14px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 1rem;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
        }

        .form-group input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .password-input-wrapper {
          position: relative;
          display: flex;
        }

        .password-input-wrapper input {
          flex: 1;
          padding-right: 60px;
        }

        .password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #6b7280;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          text-transform: uppercase;
        }

        .submit-btn {
          background-color: #1e3a8a;
          color: white;
          padding: 12px;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
          margin-top: 10px;
        }

        .submit-btn:hover {
          background-color: #1e40af;
        }

        .submit-btn:disabled {
          background-color: #9ca3af;
          cursor: not-allowed;
        }

        .auth-footer {
          padding: 24px 40px 40px;
          text-align: center;
          border-top: 1px solid #f3f4f6;
          background-color: #f9fafb;
        }

        .auth-footer p {
          font-size: 0.875rem;
          color: #6b7280;
          margin: 0 0 16px;
        }

        .auth-footer a {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
        }

        .auth-footer a:hover {
          text-decoration: underline;
        }

        .security-notice {
          font-size: 0.75rem;
          color: #9ca3af;
          line-height: 1.5;
        }

        @media (max-width: 480px) {
          .auth-card {
            border-radius: 0;
            max-width: none;
            min-height: 100vh;
          }
          .auth-wrapper {
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
};
