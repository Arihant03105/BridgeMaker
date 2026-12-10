import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiX,
  FiMail,
  FiLock,
  FiUser,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiCheckCircle
} from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry, FaGoogle } from 'react-icons/fa';
import Logo from '../Common/Logo';
import './Auth.css';

export default function AuthModal() {
  const {
    authModalOpen,
    authModalMode,
    closeAuthModal,
    setAuthModalMode,
    initialSelectedRole,
    login,
    signup,
    resetPassword,
    socialLogin,
    getPortalPathForRole
  } = useAuth();

  const navigate = useNavigate();

  const [role, setRole] = useState(initialSelectedRole || ROLES.STUDENT);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialSelectedRole) {
      setRole(initialSelectedRole);
    }
  }, [initialSelectedRole]);

  useEffect(() => {
    if (authModalOpen) {
      setError('');
      setSuccessMsg('');
      setIsForgotMode(false);
    }
  }, [authModalOpen, authModalMode]);

  if (!authModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email) {
      setError('Please enter your email address.');
      return;
    }

    if (isForgotMode) {
      setLoading(true);
      try {
        const res = await resetPassword(email);
        setSuccessMsg(res.message || `Password reset link sent to ${email}. Check your inbox!`);
      } catch (err) {
        setError(err.message || 'Password reset failed.');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    if (authModalMode === 'signup' && !name) {
      setError('Please enter your full name.');
      return;
    }

    if (authModalMode === 'signup' && password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      if (authModalMode === 'login') {
        const loggedUser = await login({ email, password, role });
        navigate(getPortalPathForRole(loggedUser.role));
      } else {
        const newUser = await signup({ name, email, password, role });
        navigate(getPortalPathForRole(newUser.role));
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocial = async (provider) => {
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const loggedUser = await socialLogin(provider, role, authModalMode === 'signup');
      navigate(getPortalPathForRole(loggedUser.role));
    } catch (err) {
      setError(err.message || 'Social login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-overlay" onClick={closeAuthModal}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="auth-modal-header">
          <button className="auth-close-btn" onClick={closeAuthModal} aria-label="Close modal">
            <FiX />
          </button>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <Logo size="medium" linkTo={null} />
          </div>
          <h2 className="auth-title">
            {isForgotMode
              ? 'Reset Password'
              : authModalMode === 'login'
              ? 'Welcome Back'
              : 'Create an Account'}
          </h2>
          <p className="auth-subtitle">
            {isForgotMode
              ? 'Enter your registered email to receive a password reset link'
              : authModalMode === 'login'
              ? 'Sign in to access your customized portal'
              : 'Join the next-generation bridge between talent and industry'}
          </p>
        </div>

        <div className="auth-modal-body">
          {/* Role Segmented Tabs */}
          {!isForgotMode && (
            <div className="auth-role-selector">
              <span className="auth-role-label">Select Your Role</span>
              <div className="auth-role-tabs">
                <button
                  type="button"
                  className={`auth-role-tab ${role === ROLES.STUDENT ? 'active' : ''}`}
                  onClick={() => setRole(ROLES.STUDENT)}
                >
                  <FaGraduationCap />
                  <span>Student</span>
                </button>
                <button
                  type="button"
                  className={`auth-role-tab ${role === ROLES.ACADEMIC ? 'active' : ''}`}
                  onClick={() => setRole(ROLES.ACADEMIC)}
                >
                  <FaUniversity />
                  <span>Academician</span>
                </button>
                <button
                  type="button"
                  className={`auth-role-tab ${role === ROLES.INSTITUTION ? 'active' : ''}`}
                  onClick={() => setRole(ROLES.INSTITUTION)}
                >
                  <FaIndustry />
                  <span>Industry</span>
                </button>
              </div>
            </div>
          )}

          {/* Social Auth Providers */}
          {!isForgotMode && (
            <>
              <div className="auth-social-buttons">
                <button
                  type="button"
                  className="auth-social-btn google"
                  onClick={() => handleSocial('google')}
                  disabled={loading}
                  title="Sign in with Google"
                  style={{ width: '100%' }}
                >
                  <FaGoogle style={{ color: '#EA4335' }} />
                  <span>Continue with Google</span>
                </button>
              </div>

              <div className="auth-divider">
                <span>or continue with email</span>
              </div>
            </>
          )}

          {/* Success Message */}
          {successMsg && (
            <div className="auth-success-box">
              <FiCheckCircle style={{ fontSize: '1.2rem', flexShrink: 0 }} />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div style={{
              background: '#FFF1F2',
              border: '1px solid #FECDD3',
              color: '#BE123C',
              padding: '10px 14px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              marginBottom: '16px'
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {!isForgotMode && authModalMode === 'signup' && (
              <div className="auth-form-group">
                <label>Full Name</label>
                <div className="auth-input-wrapper">
                  <FiUser className="auth-input-icon" />
                  <input
                    type="text"
                    className="auth-input"
                    placeholder="e.g. Aarav Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-form-group">
              <label>Email Address</label>
              <div className="auth-input-wrapper">
                <FiMail className="auth-input-icon" />
                <input
                  type="email"
                  className="auth-input"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {!isForgotMode && (
              <div className="auth-form-group">
                <div className="auth-label-row">
                  <label>Password</label>
                  {authModalMode === 'login' && (
                    <button
                      type="button"
                      className="auth-forgot-link"
                      onClick={() => { setIsForgotMode(true); setError(''); setSuccessMsg(''); }}
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="auth-input-wrapper">
                  <FiLock className="auth-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="auth-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    tabIndex="-1"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              <span>
                {loading
                  ? 'Processing...'
                  : isForgotMode
                  ? 'Send Reset Link'
                  : authModalMode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </span>
              <FiArrowRight />
            </button>
          </form>

          {/* Toggle Login/Signup */}
          <div className="auth-toggle-text">
            {isForgotMode ? (
              <button
                type="button"
                className="auth-toggle-link"
                onClick={() => { setIsForgotMode(false); setError(''); }}
              >
                ← Return to Sign In
              </button>
            ) : authModalMode === 'login' ? (
              <>
                Don't have an account?{' '}
                <button
                  type="button"
                  className="auth-toggle-link"
                  onClick={() => setAuthModalMode('signup')}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  className="auth-toggle-link"
                  onClick={() => setAuthModalMode('login')}
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
