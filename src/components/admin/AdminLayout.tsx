import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCMS } from '../../context/CMSContext';
import {
  LayoutDashboard,
  Home,
  BookOpen,
  Video,
  Calendar,
  Users,
  Image as ImageIcon,
  Radio,
  Share2,
  Settings,
  Inbox,
  LogOut,
  ExternalLink,
  Shield,
  Menu,
  X,
  ChevronDown,
  UserCheck,
} from 'lucide-react';
import { UserRole } from '../../types';

interface AdminLayoutProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  onSwitchToPublic: () => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onTabChange,
  onSwitchToPublic,
  children,
}) => {
  const { user, role, logout, switchRoleDemo, hasPermission } = useAuth();
  const { contactMessages } = useCMS();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const unreadCount = contactMessages.filter((m) => m.status === 'unread').length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['super_admin', 'editor', 'media'] },
    { id: 'homepage', label: 'Homepage Sections', icon: Home, roles: ['super_admin', 'editor'] },
    { id: 'devotionals', label: 'Daily Devotionals', icon: BookOpen, roles: ['super_admin', 'editor'] },
    { id: 'sermons', label: 'Sermon Archive', icon: Video, roles: ['super_admin', 'editor', 'media'] },
    { id: 'events', label: 'Church Events', icon: Calendar, roles: ['super_admin', 'editor'] },
    { id: 'ministries', label: 'Church Ministries', icon: Users, roles: ['super_admin', 'editor'] },
    { id: 'livestream', label: 'Live Stream Manager', icon: Radio, roles: ['super_admin', 'editor', 'media'] },
    { id: 'gallery', label: 'Gallery & Media', icon: ImageIcon, roles: ['super_admin', 'media'] },
    { id: 'social', label: 'Social Media', icon: Share2, roles: ['super_admin', 'media'] },
    { id: 'inbox', label: 'Contact Inbox', icon: Inbox, badge: unreadCount, roles: ['super_admin', 'editor'] },
    { id: 'settings', label: 'Website Settings', icon: Settings, roles: ['super_admin'] },
  ];

  const roleLabels: Record<UserRole, { title: string; color: string }> = {
    super_admin: { title: 'Super Admin', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
    editor: { title: 'Editor / Pastor', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
    media: { title: 'Media Team', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30' },
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#1E1029] border-b border-purple-900/50 px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/10"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#5A2675] flex items-center justify-center text-[#D4AF37] font-black border border-[#D4AF37]/30">
              W
            </div>
            <div>
              <h1 className="text-sm font-black font-serif text-white tracking-tight leading-tight">
                THE WEALTHY CHURCH CMS
              </h1>
              <p className="text-[10px] text-[#D4AF37] font-semibold">Bamenda, Cameroon Portal</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* View Public Portal */}
          <button
            onClick={onSwitchToPublic}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-purple-950/80 hover:bg-purple-900 text-purple-200 text-xs font-bold rounded-xl border border-purple-800 transition"
          >
            <span>Live Portal Preview</span>
            <ExternalLink size={13} />
          </button>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-white/10 transition"
            >
              <img
                src={user?.photoURL || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'}
                alt={user?.displayName}
                className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]"
              />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-bold text-white leading-tight">{user?.displayName}</p>
                <span className={`text-[9px] px-1.5 py-0.2 font-semibold rounded uppercase border ${roleLabels[role].color}`}>
                  {roleLabels[role].title}
                </span>
              </div>
              <ChevronDown size={14} className="text-slate-400" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl p-2 z-50 text-xs space-y-2">
                <div className="p-2 border-b border-slate-700">
                  <p className="font-bold text-white">{user?.displayName}</p>
                  <p className="text-[11px] text-slate-400">{user?.email}</p>
                  <p className="text-[10px] text-[#D4AF37] mt-1">{user?.title || 'Church Leader'}</p>
                </div>

                <button
                  onClick={() => {
                    logout();
                    setProfileDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-rose-400 hover:bg-rose-500/10 rounded-xl font-bold flex items-center space-x-2 transition"
                >
                  <LogOut size={14} />
                  <span>Logout Session</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Body Grid */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-20 w-64 bg-[#1E1029] border-r border-purple-900/40 p-4 flex flex-col justify-between transform transition-transform duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="space-y-1 overflow-y-auto max-h-[calc(100vh-120px)]">
            <p className="text-[10px] font-bold text-purple-300/60 uppercase tracking-widest px-3 mb-2">
              CMS Navigation
            </p>
            {navItems.map((item) => {
              if (!hasPermission(item.roles as UserRole[])) return null;
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs transition ${
                    isActive
                      ? 'bg-[#5A2675] text-white font-bold shadow-lg shadow-purple-900/40 border border-[#D4AF37]/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon size={16} className={isActive ? 'text-[#D4AF37]' : 'text-slate-400'} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 bg-rose-500 text-white font-bold text-[10px] rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-purple-900/40">
            <div className="p-3 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-1">
              <p className="text-[11px] font-bold text-[#D4AF37]">Apostle Walter Epie</p>
              <p className="text-[10px] text-purple-200">The Wealthy Church Int. Admin</p>
            </div>
          </div>
        </aside>

        {/* Main Content View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
};
