import React from 'react';
import { useAuth, ROLES } from '../../context/AuthContext';
import {
  FiShield,
  FiCpu,
  FiZap,
  FiGlobe,
  FiLock,
  FiBarChart,
  FiHeadphones,
  FiAward,
  FiArrowRight
} from 'react-icons/fi';
import './FeaturesSection.css';

export default function PlatformHighlightsGrid() {
  const { openAuthModal } = useAuth();

  const highlights = [
    {
      id: 'ai-matching',
      title: 'AI Smart Match Engine',
      desc: 'Connect students, academic projects, and industry hiring with high-precision machine intelligence.',
      icon: <FiCpu />,
      color: 'blue'
    },
    {
      id: 'verified-credentials',
      title: 'Verified Skill Credentials',
      desc: 'Tamper-proof academic achievements and skill assessment certificates recognized across industries.',
      icon: <FiShield />,
      color: 'green'
    },
    {
      id: 'instant-collaboration',
      title: 'Real-Time Collaboration',
      desc: 'Seamless video meetings, live document sharing, and mentorship chats directly on the platform.',
      icon: <FiZap />,
      color: 'purple'
    },
    {
      id: 'global-network',
      title: 'Global Academic Network',
      desc: 'Reach thousands of top-tier universities, research centers, and corporate hiring partners globally.',
      icon: <FiGlobe />,
      color: 'amber'
    },
    {
      id: 'enterprise-security',
      title: 'Enterprise-Grade Security',
      desc: 'Role-based access controls, encrypted messaging, and compliant data governance across all portals.',
      icon: <FiLock />,
      color: 'red'
    },
    {
      id: 'deep-analytics',
      title: 'Predictive Trend Analytics',
      desc: 'Gain real-time intelligence on emerging industry skill demands and academic curriculum alignment.',
      icon: <FiBarChart />,
      color: 'cyan'
    }
  ];

  return (
    <div className="bm-features-grid cols-3">
      {highlights.map((h) => (
        <div
          key={h.id}
          className="bm-feature-card"
          onClick={() => openAuthModal('signup', ROLES.STUDENT)}
          title={`Learn more about ${h.title}`}
        >
          <div className="bm-feature-card-top">
            <div className={`bm-feature-icon-box ${h.color}`}>
              {h.icon}
            </div>
            <h3 className="bm-feature-name">{h.title}</h3>
          </div>

          <p className="bm-feature-description">{h.desc}</p>

          <div className="bm-feature-card-bottom">
            <div className="bm-feature-arrow-link">
              <FiArrowRight />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
