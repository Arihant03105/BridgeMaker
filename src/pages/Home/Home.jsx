import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import HeroSection from './HeroSection';
import ValueStrip from './ValueStrip';
import HowItWorks from './HowItWorks';
import PortalCards from './PortalCards';
import PlatformHighlights from './PlatformHighlights';
import FeaturesSection from './FeaturesSection';
import Testimonials from './Testimonials';
import AboutSection from './AboutSection';
import Footer from '../../components/Footer/Footer';
import AuthModal from '../../components/Auth/AuthModal';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('students');

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="bm-home-wrapper">
      {/* Top Navbar */}
      <Navbar onSelectCategory={handleSelectCategory} />

      {/* Main Content */}
      <main>
        {/* 1. Hero Section (Headline, CTAs, Stats, 3-Node Interactive Diagram) */}
        <HeroSection onSelectCategory={handleSelectCategory} />

        {/* 2. 4-Pillar Value Strip (Learn, Connect, Grow, Create Impact) */}
        <ValueStrip />

        {/* 3. How It Works (4 Steps) */}
        <HowItWorks />

        {/* 4. Built for Every Learner and Leader (3 Portals Cards) */}
        <PortalCards onSelectCategory={handleSelectCategory} />

        {/* 5. Platform Highlights (Screenshot 1: 9 unified feature cards + Growing Together ecosystem banner) */}
        <PlatformHighlights />

        {/* 6. Features Section (Tabbed: Students, Academicians, Industries, Highlights) */}
        <FeaturesSection
          selectedCategory={selectedCategory}
          onTabChange={setSelectedCategory}
        />

        {/* 7. Voices From Our Community (Screenshot 2: Stats, 3 Testimonial Cards + Join Community CTA) */}
        <Testimonials />

        {/* 8. About Bridge Maker (Screenshot 3: Building Bridges Between Talent and Opportunity + Mission & Vision) */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer onSelectCategory={handleSelectCategory} />

      {/* Global Auth Modal */}
      <AuthModal />
    </div>
  );
}
