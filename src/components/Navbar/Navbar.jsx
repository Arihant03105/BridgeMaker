import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import Logo from '../Common/Logo';
import { FiSearch, FiMenu, FiX, FiChevronDown, FiLogOut, FiLayout, FiArrowRight } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar({ onSelectCategory }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, openAuthModal, logout, getPortalPathForRole, switchRole } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToAbout = () => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('about-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById('about-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`bm-navbar-wrapper ${scrolled ? 'scrolled' : ''}`}>
      <div className="container-wide">
        <nav className="bm-navbar">
          {/* Brand Logo */}
          <Logo size="medium" />

          {/* Desktop Nav Links */}
          <ul className="bm-nav-links">
            <li className="bm-nav-item">
              <Link
                to="/"
                className={`bm-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Home
              </Link>
            </li>
            <li className="bm-nav-item">
              <Link
                to="/for-students"
                className={`bm-nav-link ${location.pathname === '/for-students' ? 'active' : ''}`}
              >
                For Students
              </Link>
            </li>
            <li className="bm-nav-item">
              <Link
                to="/for-academicians"
                className={`bm-nav-link ${location.pathname === '/for-academicians' ? 'active' : ''}`}
              >
                For Academicians
              </Link>
            </li>
            <li className="bm-nav-item">
              <Link
                to="/for-industries"
                className={`bm-nav-link ${location.pathname === '/for-industries' ? 'active' : ''}`}
              >
                For Industries
              </Link>
            </li>
            <li className="bm-nav-item">
              <button
                type="button"
                className="bm-nav-link"
                onClick={() => {
                  if (location.pathname !== '/') navigate('/');
                  setTimeout(() => {
                    const el = document.getElementById('features-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
              >
                Events
              </button>
            </li>
            <li className="bm-nav-item">
              <button
                type="button"
                className="bm-nav-link"
                onClick={scrollToAbout}
              >
                About
              </button>
            </li>
          </ul>

          {/* Right Action Buttons */}
          <div className="bm-nav-actions">
            <button
              type="button"
              className="bm-search-btn"
              title="Search"
              onClick={() => {
                const el = document.getElementById('features-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <FiSearch />
            </button>

            {!isAuthenticated ? (
              <>
                <button
                  type="button"
                  className="bm-btn-login"
                  onClick={() => openAuthModal('login')}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="bm-btn-signup"
                  onClick={() => openAuthModal('signup')}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <div className="bm-user-menu" ref={dropdownRef}>
                <Link
                  to={getPortalPathForRole(user.role)}
                  className="bm-portal-shortcut-btn"
                  title="Go to your Dashboard"
                >
                  <FiLayout />
                  <span>Open Portal</span>
                  <FiArrowRight />
                </Link>

                <button
                  type="button"
                  className="bm-user-profile-btn"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                >
                  <img src={user.avatar} alt={user.name} className="bm-user-avatar" />
                  <span className={`bm-user-role-badge ${user.role}`}>
                    {user.role}
                  </span>
                  <FiChevronDown />
                </button>

                {userDropdownOpen && (
                  <div className="bm-user-dropdown">
                    <div className="bm-dropdown-header">
                      <div className="bm-dropdown-name">{user.name}</div>
                      <div className="bm-dropdown-email">{user.email}</div>
                    </div>

                    <Link
                      to={getPortalPathForRole(user.role)}
                      className="bm-dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <FiLayout />
                      <span>{user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard</span>
                    </Link>

                    <div style={{ borderTop: '1px solid #EEF2F6', margin: '6px 0' }} />

                    <button
                      type="button"
                      className="bm-dropdown-item logout"
                      onClick={() => { logout(); setUserDropdownOpen(false); }}
                    >
                      <FiLogOut />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="bm-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="bm-mobile-menu open">
            <Link to="/" className="bm-nav-link active" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link to="/for-students" className="bm-nav-link" onClick={() => setMobileMenuOpen(false)}>
              For Students
            </Link>
            <Link to="/for-academicians" className="bm-nav-link" onClick={() => setMobileMenuOpen(false)}>
              For Academicians
            </Link>
            <Link to="/for-industries" className="bm-nav-link" onClick={() => setMobileMenuOpen(false)}>
              For Industries
            </Link>
            <button
              type="button"
              className="bm-nav-link"
              onClick={() => {
                setMobileMenuOpen(false);
                if (location.pathname !== '/') navigate('/');
                setTimeout(() => {
                  const el = document.getElementById('features-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
            >
              Events
            </button>
            <button type="button" className="bm-nav-link" onClick={scrollToAbout}>
              About
            </button>

            <div className="bm-mobile-auth-actions">
              {!isAuthenticated ? (
                <>
                  <button
                    type="button"
                    className="bm-btn-login"
                    onClick={() => { setMobileMenuOpen(false); openAuthModal('login'); }}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className="bm-btn-signup"
                    onClick={() => { setMobileMenuOpen(false); openAuthModal('signup'); }}
                  >
                    Sign Up
                  </button>
                </>
              ) : (
                <Link
                  to={getPortalPathForRole(user.role)}
                  className="bm-btn-signup"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Go to {user.role.toUpperCase()} Portal
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
