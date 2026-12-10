import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiUser,
  FiMail,
  FiLock,
  FiPhone,
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiUsers,
  FiTrendingUp,
  FiAward,
  FiBriefcase,
  FiMapPin
} from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry, FaGoogle } from 'react-icons/fa';
import Logo from '../../components/Common/Logo';
import './AuthPages.css';

export default function Signup() {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const initialRole = initialRoleParam === 'academic'
    ? ROLES.ACADEMIC
    : initialRoleParam === 'institution'
    ? ROLES.INSTITUTION
    : ROLES.STUDENT;

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [areasOfInterest, setAreasOfInterest] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [industryType, setIndustryType] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [location, setLocation] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup, socialLogin, getPortalPathForRole } = useAuth();
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (!agreeTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy to continue.');
      return;
    }

    setLoading(true);
    try {
      const user = await signup({
        name,
        email,
        password,
        phone,
        role,
        institution,
        designation,
        department,
        companyName,
        industryType
      });
      navigate(getPortalPathForRole(user.role));
    } catch (err) {
      setError(err.message || 'Account creation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setLoading(true);
    setError('');
    try {
      const user = await socialLogin('google', role, true);
      navigate(getPortalPathForRole(user.role));
    } catch (err) {
      setError(err.message || 'Google signup failed');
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
            backgroundImage: role === ROLES.STUDENT
              ? `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop')`
              : role === ROLES.ACADEMIC
              ? `url('https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop')`
              : `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop')`
          }}
        />

        <div className="auth-hero-content">
          <div style={{ marginBottom: '1.5rem' }}>
            <Logo size="medium" linkTo="/" />
          </div>

          <div className="auth-hero-badge">
            {role === ROLES.INSTITUTION ? 'PARTNER · INNOVATE · BUILD TALENT' : 'LEARN · CONNECT · GROW'}
          </div>

          {role === ROLES.STUDENT && (
            <>
              <h1 className="auth-hero-title">
                Be a Part of a <br />
                <span className="auth-hero-gradient-text">Brighter Tomorrow</span>
              </h1>
              <p className="auth-hero-subtitle">
                Join Bridge Maker and unlock opportunities to learn, collaborate and create real-world impact.
              </p>
            </>
          )}

          {role === ROLES.ACADEMIC && (
            <>
              <h1 className="auth-hero-title">
                Empower Education. <br />
                <span className="auth-hero-gradient-text">Enable Real Impact.</span>
              </h1>
              <p className="auth-hero-subtitle">
                Join as an academician and connect with industry, involve students in real-world projects, and contribute to a future-ready education ecosystem.
              </p>
            </>
          )}

          {role === ROLES.INSTITUTION && (
            <>
              <h1 className="auth-hero-title">
                Collaborate Today. <br />
                <span className="auth-hero-gradient-text">Build Tomorrow.</span>
              </h1>
              <p className="auth-hero-subtitle">
                Join as an industry partner and connect with talented students and academicians for internships, capstone projects, and research.
              </p>
            </>
          )}

          <div className="auth-feature-list">
            {role === ROLES.STUDENT && (
              <>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon blue"><FaGraduationCap /></div>
                  <div>
                    <h4 className="auth-feature-title">Access Opportunities</h4>
                    <p className="auth-feature-desc">Internships, jobs, live projects and more</p>
                  </div>
                </div>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon green"><FiUsers /></div>
                  <div>
                    <h4 className="auth-feature-title">Connect with Experts</h4>
                    <p className="auth-feature-desc">Students, academicians and industry leaders</p>
                  </div>
                </div>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon purple"><FiTrendingUp /></div>
                  <div>
                    <h4 className="auth-feature-title">Build Your Future</h4>
                    <p className="auth-feature-desc">Learn, collaborate and grow together</p>
                  </div>
                </div>
              </>
            )}

            {role === ROLES.ACADEMIC && (
              <>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon purple"><FiUsers /></div>
                  <div>
                    <h4 className="auth-feature-title">Collaborate with Industry</h4>
                    <p className="auth-feature-desc">Partner for research, consultancy and live projects.</p>
                  </div>
                </div>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon green"><FaGraduationCap /></div>
                  <div>
                    <h4 className="auth-feature-title">Engage Students</h4>
                    <p className="auth-feature-desc">Involve students in industry opportunities.</p>
                  </div>
                </div>
              </>
            )}

            {role === ROLES.INSTITUTION && (
              <>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon green"><FiUsers /></div>
                  <div>
                    <h4 className="auth-feature-title">Access Fresh Talent</h4>
                    <p className="auth-feature-desc">Discover skilled and motivated students.</p>
                  </div>
                </div>
                <div className="auth-feature-item">
                  <div className="auth-feature-icon blue"><FiAward /></div>
                  <div>
                    <h4 className="auth-feature-title">Collaborate on Innovation</h4>
                    <p className="auth-feature-desc">Work on real-world projects and research.</p>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="auth-quote-card">
            <p className="auth-quote-text">
              “Opportunities don't happen. Connections make them.”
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
            <div className="auth-stat-label">Institutions</div>
          </div>
          <div>
            <div className="auth-stat-value">300+</div>
            <div className="auth-stat-label">Industry Partners</div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Signup Form */}
      <div className="auth-form-side">
        <div className="auth-form-wrapper" style={{ maxWidth: 520 }}>
          <div className="auth-form-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <h1 className="auth-form-title">Create Account</h1>
              <Link to={`/login?role=${role}`} style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: 600 }}>
                Log in →
              </Link>
            </div>
            <p className="auth-form-subtitle">
              Join Bridge Maker and take the next step towards your goals.
            </p>
          </div>

          {/* 3 Role Cards */}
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

          {error && (
            <div className="auth-alert-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            {/* STUDENT */}
            {role === ROLES.STUDENT && (
              <>
                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Full Name</label>
                    <div className="auth-input-relative">
                      <FiUser className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Email Address</label>
                    <div className="auth-input-relative">
                      <FiMail className="auth-input-icon" />
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Phone Number</label>
                    <div className="auth-input-relative">
                      <FiPhone className="auth-input-icon" />
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="auth-input"
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Password</label>
                    <div className="auth-input-relative">
                      <FiLock className="auth-input-icon" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input"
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
                </div>

                <div className="auth-field-group">
                  <label className="auth-label">College / Institution</label>
                  <div className="auth-input-relative">
                    <FaUniversity className="auth-input-icon" />
                    <input
                      type="text"
                      placeholder="Your college or university name"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      className="auth-input"
                    />
                  </div>
                </div>
              </>
            )}

            {/* ACADEMIC */}
            {role === ROLES.ACADEMIC && (
              <>
                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Full Name</label>
                    <div className="auth-input-relative">
                      <FiUser className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="Dr. / Prof. Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Official Email</label>
                    <div className="auth-input-relative">
                      <FiMail className="auth-input-icon" />
                      <input
                        type="email"
                        placeholder="official@institution.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Phone Number</label>
                    <div className="auth-input-relative">
                      <FiPhone className="auth-input-icon" />
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="auth-input"
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Password</label>
                    <div className="auth-input-relative">
                      <FiLock className="auth-input-icon" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input"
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
                </div>

                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Institution Name</label>
                    <input
                      type="text"
                      placeholder="University name"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      className="auth-input"
                      style={{ paddingLeft: '0.85rem' }}
                    />
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Designation</label>
                    <input
                      type="text"
                      placeholder="Professor, HOD, etc."
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="auth-input"
                      style={{ paddingLeft: '0.85rem' }}
                    />
                  </div>
                </div>
              </>
            )}

            {/* INDUSTRY */}
            {role === ROLES.INSTITUTION && (
              <>
                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Company Name</label>
                    <div className="auth-input-relative">
                      <FiBriefcase className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="TechCorp Ltd."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="auth-input institution"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Industry Type</label>
                    <select
                      value={industryType}
                      onChange={(e) => setIndustryType(e.target.value)}
                      className="auth-select"
                    >
                      <option value="">Select industry</option>
                      <option value="Software & IT">Software & IT</option>
                      <option value="Fintech & Banking">Fintech & Banking</option>
                      <option value="Healthcare & Bio">Healthcare & Bio</option>
                      <option value="Manufacturing & Auto">Manufacturing & Auto</option>
                    </select>
                  </div>
                </div>

                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Authorized Person</label>
                    <div className="auth-input-relative">
                      <FiUser className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="auth-input institution"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-group">
                    <label className="auth-label">Official Email</label>
                    <div className="auth-input-relative">
                      <FiMail className="auth-input-icon" />
                      <input
                        type="email"
                        placeholder="hr@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="auth-input institution"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="auth-field-row">
                  <div className="auth-field-group">
                    <label className="auth-label">Password</label>
                    <div className="auth-input-relative">
                      <FiLock className="auth-input-icon" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Create password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="auth-input institution"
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

                  <div className="auth-field-group">
                    <label className="auth-label">Location</label>
                    <div className="auth-input-relative">
                      <FiMapPin className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="Bengaluru, India"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="auth-input institution"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                type="checkbox"
                id="agreeTerms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <label htmlFor="agreeTerms" style={{ fontSize: '0.78rem', color: '#64748b', cursor: 'pointer' }}>
                I agree to the <span style={{ color: '#2563eb', fontWeight: 600 }}>Terms of Service</span> and <span style={{ color: '#2563eb', fontWeight: 600 }}>Privacy Policy</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`auth-submit-btn ${isIndustry ? 'institution' : ''}`}
            >
              <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
              <FiArrowRight />
            </button>
          </form>

          <div className="auth-divider">
            <span className="auth-divider-text">OR</span>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={loading}
            className="auth-google-btn"
          >
            <FaGoogle style={{ color: '#ea4335' }} />
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
}
