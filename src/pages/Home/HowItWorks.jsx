import React from 'react';
import { FiBookOpen, FiUsers, FiBriefcase, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import './HowItWorks.css';

export default function HowItWorks() {
  const steps = [
    {
      step: '1',
      title: '1. Learn',
      desc: 'Build and enhance your skills with curated resources.',
      icon: <FiBookOpen />,
      class: 'step-1'
    },
    {
      step: '2',
      title: '2. Connect',
      desc: 'Collaborate with students, academicians and industry experts.',
      icon: <FiUsers />,
      class: 'step-2'
    },
    {
      step: '3',
      title: '3. Explore',
      desc: 'Discover internships, jobs, projects and learning opportunities.',
      icon: <FiBriefcase />,
      class: 'step-3'
    },
    {
      step: '4',
      title: '4. Grow',
      desc: 'Gain real-world experience and create a meaningful impact.',
      icon: <FiTrendingUp />,
      class: 'step-4'
    }
  ];

  return (
    <section id="how-it-works" className="bm-how-it-works-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-badge">HOW IT WORKS</span>
          <h2 className="section-title">
            A Simple Path to a <span className="highlight">Brighter Future</span>
          </h2>
          <p className="section-subtitle">
            Bridge Maker helps you learn, connect and grow through a unified platform.
          </p>
        </div>

        {/* 4 Steps Workflow */}
        <div className="bm-steps-container">
          {steps.map((s, idx) => (
            <React.Fragment key={s.step}>
              <div className="bm-step-card">
                <div className={`bm-step-circle ${s.class}`}>
                  {s.icon}
                </div>
                <h3 className="bm-step-title">{s.title}</h3>
                <p className="bm-step-desc">{s.desc}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="bm-step-arrow">
                  <FiArrowRight />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
