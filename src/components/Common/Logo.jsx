import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'medium', light = false, linkTo = '/' }) {
  // Size variants
  const scale = size === 'small' ? 0.75 : size === 'large' ? 1.3 : 1;

  const logoContent = (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', userSelect: 'none' }}>
      <svg
        width={48 * scale}
        height={40 * scale}
        viewBox="0 0 120 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Bridge Pillars and Deck */}
        <path
          d="M 12 65 C 35 30, 85 30, 108 65"
          stroke="#0066FF"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 16 68 L 104 68"
          stroke="#0052CC"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Bridge vertical support cables */}
        <line x1="32" y1="46" x2="32" y2="68" stroke="#00B4D8" strokeWidth="2.5" strokeDasharray="1 1" />
        <line x1="48" y1="36" x2="48" y2="68" stroke="#00B4D8" strokeWidth="2.5" strokeDasharray="1 1" />
        <line x1="60" y1="33" x2="60" y2="68" stroke="#00B4D8" strokeWidth="2.5" />
        <line x1="72" y1="36" x2="72" y2="68" stroke="#00B4D8" strokeWidth="2.5" strokeDasharray="1 1" />
        <line x1="88" y1="46" x2="88" y2="68" stroke="#00B4D8" strokeWidth="2.5" strokeDasharray="1 1" />

        {/* Walking Figures on the Bridge (Student, Academician, Industry) */}
        {/* Figure 1 (Green - Student) */}
        <circle cx="44" cy="22" r="4.5" fill="#10B981" />
        <path d="M 44 27 L 44 42 M 38 32 L 50 32 M 44 42 L 39 52 M 44 42 L 48 52" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Figure 2 (Blue with Grad Cap - Academician / Mentor in middle) */}
        <circle cx="60" cy="18" r="5" fill="#0066FF" />
        {/* Grad Cap */}
        <polygon points="60,11 68,14 60,17 52,14" fill="#0B1E3D" />
        <path d="M 60 23 L 60 40 M 53 30 L 67 30 M 60 40 L 55 52 M 60 40 L 65 52" stroke="#0066FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {/* Figure 3 (Orange with Briefcase - Industry Leader) */}
        <circle cx="76" cy="22" r="4.5" fill="#F97316" />
        <path d="M 76 27 L 76 42 M 70 32 L 82 32 M 76 42 L 72 52 M 76 42 L 80 52" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Small briefcase */}
        <rect x="83" y="34" width="6" height="5" rx="1" fill="#EA580C" />

        {/* Bold Letters B & M behind */}
        <text
          x="12"
          y="62"
          fontFamily="'Outfit', sans-serif"
          fontWeight="900"
          fontSize="40"
          fill="#0066FF"
        >
          B
        </text>
        <text
          x="78"
          y="62"
          fontFamily="'Outfit', sans-serif"
          fontWeight="900"
          fontSize="40"
          fill="#0B1E3D"
        >
          M
        </text>
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: size === 'small' ? '1.1rem' : size === 'large' ? '1.75rem' : '1.35rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: light ? '#FFFFFF' : '#0B1E3D',
            display: 'flex',
            alignItems: 'baseline',
            gap: '3px'
          }}
        >
          Bridge <span style={{ color: '#0066FF' }}>Maker</span>
        </span>
      </div>
    </div>
  );

  if (!linkTo) {
    return logoContent;
  }

  return (
    <Link to={linkTo} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
      {logoContent}
    </Link>
  );
}
