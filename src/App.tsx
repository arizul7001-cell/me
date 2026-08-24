import React, { useState } from 'react';
import { ThemeMode, UserProfile } from './types';
import { initialProfile, defaultServices, defaultProjects, defaultTestimonials, quizQuestions } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { GamesSection } from './components/GamesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AnimeGameModal } from './components/AnimeGameModal';
import { ProfileEditModal } from './components/ProfileEditModal';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('crimson');
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isGameOpen, setIsGameOpen] = useState<boolean>(false);
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);

  const getThemeClass = () => {
    switch (theme) {
      case 'purple':
        return 'theme-purple';
      case 'gold':
        return 'theme-gold';
      default:
        return 'theme-crimson';
    }
  };

  return (
    <div className={`min-h-screen bg-[#0d0a0d] text-gray-100 selection:bg-rose-600 selection:text-white ${getThemeClass()}`}>
      
      {/* Top Navbar */}
      <Navbar
        profile={profile}
        theme={theme}
        onThemeChange={(m) => setTheme(m)}
        onOpenProfileEdit={() => setIsEditOpen(true)}
        onOpenGame={() => setIsGameOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        profile={profile}
        theme={theme}
        onOpenGame={() => setIsGameOpen(true)}
      />

      {/* About Section */}
      <AboutSection profile={profile} />

      {/* Services Section */}
      <ServicesSection services={defaultServices} />

      {/* Portfolio Showcase Section */}
      <PortfolioSection
        projects={defaultProjects}
        onOpenGame={() => setIsGameOpen(true)}
      />

      {/* Games Section */}
      <GamesSection />

      {/* Testimonials & Stats Section */}
      <TestimonialsSection testimonials={defaultTestimonials} />

      {/* Contact Section */}
      <ContactSection profile={profile} />

      {/* Footer */}
      <Footer profile={profile} />

      {/* Interactive Game Modal */}
      {isGameOpen && (
        <AnimeGameModal
          onClose={() => setIsGameOpen(false)}
        />
      )}

      {/* Profile Info Edit Modal */}
      {isEditOpen && (
        <ProfileEditModal
          profile={profile}
          onSave={(updated) => setProfile(updated)}
          onClose={() => setIsEditOpen(false)}
        />
      )}

    </div>
  );
}
