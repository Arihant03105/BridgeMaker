import React, { useState, useEffect } from 'react';
import StudentFeaturesGrid from './StudentFeaturesGrid';
import AcademicFeaturesGrid from './AcademicFeaturesGrid';
import IndustryFeaturesGrid from './IndustryFeaturesGrid';
import PlatformHighlightsGrid from './PlatformHighlightsGrid';
import CTABanner from './CTABanner';
import { FiTrendingUp, FiChevronLeft, FiChevronRight, FiCheckCircle } from 'react-icons/fi';
import { FaGraduationCap, FaUniversity, FaIndustry, FaStar } from 'react-icons/fa';
import './FeaturesSection.css';

export default function FeaturesSection({ selectedCategory, onTabChange }) {
  const [activeTab, setActiveTab] = useState('students');
  const [widgetIndex, setWidgetIndex] = useState(0);

  // Sync with external category selection if passed from Navbar/Hero/Portals
  useEffect(() => {
    if (selectedCategory) {
      setActiveTab(selectedCategory);
    }
  }, [selectedCategory]);

  const handleTabClick = (tabKey) => {
    setActiveTab(tabKey);
    if (onTabChange) {
      onTabChange(tabKey);
    }
  };

  const widgetTips = [
    {
      title: 'Your Future Starts Here',
      desc: 'Access powerful tools, real opportunities and a supportive community.',
      progress: 45
    },
    {
      title: 'AI Resume Optimization',
      desc: 'Get matched with top internships 3x faster with intelligent resume scoring.',
      progress: 75
    },
    {
      title: 'Direct Industry Mentorship',
      desc: '1-on-1 guidance from verified professionals at Fortune 500 companies.',
      progress: 100
    }
  ];

  const handleNextWidget = () => {
    setWidgetIndex((prev) => (prev + 1) % widgetTips.length);
  };

  const handlePrevWidget = () => {
    setWidgetIndex((prev) => (prev - 1 + widgetTips.length) % widgetTips.length);
  };

  return (
    <section id="features-section" className="bm-features-section">
      <div className="container-wide">
        {/* Top Header Row with Widget */}
        <div className="bm-features-top-row">
          {/* Handwritten accent on left */}
          <div className="bm-features-handwriting">
            Learn<br />
            Connect<br />
            Grow
          </div>

          {/* Center Main Header */}
          <div className="bm-features-header-content">
            <span className="section-badge">FEATURES</span>
            <h2 className="section-title">
              Everything You Need, <span className="highlight">All in One Place</span>
            </h2>
            <p className="section-subtitle">
              From skill assessment to job opportunities, Bridge Maker gives you all the tools to learn, connect and grow — at every step of your journey.
            </p>
          </div>

          {/* Right Floating Widget ("Your Future Starts Here") */}
          <div className="bm-future-widget">
            <div className="bm-future-widget-top">
              <span className="bm-future-widget-title">
                {widgetTips[widgetIndex].title}
              </span>
              <div className="bm-future-widget-icon">
                <FiTrendingUp />
              </div>
            </div>

            <p className="bm-future-widget-desc">
              {widgetTips[widgetIndex].desc}
            </p>

            <div className="bm-future-widget-controls">
              <div className="bm-future-progress-bar">
                <div
                  className="bm-future-progress-fill"
                  style={{ width: `${widgetTips[widgetIndex].progress}%` }}
                ></div>
              </div>
              <div className="bm-future-arrows">
                <button
                  type="button"
                  className="bm-future-arrow-btn"
                  onClick={handlePrevWidget}
                  title="Previous insight"
                >
                  <FiChevronLeft />
                </button>
                <button
                  type="button"
                  className="bm-future-arrow-btn"
                  onClick={handleNextWidget}
                  title="Next insight"
                >
                  <FiChevronRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Category Tabs Switcher */}
        <div className="bm-feature-tabs-wrapper">
          <div className="bm-feature-tabs">
            <button
              type="button"
              className={`bm-feature-tab-btn ${activeTab === 'students' ? 'active' : ''}`}
              onClick={() => handleTabClick('students')}
            >
              <FaGraduationCap />
              <span>For Students</span>
            </button>

            <button
              type="button"
              className={`bm-feature-tab-btn ${activeTab === 'academics' ? 'active' : ''}`}
              onClick={() => handleTabClick('academics')}
            >
              <FaUniversity />
              <span>For Academicians</span>
            </button>

            <button
              type="button"
              className={`bm-feature-tab-btn ${activeTab === 'industries' ? 'active' : ''}`}
              onClick={() => handleTabClick('industries')}
            >
              <FaIndustry />
              <span>For Industries</span>
            </button>

            <button
              type="button"
              className={`bm-feature-tab-btn ${activeTab === 'highlights' ? 'active' : ''}`}
              onClick={() => handleTabClick('highlights')}
            >
              <FaStar />
              <span>Platform Highlights</span>
            </button>
          </div>
        </div>

        {/* Category Header (For Academic & Industry tabs matching Screenshots 4 & 5) */}
        {activeTab === 'academics' && (
          <div className="bm-category-subheader">
            <div className="bm-category-badge">
              <FaUniversity />
              <span>FOR ACADEMICIANS</span>
            </div>
            <h3 className="bm-category-title">
              Powerful Tools for <span className="highlight">Academic Excellence</span>
            </h3>
            <p className="bm-category-desc">
              Manage, mentor, collaborate and create opportunities — all in one place.
            </p>
          </div>
        )}

        {activeTab === 'industries' && (
          <div className="bm-category-subheader">
            <div className="bm-category-badge">
              <FaIndustry />
              <span>FOR INDUSTRIES</span>
            </div>
            <h3 className="bm-category-title">
              Find Talent. Collaborate. <span className="highlight">Create Impact.</span>
            </h3>
            <p className="bm-category-desc">
              Bridge Maker helps industry partners connect with talented students, collaborate with academia and drive innovation for a stronger tomorrow.
            </p>
          </div>
        )}

        {/* Feature Grid Content */}
        <div className="animate-fade-in" key={activeTab}>
          {activeTab === 'students' && <StudentFeaturesGrid />}
          {activeTab === 'academics' && <AcademicFeaturesGrid />}
          {activeTab === 'industries' && <IndustryFeaturesGrid />}
          {activeTab === 'highlights' && <PlatformHighlightsGrid />}
        </div>

        {/* Dynamic CTA Banner matching respective tab */}
        <CTABanner activeTab={activeTab} />
      </div>
    </section>
  );
}
