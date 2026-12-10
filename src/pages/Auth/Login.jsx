import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiMail,
  FiLock,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiUsers,
  FiTrendingUp,
  FiInfo
} from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry, FaGoogle } from 'react-icons/fa';
import Logo from '../../components/Common/Logo';
import './AuthPages.css';

export default function Login() {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const initialRole = initialRoleParam === 'academic'
    ? ROLES.ACADEMIC
    : initialRoleParam === 'institution'
    ? ROLES.INSTITUTION
    : ROLES.STUDENT;

  const [role, setRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, socialLogin, resetPassword, getPortalPathForRole } = useAuth();
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!email.trim()) {
      setError('Please enter your registered email address.');
      return;
    }

    if (isForgotPassword) {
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

    setLoading(true);
    try {
      const user = await login({ email, password, role });
      navigate(getPortalPathForRole(user.role));
    } catch (err) {
      setError(err.message || 'Login failed. Please verify your credentials or create an account first.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const user = await socialLogin('google', role, false);
      navigate(getPortalPathForRole(user.role));
    } catch (err) {
      setError(err.message || 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  const isIndustry = role === ROLES.INSTITUTION;

  return (
    <div className="auth-page-root">
      {/* LEFT COLUMN: Hero Split */}
      <div className="auth-hero-side">
        <div
          className="auth-hero-bg"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop')`
          }}
        />

        <div className="auth-hero-content">
          <div style={{ marginBottom: '1.5rem' }}>
            <Logo size="medium" linkTo="/" />
          </div>

          <div className="auth-hero-badge">
            LEARN · CONNECT · GROW
          </div>

          <h1 className="auth-hero-title">
            Welcome Back to <br />
            <span className="auth-hero-gradient-text">Bridge Maker</span>
          </h1>

          <p className="auth-hero-subtitle">
            Sign in to continue your journey and unlock new opportunities across learning, academic mentorship, and corporate careers.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <div className="auth-feature-icon blue">
                <FiUsers />
              </div>
              <div>
                <h4 className="auth-feature-title">Access Opportunities</h4>
                <p className="auth-feature-desc">Internships, jobs, live projects & research grants</p>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="auth-feature-icon green">
                <FaGraduationCap />
              </div>
              <div>
                <h4 className="auth-feature-title">Connect & Collaborate</h4>
                <p className="auth-feature-desc">With students, academicians and industry leaders</p>
              </div>
            </div>

            <div className="auth-feature-item">
              <div className="auth-feature-icon purple">
                <FiTrendingUp />
              </div>
              <div>
                <h4 className="auth-feature-title">Track Your Growth</h4>
                <p className="auth-feature-desc">Build skills, gain experience, create impact</p>
              </div>
            </div>
          </div>

          <div className="auth-quote-card">
            <p className="auth-quote-text">
              “Great things happen when passionate people stay connected.”
            </p>
            <span className="auth-quote-author">— Bridge Maker</span>
          </div>
        </div>

        <div className="auth-hero-stats">
          <div>
            <div className="auth-stat-value">10K+</div>
            <div className="auth-stat-label">Students</div>
          </div>
          <div>
            <div className="auth-stat-value">500+</div>
            <div className="auth-stat-label">Academicians</div>
          </div>
          <div>
            <div className="auth-stat-value">300+</div>
            <div className="auth-stat-label">Industry Partners</div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Login Form */}
      <div className="auth-form-side">
        <div className="auth-form-wrapper">
          <div className="auth-form-header">
            <h1 className="auth-form-title">
              {isForgotPassword ? 'Reset Password' : 'Login to Your Account'}
            </h1>
            <p className="auth-form-subtitle">
              {isForgotPassword
                ? 'Enter your registered email to receive a password reset link'
                : 'Glad to see you again! Please enter your credentials to continue.'}
            </p>
          </div>

          {!isForgotPassword && (
            <div className="auth-roles-grid">
              <button
                type="button"
                onClick={() => handleRoleChange(ROLES.STUDENT)}
                className={`auth-role-card student ${role === ROLES.STUDENT ? 'active' : ''}`}
              >
                <div className="auth-role-badge-icon">
                  <FaGraduationCap />
                </div>
                <span className="auth-role-name">Student</span>
                <span className="auth-role-tag">Learn & Grow</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange(ROLES.ACADEMIC)}
                className={`auth-role-card academic ${role === ROLES.ACADEMIC ? 'active' : ''}`}
              >
                <div className="auth-role-badge-icon">
                  <FaUniversity />
                </div>
                <span className="auth-role-name">Academician</span>
                <span className="auth-role-tag">Teach & Collab</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleChange(ROLES.INSTITUTION)}
                className={`auth-role-card institution ${role === ROLES.INSTITUTION ? 'active' : ''}`}
              >
                <div className="auth-role-badge-icon">
                  <FaIndustry />
                </div>
                <span className="auth-role-name">Industry Partner</span>
                <span className="auth-role-tag">Hire & Innovate</span>
              </button>
            </div>
          )}

          {successMsg && (
            <div className="auth-alert-success">
              <FiCheckCircle style={{ fontSize: '1.1rem' }} />
              <span>{successMsg}</span>
            </div>
          )}

          {error && (
            <div className="auth-alert-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field-group">
              <label className="auth-label">Email Address</label>
              <div className="auth-input-relative">
                <FiMail className="auth-input-icon" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`auth-input ${isIndustry ? 'institution' : ''}`}
                  required
                />
              </div>
            </div>

            {!isForgotPassword && (
              <div className="auth-field-group">
                <label className="auth-label">Password</label>
                <div className="auth-input-relative">
                  <FiLock className="auth-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`auth-input ${isIndustry ? 'institution' : ''}`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="auth-eye-btn"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
              </div>
            )}

            {!isForgotPassword && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: '#64748b', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={keepSignedIn}
                    onChange={(e) => setKeepSignedIn(e.target.checked)}
                    style={{ cursor: 'pointer' }}
                  />
                  Keep me signed in
                </label>

                <button
                  type="button"
                  onClick={() => { setIsForgotPassword(true); setError(''); setSuccessMsg(''); }}
                  style={{ background: 'none', border: 'none', color: '#2563eb', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`auth-submit-btn ${isIndustry ? 'institution' : ''}`}
            >
              <span>
                {loading
                  ? 'Processing...'
                  : isForgotPassword
                  ? 'Send Reset Link'
                  : 'Login'}
              </span>
              <FiArrowRight />
            </button>
          </form>

          {!isForgotPassword && (
            <>
              <div className="auth-divider">
                <span className="auth-divider-text">OR</span>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="auth-google-btn"
              >
                <FaGoogle style={{ color: '#ea4335' }} />
                <span>Continue with Google</span>
              </button>

              <div className="auth-footer-link">
                Don't have an account?{' '}
                <Link to={`/signup?role=${role}`}>
                  Sign Up
                </Link>
              </div>
            </>
          )}

          {isForgotPassword && (
            <div className="auth-footer-link">
              <button
                type="button"
                onClick={() => { setIsForgotPassword(false); setError(''); }}
              >
                ← Return to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
