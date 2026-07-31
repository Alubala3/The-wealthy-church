import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CMSProvider } from './context/CMSContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { ToastNotificationContainer } from './components/common/ToastNotification';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { PublicWebsite } from './components/public/PublicWebsite';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { HomepageManager } from './components/admin/HomepageManager';
import { DevotionalsManager } from './components/admin/DevotionalsManager';
import { SermonsManager } from './components/admin/SermonsManager';
import { EventsManager } from './components/admin/EventsManager';
import { MinistriesManager } from './components/admin/MinistriesManager';
import { GalleryManager } from './components/admin/GalleryManager';
import { LiveStreamManager } from './components/admin/LiveStreamManager';
import { SocialMediaManager } from './components/admin/SocialMediaManager';
import { WebsiteSettingsManager } from './components/admin/WebsiteSettingsManager';
import { ContactInboxManager } from './components/admin/ContactInboxManager';
import { AdminLoginPage } from './components/admin/AdminLoginPage';
import { AccessDeniedPage } from './components/admin/AccessDeniedPage';
import { Loader2 } from 'lucide-react';

function MainAppContent() {
  const { user, isAuthenticated, isLoading } = useAuth();

  // App View State ('public' or 'admin')
  const [currentView, setCurrentView] = useState<'public' | 'admin'>('public');
  const [activePublicPath, setActivePublicPath] = useState<string>('home');

  // Active Admin Tab
  const [adminTab, setAdminTab] = useState<string>('dashboard');

  // Search Modal
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  // Sync route hashes (e.g. #admin or #login)
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#admin' || hash === '#login' || window.location.pathname.startsWith('/admin')) {
        setCurrentView('admin');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const handlePublicNavigate = (path: string) => {
    const clean = path.replace('#', '').toLowerCase();
    if (clean === 'admin' || clean === 'login') {
      setCurrentView('admin');
    } else {
      setCurrentView('public');
      setActivePublicPath(path);
    }
  };

  const allowedRoles = ['super_admin', 'editor', 'media', 'media_team'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Public Header */}
      {currentView === 'public' && (
        <Header
          onOpenSearch={() => setSearchModalOpen(true)}
          onOpenAdmin={() => setCurrentView('admin')}
          currentView={currentView}
          onNavigatePublic={handlePublicNavigate}
        />
      )}

      {/* VIEW 1: PUBLIC WEBSITE */}
      {currentView === 'public' ? (
        <main className="flex-1">
          <PublicWebsite onNavigate={handlePublicNavigate} activePath={activePublicPath} />
          <Footer onNavigatePublic={handlePublicNavigate} />
        </main>
      ) : (
        /* VIEW 2: PROTECTED ADMIN ENGINE */
        isLoading ? (
          <div className="min-h-screen bg-[#130B1C] flex flex-col items-center justify-center p-4 text-[#D4AF37]">
            <Loader2 size={36} className="animate-spin mb-3" />
            <p className="text-xs font-bold uppercase tracking-widest text-slate-300">
              Verifying Administrator Credentials...
            </p>
          </div>
        ) : !isAuthenticated || !user ? (
          <AdminLoginPage onReturnToPublic={() => handlePublicNavigate('#home')} />
        ) : !allowedRoles.includes(user.role) ? (
          <AccessDeniedPage onReturnToPublic={() => handlePublicNavigate('#home')} />
        ) : (
          <AdminLayout
            currentTab={adminTab}
            onTabChange={(tab) => setAdminTab(tab)}
            onSwitchToPublic={() => handlePublicNavigate('#home')}
          >
            {adminTab === 'dashboard' && <AdminDashboard onNavigateTab={(t) => setAdminTab(t)} />}
            {adminTab === 'homepage' && <HomepageManager />}
            {adminTab === 'devotionals' && <DevotionalsManager />}
            {adminTab === 'sermons' && <SermonsManager />}
            {adminTab === 'events' && <EventsManager />}
            {adminTab === 'ministries' && <MinistriesManager />}
            {adminTab === 'livestream' && <LiveStreamManager />}
            {adminTab === 'gallery' && <GalleryManager />}
            {adminTab === 'social' && <SocialMediaManager />}
            {adminTab === 'inbox' && <ContactInboxManager />}
            {adminTab === 'settings' && <WebsiteSettingsManager />}
          </AdminLayout>
        )
      )}

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={handlePublicNavigate}
      />

      {/* Toast Notifications */}
      <ToastNotificationContainer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CMSProvider>
        <MainAppContent />
      </CMSProvider>
    </AuthProvider>
  );
}
