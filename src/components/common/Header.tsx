import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { useAuth } from '../../context/AuthContext';
import { Search, Radio, Shield, Menu, X, Phone, MapPin, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
  currentView: 'public' | 'admin';
  onNavigatePublic: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenAdmin,
  currentView,
  onNavigatePublic,
}) => {
  const { settings, liveStream, socialLinks } = useCMS();
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [mediaDropdownOpen, setMediaDropdownOpen] = useState(false);

  // Social links for header
  const headerSocials = socialLinks.filter((s) => s.enabled && s.locations.includes('header'));

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-purple-900/10">
      {/* Top Notification / Contact Bar */}
      <div className="bg-[#1E1029] text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-purple-200">
              <MapPin size={12} className="text-[#D4AF37] mr-1 shrink-0" />
              {settings.contactInfo.street}, {settings.contactInfo.city}, Cameroon
            </span>
            <span className="hidden sm:inline-flex items-center text-purple-200">
              <Phone size={12} className="text-[#D4AF37] mr-1 shrink-0" />
              {settings.contactInfo.phonePrimary}
            </span>
          </div>

          <div className="flex items-center space-x-3 text-[11px]">
            <span className="hidden md:inline-block text-[#D4AF37] font-semibold italic">
              Jeremiah 29:11 — "Plans to Prosper You"
            </span>
            {headerSocials.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#D4AF37] transition font-medium"
              >
                {soc.platform}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Identity */}
        <div
          onClick={() => onNavigatePublic('#home')}
          className="flex items-center space-x-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5A2675] to-[#3B174F] flex items-center justify-center text-[#D4AF37] font-black text-xl shadow-md group-hover:scale-105 transition transform border border-[#D4AF37]/30">
            W
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black tracking-tight text-[#1E1029] leading-tight group-hover:text-[#5A2675] transition font-serif">
              {settings.churchName}
            </h1>
            <p className="text-[11px] font-semibold text-[#D4AF37] tracking-wider uppercase">
              Senior Pastor: {settings.seniorPastor}
            </p>
          </div>
        </div>

        {/* Clean Streamlined Navigation Items (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-slate-700">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); onNavigatePublic('#home'); }}
            className="hover:text-[#5A2675] transition py-1 relative group"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </a>

          {/* About Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setAboutDropdownOpen(true)}
            onMouseLeave={() => setAboutDropdownOpen(false)}
          >
            <button
              onClick={() => onNavigatePublic('#welcome')}
              className="flex items-center space-x-1 hover:text-[#5A2675] transition py-1 relative group"
            >
              <span>About</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${aboutDropdownOpen ? 'rotate-180 text-[#5A2675]' : ''}`} />
            </button>
            {aboutDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <a
                  href="#welcome"
                  onClick={(e) => { e.preventDefault(); onNavigatePublic('#welcome'); setAboutDropdownOpen(false); }}
                  className="block px-4 py-2 text-xs font-bold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl mx-1"
                >
                  About & Vision
                </a>
                <a
                  href="#ministries"
                  onClick={(e) => { e.preventDefault(); onNavigatePublic('#ministries'); setAboutDropdownOpen(false); }}
                  className="block px-4 py-2 text-xs font-bold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl mx-1"
                >
                  Our Ministries
                </a>
                <a
                  href="#gallery"
                  onClick={(e) => { e.preventDefault(); onNavigatePublic('#gallery'); setAboutDropdownOpen(false); }}
                  className="block px-4 py-2 text-xs font-bold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl mx-1"
                >
                  Photo Gallery
                </a>
              </div>
            )}
          </div>

          {/* Media & Word Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMediaDropdownOpen(true)}
            onMouseLeave={() => setMediaDropdownOpen(false)}
          >
            <button
              onClick={() => onNavigatePublic('#sermons')}
              className="flex items-center space-x-1 hover:text-[#5A2675] transition py-1 relative group"
            >
              <span>Word & Media</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${mediaDropdownOpen ? 'rotate-180 text-[#5A2675]' : ''}`} />
            </button>
            {mediaDropdownOpen && (
              <div className="absolute top-full left-0 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <a
                  href="#sermons"
                  onClick={(e) => { e.preventDefault(); onNavigatePublic('#sermons'); setMediaDropdownOpen(false); }}
                  className="block px-4 py-2 text-xs font-bold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl mx-1"
                >
                  Sermon Library
                </a>
                <a
                  href="#devotional"
                  onClick={(e) => { e.preventDefault(); onNavigatePublic('#devotional'); setMediaDropdownOpen(false); }}
                  className="block px-4 py-2 text-xs font-bold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl mx-1"
                >
                  Daily Devotionals
                </a>
                <a
                  href="#live-stream"
                  onClick={(e) => { e.preventDefault(); onNavigatePublic('#live-stream'); setMediaDropdownOpen(false); }}
                  className="block px-4 py-2 text-xs font-bold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl mx-1"
                >
                  Live Stream Sanctuary
                </a>
              </div>
            )}
          </div>

          <a
            href="#events"
            onClick={(e) => { e.preventDefault(); onNavigatePublic('#events'); }}
            className="hover:text-[#5A2675] transition py-1 relative group"
          >
            Events
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </a>

          <a
            href="#giving"
            onClick={(e) => { e.preventDefault(); onNavigatePublic('#giving'); }}
            className="hover:text-[#5A2675] transition py-1 relative group"
          >
            Give
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </a>

          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); onNavigatePublic('#contact'); }}
            className="hover:text-[#5A2675] transition py-1 relative group"
          >
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Prayer Request Quick Action */}
          <button
            onClick={() => onNavigatePublic('#contact')}
            className="hidden sm:flex items-center space-x-1 px-3 py-1.5 bg-[#5A2675] hover:bg-[#431c57] text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-xs font-bold transition shadow-sm"
          >
            <span>🙏 Prayer Request</span>
          </button>

          {/* Live Indicator */}
          {liveStream.isLive && (
            <a
              href="#live-stream"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePublic('#live-stream');
              }}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 bg-red-600 text-white rounded-full text-xs font-bold animate-pulse shadow-md hover:bg-red-700 transition"
            >
              <Radio size={14} className="animate-spin" />
              <span>LIVE</span>
            </a>
          )}

          {/* Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-slate-600 hover:text-[#5A2675] hover:bg-purple-50 rounded-xl transition"
            title="Global Search"
          >
            <Search size={18} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-[#5A2675] rounded-xl"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3 animate-slide-down">
          <div className="grid grid-cols-2 gap-2">
            {settings.navigation.map((item) => (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePublic(item.path);
                  setMobileMenuOpen(false);
                }}
                className="block px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-purple-50 hover:text-[#5A2675] rounded-xl"
              >
                {item.label}
              </a>
            ))}
          </div>
          {liveStream.isLive && (
            <a
              href="#live-stream"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePublic('#live-stream');
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 bg-red-600 text-white rounded-xl text-sm font-bold shadow-md"
            >
              <Radio size={16} />
              <span>WATCH LIVE SANCTUARY STREAM</span>
            </a>
          )}
        </div>
      )}
    </header>
  );
};
