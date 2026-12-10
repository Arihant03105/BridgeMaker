import React, { useState } from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaGraduationCap, FaBuilding, FaUsers, FaLightbulb, FaQuoteLeft, FaUniversity } from 'react-icons/fa';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Ritik Sharma',
    title: 'B.Tech CSE, VIIT',
    role: 'Student',
    roleClass: 'student',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=80',
    quote: '"Bridge Maker helped me discover internships that matched my skills. The platform is easy to use and truly connects students with real opportunities."',
    institution: 'VIIT',
    institutionFull: 'Vishwakarma Institute of Information Technology',
    instColor: '#0062FF'
  },
  {
    id: 2,
    name: 'Dr. Neha Gupta',
    title: 'Professor, Computer Science',
    role: 'Academician',
    roleClass: 'academician',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    quote: '"Bridge Maker provides a great platform to engage with industry, mentor students and collaborate on meaningful projects. It bridges the gap between academia and real-world needs."',
    institution: 'IIT Roorkee',
    institutionFull: 'Indian Institute of Technology Roorkee',
    instColor: '#059669'
  },
  {
    id: 3,
    name: 'Aman Verma',
    title: 'HR Manager',
    role: 'Industry',
    roleClass: 'industry',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    quote: '"Bridge Maker gives us access to a pool of talented and motivated students. It simplifies our hiring process and helps us collaborate with academia effectively."',
    institution: 'TATA',
    institutionFull: 'Tata Consultancy Services',
    instColor: '#E11D48'
  }
];

export default function Testimonials() {
  const { openAuthModal } = useAuth();
  const [activeDot, setActiveDot] = useState(0);

  return (
    <section className="bm-testimonials-section">
      <div className="container-wide">
        {/* Header */}
        <div className="section-header">
          <span className="section-badge">
            <FaUsers style={{ fontSize: '0.75rem' }} />
            VOICES FROM OUR COMMUNITY
          </span>
          <h2 className="section-title">
            Trusted by Learners, Educators and <span className="highlight">Industry Leaders</span>
          </h2>
          <p className="section-subtitle">
            Real stories. Real growth. See how Bridge Maker is creating opportunities and making an impact across campuses and industries.
          </p>
        </div>

        {/* Stats Row */}
        <div className="bm-testimonial-stats">
          <div className="bm-testimonial-stat-item">
            <div className="bm-testimonial-stat-icon blue"><FaGraduationCap /></div>
            <div>
              <div className="bm-testimonial-stat-num">10K+</div>
              <div className="bm-testimonial-stat-lbl">Students Empowered</div>
            </div>
          </div>
          <div className="bm-testimonial-stat-item">
            <div className="bm-testimonial-stat-icon purple"><FaBuilding /></div>
            <div>
              <div className="bm-testimonial-stat-num">500+</div>
              <div className="bm-testimonial-stat-lbl">Academic Institutions</div>
            </div>
          </div>
          <div className="bm-testimonial-stat-item">
            <div className="bm-testimonial-stat-icon green"><FaUsers /></div>
            <div>
              <div className="bm-testimonial-stat-num">300+</div>
              <div className="bm-testimonial-stat-lbl">Industry Partners</div>
            </div>
          </div>
          <div className="bm-testimonial-stat-item">
            <div className="bm-testimonial-stat-icon amber"><FaLightbulb /></div>
            <div>
              <div className="bm-testimonial-stat-num">1K+</div>
              <div className="bm-testimonial-stat-lbl">Opportunities Created</div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards Carousel */}
        <div className="bm-testimonials-carousel-wrapper">
          <button className="bm-carousel-arrow left" onClick={() => setActiveDot(Math.max(0, activeDot - 1))} aria-label="Previous">
            <FiChevronLeft />
          </button>

          <div className="bm-testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="bm-testimonial-card">
                <span className={`bm-testimonial-role-tag ${t.roleClass}`}>{t.role}</span>

                <div className="bm-testimonial-profile">
                  <img src={t.avatar} alt={t.name} className="bm-testimonial-avatar" />
                  <div>
                    <div className="bm-testimonial-name">{t.name}</div>
                    <div className="bm-testimonial-title">{t.title}</div>
                  </div>
                </div>

                <div className="bm-testimonial-quote-icon"><FaQuoteLeft /></div>
                <p className="bm-testimonial-text">{t.quote}</p>

                <div className="bm-testimonial-institution">
                  <div className="bm-testimonial-inst-logo" style={{ color: t.instColor }}>
                    <FaUniversity />
                  </div>
                  <div>
                    <div className="bm-testimonial-inst-name">{t.institution}</div>
                    <div className="bm-testimonial-inst-full">{t.institutionFull}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="bm-carousel-arrow right" onClick={() => setActiveDot(Math.min(2, activeDot + 1))} aria-label="Next">
            <FiChevronRight />
          </button>

          {/* Dots */}
          <div className="bm-carousel-dots">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                className={`bm-carousel-dot ${activeDot === i ? 'active' : ''}`}
                onClick={() => setActiveDot(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Join Community CTA */}
        <div className="bm-join-community-banner">
          <div className="bm-join-left">
            <span className="bm-join-tag">BE A PART OF THE CHANGE</span>
            <h3 className="bm-join-heading">Join a Growing Community</h3>
            <p className="bm-join-subtitle">
              Students. Academicians. Industries. Together for a brighter tomorrow.
            </p>

            <div className="bm-join-btns">
              <button
                type="button"
                className="bm-join-btn-primary"
                onClick={() => openAuthModal('signup', ROLES.STUDENT)}
              >
                <span>Get Started</span>
                <FiArrowRight />
              </button>
              <button
                type="button"
                className="bm-join-btn-outline"
                onClick={() => {
                  const el = document.getElementById('features-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                For Students
              </button>
              <button
                type="button"
                className="bm-join-btn-outline"
                onClick={() => openAuthModal('signup', ROLES.ACADEMIC)}
              >
                For Academicians
              </button>
              <button
                type="button"
                className="bm-join-btn-outline"
                onClick={() => openAuthModal('signup', ROLES.INSTITUTION)}
              >
                For Industries
              </button>
            </div>
          </div>

          <div className="bm-join-right">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80"
              alt="Community collaboration"
              className="bm-join-image"
            />
            <div className="bm-join-handwriting">
              Different<br/>Perspectives<br/>A Brighter<br/>Tomorrow
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
