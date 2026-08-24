import React, { useState, useEffect } from 'react';
import { UserProfile, ThemeMode } from '../types';
import { Sparkles, Edit3, Menu, X, ArrowUpRight, Palette } from 'lucide-react';

interface NavbarProps {
  profile: UserProfile;
  theme: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  onOpenProfileEdit: () => void;
  onOpenGame: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  theme,
  onThemeChange,
  onOpenProfileEdit,
  onOpenGame,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ТАНИЛЦУУЛГА', href: '#about' },
    { name: 'ҮЙЛЧИЛГЭЭ', href: '#services' },
    { name: 'БҮТЭЭЛҮҮД', href: '#portfolio' },
    { name: '🎮 МИНИЙ ТОГЛООМУУД', href: '#games' },
    { name: 'ТОО БАРИМТ', href: '#testimonials' },
    { name: 'ХОЛБОГДОХ', href: '#contact' },
  ];

  const getThemeAccentClass = () => {
    if (theme === 'purple') return 'border-purple-500/40 text-purple-400 bg-purple-950/40';
    if (theme === 'gold') return 'border-yellow-500/40 text-yellow-400 bg-yellow-950/40';
    return 'border-rose-500/40 text-rose-400 bg-rose-950/40';
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0d0a0d]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl shadow-black/80'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="group flex items-center gap-2 text-xl sm:text-2xl font-extrabold tracking-wider text-white font-heading"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-rose-200 to-rose-500">
              {profile.name}
            </span>
            <span className="inline-block w-2 h-2 rounded-full bg-rose-500 group-hover:scale-150 transition-transform duration-300"></span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold tracking-wider text-gray-300 hover:text-rose-400 transition-colors uppercase font-heading"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme selector */}
            <div className="flex items-center gap-1 bg-black/60 p-1 rounded-full border border-white/10">
              <button
                onClick={() => onThemeChange('crimson')}
                title="Crimson Theme"
                className={`w-5 h-5 rounded-full bg-rose-600 transition-transform ${
                  theme === 'crimson' ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              />
              <button
                onClick={() => onThemeChange('purple')}
                title="Purple Theme"
                className={`w-5 h-5 rounded-full bg-purple-600 transition-transform ${
                  theme === 'purple' ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              />
              <button
                onClick={() => onThemeChange('gold')}
                title="Gold Theme"
                className={`w-5 h-5 rounded-full bg-amber-500 transition-transform ${
                  theme === 'gold' ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'
                }`}
              />
            </div>

            {/* Edit Profile button */}
            <button
              onClick={onOpenProfileEdit}
              className="p-2 text-xs text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors flex items-center gap-1.5"
              title="Нэр, мэдээлэл засах"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span className="hidden xl:inline text-xs">Мэдээлэл</span>
            </button>

            {/* Contact CTA button */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white border border-rose-500/60 hover:bg-rose-600 hover:border-rose-600 rounded-md transition-all duration-300 font-heading"
            >
              <span>ХОЛБОГДОХ</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenProfileEdit}
              className="p-2 text-gray-300 bg-white/5 rounded-lg border border-white/10"
              title="Мэдээлэл засах"
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white bg-white/5 rounded-lg border border-white/10"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0d0a0d]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold tracking-wider text-gray-200 hover:text-rose-400 py-1 border-b border-white/5 font-heading"
              >
                {link.name}
              </a>
            ))}

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-xs text-gray-400">Өнгөний сэдэв:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => onThemeChange('crimson')}
                  className={`px-3 py-1 rounded text-xs font-bold text-white bg-rose-700 ${theme === 'crimson' ? 'ring-2 ring-white' : ''}`}
                >
                  Crimson
                </button>
                <button
                  onClick={() => onThemeChange('purple')}
                  className={`px-3 py-1 rounded text-xs font-bold text-white bg-purple-700 ${theme === 'purple' ? 'ring-2 ring-white' : ''}`}
                >
                  Purple
                </button>
                <button
                  onClick={() => onThemeChange('gold')}
                  className={`px-3 py-1 rounded text-xs font-bold text-white bg-amber-600 ${theme === 'gold' ? 'ring-2 ring-white' : ''}`}
                >
                  Gold
                </button>
              </div>
            </div>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-rose-600 text-white font-bold text-xs uppercase tracking-wider rounded-lg font-heading"
            >
              ХОЛБОГДОХ ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
