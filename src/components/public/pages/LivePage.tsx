import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Radio, Play, Clock, Send, Sparkles, MessageSquare, ShieldCheck } from 'lucide-react';

interface LivePageProps {
  onNavigate: (path: string) => void;
}

export const LivePage: React.FC<LivePageProps> = ({ onNavigate }) => {
  const { liveStream, settings, submitContactForm, addToast } = useCMS();

  const [prayerForm, setPrayerForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'Live Stream Prayer Request',
    message: '',
  });
  const [submittingPrayer, setSubmittingPrayer] = useState(false);

  const handlePrayerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerForm.fullName || !prayerForm.message) {
      addToast('warning', 'Missing Fields', 'Please enter your name and prayer request.');
      return;
    }
    setSubmittingPrayer(true);
    await submitContactForm(prayerForm);
    addToast('success', 'Prayer Request Submitted', 'Our intercessory team will join faith with Apostle Walter Epie for your miracle.');
    setPrayerForm({ fullName: '', email: '', phone: '', subject: 'Live Stream Prayer Request', message: '' });
    setSubmittingPrayer(false);
  };

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Live Broadcast & Prayer Portal"
        description={`Watch live worship services with Apostle Walter Epie from ${settings.churchName}, Bamenda, Cameroon.`}
      />
      <Breadcrumbs items={[{ label: 'Live Stream & Prayer' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-red-600/30 text-red-400 text-xs font-bold uppercase rounded-full border border-red-500/30">
            <Radio size={14} className={liveStream.isLive ? 'animate-spin' : ''} />
            <span>{liveStream.isLive ? 'BROADCAST IS LIVE NOW' : 'ONLINE SANCTUARY PORTAL'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            {liveStream.title || 'Live Stream Service — Apostle Walter Epie'}
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            Experience the miracle working power of God from Mankon Che Street, Bamenda directly on your device.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Video Player */}
        <div className="max-w-5xl mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl border border-purple-900/50">
          {liveStream.isLive ? (
            <div className="aspect-video w-full bg-slate-900 flex items-center justify-center relative">
              {liveStream.youtubeVideoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${liveStream.youtubeVideoId}?autoplay=1`}
                  title="Live Broadcast"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-8 space-y-4 text-white">
                  <Radio size={48} className="mx-auto text-red-500 animate-pulse" />
                  <h3 className="text-lg font-bold">{liveStream.title}</h3>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">{liveStream.description}</p>
                  <a
                    href={liveStream.youtubeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition"
                  >
                    <Play size={14} />
                    <span>Watch Directly on YouTube Live</span>
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="aspect-video w-full bg-slate-900 flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#5A2675] flex items-center justify-center text-[#D4AF37]">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold text-white">Broadcast Currently Offline</h3>
              <p className="text-xs text-purple-200 max-w-md">
                Our next glory service broadcasts live on Sunday at 08:30 AM (GMT+1) from Mankon Che Street, Bamenda.
              </p>
              {liveStream.scheduledStartTime && (
                <div className="px-4 py-2 bg-[#2D133B] rounded-xl text-xs text-[#D4AF37] font-semibold border border-purple-900/50">
                  Next Broadcast: {new Date(liveStream.scheduledStartTime).toLocaleString()}
                </div>
              )}
            </div>
          )}

          {/* Banner */}
          {liveStream.announcementBanner?.enabled && (
            <div className="bg-[#5A2675] px-6 py-3 text-xs text-white flex flex-wrap items-center justify-between gap-2 border-t border-purple-900">
              <span>{liveStream.announcementBanner.text}</span>
              {liveStream.announcementBanner.ctaUrl && (
                <a
                  href={liveStream.announcementBanner.ctaUrl}
                  className="px-3 py-1 bg-[#D4AF37] text-slate-950 font-bold rounded-lg text-[11px]"
                >
                  {liveStream.announcementBanner.ctaText || 'Learn More'}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Live Prayer & Schedule Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Prayer Submission Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-purple-900/10 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 text-[#5A2675]">
              <MessageSquare size={18} />
              <h3 className="text-lg font-bold font-serif text-[#1E1029]">Submit Live Prayer Request</h3>
            </div>
            <p className="text-xs text-slate-600">
              Apostle Walter Epie and the intercessory prayer tower will lay hands and agree in prayer for your request.
            </p>

            <form onSubmit={handlePrayerSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={prayerForm.fullName}
                    onChange={(e) => setPrayerForm({ ...prayerForm, fullName: e.target.value })}
                    placeholder="Your Name"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={prayerForm.phone}
                    onChange={(e) => setPrayerForm({ ...prayerForm, phone: e.target.value })}
                    placeholder="+237 677 000 000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Your Prayer Request / Testimony *</label>
                <textarea
                  required
                  rows={4}
                  value={prayerForm.message}
                  onChange={(e) => setPrayerForm({ ...prayerForm, message: e.target.value })}
                  placeholder="Share your prayer point or testimony..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>

              <button
                type="submit"
                disabled={submittingPrayer}
                className="w-full py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-md flex items-center justify-center space-x-2"
              >
                <span>{submittingPrayer ? 'Submitting...' : 'Send Prayer Request'}</span>
                <Send size={14} />
              </button>
            </form>
          </div>

          {/* Broadcast Schedule Card */}
          <div className="lg:col-span-5 bg-[#1E1029] text-white p-8 rounded-3xl space-y-6 shadow-xl border border-purple-900/50">
            <h3 className="text-lg font-bold font-serif text-[#D4AF37]">Weekly Broadcast Schedule</h3>
            <div className="space-y-4 text-xs">
              {settings.serviceTimes.map((st) => (
                <div key={st.id} className="p-3.5 bg-[#2D133B] rounded-2xl border border-purple-900/40 space-y-1">
                  <span className="font-bold text-[#D4AF37] block">{st.day}: {st.name}</span>
                  <span className="text-purple-200 block">{st.time} (GMT+1)</span>
                  <span className="text-slate-400 text-[11px] block">{st.location}</span>
                </div>
              ))}
            </div>

            <SocialShare title="Watch Apostle Walter Epie Live Stream" />
          </div>
        </div>
      </div>
    </div>
  );
};
