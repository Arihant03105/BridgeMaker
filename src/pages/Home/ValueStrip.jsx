import React from 'react';
import { FiBookOpen, FiUsers, FiBriefcase, FiZap } from 'react-icons/fi';
import './ValueStrip.css';

export default function ValueStrip() {
  const values = [
    {
      id: 'learn',
      title: 'Learn',
      desc: 'Gain industry-relevant skills',
      icon: <FiBookOpen />,
      class: 'learn'
    },
    {
      id: 'connect',
      title: 'Connect',
      desc: 'Collaborate with the right people',
      icon: <FiUsers />,
      class: 'connect'
    },
    {
      id: 'grow',
      title: 'Grow',
      desc: 'Explore opportunities',
      icon: <FiBriefcase />,
      class: 'grow'
    },
    {
      id: 'impact',
      title: 'Create Impact',
      desc: 'Be part of a stronger tomorrow',
      icon: <FiZap />,
      class: 'impact'
    }
  ];

  return (
    <div className="bm-value-strip-wrapper">
      <div className="container-wide">
        <div className="bm-value-strip">
          {values.map((v) => (
            <div key={v.id} className="bm-value-item">
              <div className={`bm-value-icon-box ${v.class}`}>
                {v.icon}
              </div>
              <div className="bm-value-content">
                <span className="bm-value-title">{v.title}</span>
                <span className="bm-value-desc">{v.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
