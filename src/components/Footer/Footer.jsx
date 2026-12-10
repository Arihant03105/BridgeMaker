import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Common/Logo';
import { FaLinkedin, FaTwitter, FaInstagram, FaYoutube, FaGithub } from 'react-icons/fa';
import './Footer.css';

export default function Footer({ onSelectCategory }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryNav = (cat) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
    scrollToSection('features-section');
  };

  return (
    <footer id="contact" className="bm-footer">
      <div className="container-wide">
        <div className="bm-footer-grid">
          {/* Brand Info */}
          <div className="bm-footer-brand">
            <Logo size="medium" light={true} />
            <p className="bm-footer-tagline">
              Connecting talent, academia, and industry on a unified platform to build industry-ready skills and real-world opportunities.
            </p>

            <div className="bm-footer-socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="bm-footer-social-link" title="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="bm-footer-social-link" title="Twitter / X">
                <FaTwitter />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="bm-footer-social-link" title="Instagram">
                <FaInstagram />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="bm-footer-social-link" title="YouTube">
                <FaYoutube />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="bm-footer-social-link" title="GitHub">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Column 1: For Students */}
          <div className="bm-footer-col">
            <h4 className="bm-footer-heading">For Students</h4>
            <ul className="bm-footer-list">
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('students')}>
                  Skill Assessment
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('students')}>
                  Internships & Jobs
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('students')}>
                  Resume Builder
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('students')}>
                  ATS Scanner
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('students')}>
                  Learning Roadmap
                </span>
              </li>
            </ul>
          </div>

          {/* Column 2: For Academicians */}
          <div className="bm-footer-col">
            <h4 className="bm-footer-heading">For Academicians</h4>
            <ul className="bm-footer-list">
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('academics')}>
                  Research Collaboration
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('academics')}>
                  Student Mentorship
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('academics')}>
                  Academic Analytics
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('academics')}>
                  Curriculum Updates
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('academics')}>
                  Events & Webinars
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: For Industries */}
          <div className="bm-footer-col">
            <h4 className="bm-footer-heading">For Industries</h4>
            <ul className="bm-footer-list">
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('industries')}>
                  Find Skilled Talent
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('industries')}>
                  Post Jobs & Internships
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('industries')}>
                  Industry Projects
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('industries')}>
                  Campus Hiring Drives
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => handleCategoryNav('industries')}>
                  Brand Visibility
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Platform */}
          <div className="bm-footer-col">
            <h4 className="bm-footer-heading">Platform</h4>
            <ul className="bm-footer-list">
              <li>
                <Link to="/" className="bm-footer-link" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                  Home
                </Link>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => scrollToSection('how-it-works')}>
                  How It Works
                </span>
              </li>
              <li>
                <span className="bm-footer-link" onClick={() => scrollToSection('portal-cards')}>
                  Explore Portals
                </span>
              </li>
              <li>
                <Link to="/login" className="bm-footer-link">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="bm-footer-link">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="bm-footer-bottom">
          <div>
            © {new Date().getFullYear()} Bridge Maker Inc. All rights reserved. Built with precision for students, academicians, and industries.
          </div>

          <div className="bm-footer-status">
            <span className="bm-status-dot"></span>
            <span>All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
