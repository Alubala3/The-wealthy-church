import React from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  Video,
  Calendar,
  Users,
  BookOpen,
  Inbox,
  Radio,
  Plus,
  ArrowRight,
  Clock,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';

interface AdminDashboardProps {
  onNavigateTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateTab }) => {
  const {
    sermons,
    events,
    ministries,
    devotionals,
    contactMessages,
    liveStream,
    updateLiveStreamConfig,
    resetToDefaultSeedData,
  } = useCMS();

  const unreadMessages = contactMessages.filter((m) => m.status === 'unread');
  const todayDevotional = devotionals[0];

  const stats = [
    {
      title: 'Published Sermons',
      value: sermons.filter((s) => s.status === 'published').length,
      sub: `${sermons.length} total recorded`,
      icon: Video,
      color: 'from-purple-600 to-indigo-700',
      tab: 'sermons',
    },
    {
      title: 'Daily Devotionals',
      value: devotionals.filter((d) => d.status === 'published').length,
      sub: 'Latest: Apostle Walter Epie',
      icon: BookOpen,
      color: 'from-amber-500 to-orange-600',
      tab: 'devotionals',
    },
    {
      title: 'Active Ministries',
      value: ministries.filter((m) => m.status === 'active').length,
      sub: 'Bamenda Arms',
      icon: Users,
      color: 'from-emerald-600 to-teal-700',
      tab: 'ministries',
    },
    {
      title: 'Church Events',
      value: events.filter((e) => e.status === 'published').length,
      sub: 'Conferences & Services',
      icon: Calendar,
      color: 'from-sky-600 to-blue-700',
      tab: 'events',
    },
    {
      title: 'Contact Inbox',
      value: unreadMessages.length,
      sub: `${contactMessages.length} total messages`,
      icon: Inbox,
      color: unreadMessages.length > 0 ? 'from-rose-600 to-red-700' : 'from-slate-700 to-slate-800',
      tab: 'inbox',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-[#5A2675] via-[#3D1850] to-[#1E1029] p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 z-10">
          <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider rounded-full inline-flex items-center gap-1.5">
            <Sparkles size={14} /> Theme Verse — Jeremiah 29:11
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white tracking-tight">
            THE WEALTHY CHURCH INTERNATIONAL
          </h2>
          <p className="text-xs sm:text-sm text-purple-200">
            Apostle Walter Epie • Mankon Che Street, Bamenda, Northwest Region, Cameroon
          </p>
        </div>

        {/* Live Stream Quick Switcher */}
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-purple-900/50 backdrop-blur-md z-10 flex flex-col space-y-2 shrink-0">
          <div className="flex items-center justify-between space-x-4">
            <div className="flex items-center space-x-2">
              <Radio size={16} className={liveStream.isLive ? 'text-red-500 animate-pulse' : 'text-slate-400'} />
              <span className="text-xs font-bold text-white">Live Stream Status</span>
            </div>
            <button
              onClick={() => updateLiveStreamConfig({ isLive: !liveStream.isLive })}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition ${
                liveStream.isLive
                  ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {liveStream.isLive ? '🔴 IS LIVE' : 'OFFLINE'}
            </button>
          </div>
          <p className="text-[11px] text-slate-400">
            {liveStream.isLive ? 'Sanctuary broadcast is currently streaming live!' : 'Click button to toggle live status.'}
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.title}
              onClick={() => onNavigateTab(st.tab)}
              className="bg-slate-800/80 hover:bg-slate-800 p-5 rounded-2xl border border-slate-700/80 shadow-lg cursor-pointer transition transform hover:-translate-y-1 space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">{st.title}</span>
                <div className={`p-2 rounded-xl bg-gradient-to-br ${st.color} text-white shadow-md`}>
                  <Icon size={18} />
                </div>
              </div>
              <div>
                <p className="text-3xl font-black text-white font-serif">{st.value}</p>
                <p className="text-[11px] text-slate-400 mt-1">{st.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Quick Actions Bar */}
        <div className="lg:col-span-7 bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 space-y-6">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Plus size={18} className="text-[#D4AF37]" /> Quick Publishing Actions
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <button
              onClick={() => onNavigateTab('devotionals')}
              className="p-4 bg-slate-900 hover:bg-purple-950/50 rounded-2xl border border-purple-900/40 text-left space-y-2 transition group"
            >
              <BookOpen size={20} className="text-[#D4AF37]" />
              <p className="text-xs font-bold text-white group-hover:text-[#D4AF37]">Post Devotional</p>
              <p className="text-[10px] text-slate-400">Daily bread by Apostle Walter Epie</p>
            </button>

            <button
              onClick={() => onNavigateTab('sermons')}
              className="p-4 bg-slate-900 hover:bg-purple-950/50 rounded-2xl border border-purple-900/40 text-left space-y-2 transition group"
            >
              <Video size={20} className="text-purple-400" />
              <p className="text-xs font-bold text-white group-hover:text-purple-300">Upload Sermon</p>
              <p className="text-[10px] text-slate-400">Add YouTube video or audio link</p>
            </button>

            <button
              onClick={() => onNavigateTab('events')}
              className="p-4 bg-slate-900 hover:bg-purple-950/50 rounded-2xl border border-purple-900/40 text-left space-y-2 transition group"
            >
              <Calendar size={20} className="text-sky-400" />
              <p className="text-xs font-bold text-white group-hover:text-sky-300">Schedule Event</p>
              <p className="text-[10px] text-slate-400">Conference or miracle service</p>
            </button>

            <button
              onClick={() => onNavigateTab('homepage')}
              className="p-4 bg-slate-900 hover:bg-purple-950/50 rounded-2xl border border-purple-900/40 text-left space-y-2 transition group"
            >
              <Sparkles size={20} className="text-emerald-400" />
              <p className="text-xs font-bold text-white group-hover:text-emerald-300">Edit Homepage</p>
              <p className="text-[10px] text-slate-400">All 14 homepage sections</p>
            </button>

            <button
              onClick={() => onNavigateTab('livestream')}
              className="p-4 bg-slate-900 hover:bg-purple-950/50 rounded-2xl border border-purple-900/40 text-left space-y-2 transition group"
            >
              <Radio size={20} className="text-red-400" />
              <p className="text-xs font-bold text-white group-hover:text-red-300">Live Stream Setup</p>
              <p className="text-[10px] text-slate-400">YouTube link & banner alert</p>
            </button>

            <button
              onClick={() => onNavigateTab('inbox')}
              className="p-4 bg-slate-900 hover:bg-purple-950/50 rounded-2xl border border-purple-900/40 text-left space-y-2 transition group"
            >
              <Inbox size={20} className="text-amber-400" />
              <p className="text-xs font-bold text-white group-hover:text-amber-300">Contact Inbox</p>
              <p className="text-[10px] text-slate-400">{unreadMessages.length} unread prayer requests</p>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-700/80 flex items-center justify-between">
            <span className="text-xs text-slate-400">Seed Data Reset option for demonstration</span>
            <button
              onClick={resetToDefaultSeedData}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 transition"
            >
              Restore Seed Data
            </button>
          </div>
        </div>

        {/* Today's Devotional & Inbox Highlights */}
        <div className="lg:col-span-5 space-y-6">
          {/* Today's Devotional Box */}
          {todayDevotional && (
            <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen size={14} /> Active Daily Devotional
                </span>
                <span className="text-[11px] text-slate-400">{todayDevotional.date}</span>
              </div>
              <h4 className="text-base font-bold text-white font-serif">{todayDevotional.title}</h4>
              <p className="text-xs text-slate-300 italic">
                "{todayDevotional.scripturePassage}" — {todayDevotional.scriptureText}
              </p>
              <button
                onClick={() => onNavigateTab('devotionals')}
                className="text-xs text-[#D4AF37] hover:underline font-bold flex items-center gap-1 pt-1"
              >
                <span>Edit Devotional</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          {/* Unread Contact Inbox */}
          <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-700 pb-2">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <Inbox size={14} /> Recent Prayer Requests / Messages
              </span>
              <span className="text-xs text-slate-400">{unreadMessages.length} unread</span>
            </div>

            {contactMessages.slice(0, 3).map((msg) => (
              <div
                key={msg.id}
                onClick={() => onNavigateTab('inbox')}
                className="p-3 bg-slate-900 rounded-2xl border border-slate-800 cursor-pointer hover:border-purple-800 transition space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{msg.fullName}</span>
                  <span className="text-[10px] text-slate-400">{new Date(msg.submittedAt).toLocaleTimeString()}</span>
                </div>
                <p className="text-xs text-[#D4AF37] font-medium">{msg.subject}</p>
                <p className="text-[11px] text-slate-400 line-clamp-1">{msg.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
