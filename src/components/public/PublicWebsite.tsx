import React, { useState, useEffect } from 'react';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DevotionalsPage } from './pages/DevotionalsPage';
import { SermonsPage } from './pages/SermonsPage';
import { EventsPage } from './pages/EventsPage';
import { MinistriesPage } from './pages/MinistriesPage';
import { GalleryPage } from './pages/GalleryPage';
import { LivePage } from './pages/LivePage';
import { GivePage } from './pages/GivePage';
import { ContactPage } from './pages/ContactPage';
import { SearchPage } from './pages/SearchPage';

interface PublicWebsiteProps {
  onNavigate: (path: string) => void;
  activePath?: string;
}

export const PublicWebsite: React.FC<PublicWebsiteProps> = ({ onNavigate, activePath = 'home' }) => {
  const [currentPage, setCurrentPage] = useState<string>('home');

  useEffect(() => {
    if (!activePath) return;
    const cleanPath = activePath.replace('#', '').toLowerCase();

    if (['home', 'welcome'].includes(cleanPath)) {
      setCurrentPage('home');
    } else if (cleanPath === 'about') {
      setCurrentPage('about');
    } else if (['devotionals', 'devotional', 'today-devotional'].includes(cleanPath)) {
      setCurrentPage('devotionals');
    } else if (['sermons', 'messages'].includes(cleanPath)) {
      setCurrentPage('sermons');
    } else if (['events', 'calendar'].includes(cleanPath)) {
      setCurrentPage('events');
    } else if (['ministries', 'arms'].includes(cleanPath)) {
      setCurrentPage('ministries');
    } else if (['gallery', 'photos'].includes(cleanPath)) {
      setCurrentPage('gallery');
    } else if (['live', 'live-stream', 'broadcast'].includes(cleanPath)) {
      setCurrentPage('live');
    } else if (['give', 'giving', 'partner'].includes(cleanPath)) {
      setCurrentPage('give');
    } else if (['contact', 'office'].includes(cleanPath)) {
      setCurrentPage('contact');
    } else if (cleanPath === 'search') {
      setCurrentPage('search');
    } else {
      // Default to homepage and scroll to element if present
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(cleanPath);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePath]);

  const handlePageNavigation = (path: string) => {
    onNavigate(path);
  };

  switch (currentPage) {
    case 'about':
      return <AboutPage onNavigate={handlePageNavigation} />;
    case 'devotionals':
      return <DevotionalsPage onNavigate={handlePageNavigation} />;
    case 'sermons':
      return <SermonsPage onNavigate={handlePageNavigation} />;
    case 'events':
      return <EventsPage onNavigate={handlePageNavigation} />;
    case 'ministries':
      return <MinistriesPage onNavigate={handlePageNavigation} />;
    case 'gallery':
      return <GalleryPage onNavigate={handlePageNavigation} />;
    case 'live':
      return <LivePage onNavigate={handlePageNavigation} />;
    case 'give':
      return <GivePage onNavigate={handlePageNavigation} />;
    case 'contact':
      return <ContactPage onNavigate={handlePageNavigation} />;
    case 'search':
      return <SearchPage onNavigate={handlePageNavigation} />;
    case 'home':
    default:
      return <HomePage onNavigate={handlePageNavigation} />;
  }
};
