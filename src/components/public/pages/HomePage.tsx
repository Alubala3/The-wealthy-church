import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import {
  Play,
  Calendar,
  BookOpen,
  MapPin,
  Heart,
  ChevronRight,
  Send,
  Radio,
  Quote,
  Clock,
  Sparkles,
  Share2,
  Check,
  Copy,
  Users,
} from 'lucide-react';
import { Sermon, DailyDevotional } from '../../../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const {
    homepage,
    devotionals,
    sermons,
    events,
    ministries,
    gallery,
    liveStream,
    socialLinks,
    settings,
    submitContactForm,
    addToast,
  } = useCMS();

  // Active Hero Slide index
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const activeSlides = homepage.heroSlider.slides.filter((s) => s.active);

  // Selected Sermon Modal
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);

  // Selected Devotional
  const [selectedDevotional, setSelectedDevotional] = useState<DailyDevotional | null>(
    devotionals.find((d) => d.status === 'published' && d.isFeatured) || devotionals[0] || null
  );

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submittingContact, setSubmittingContact] = useState(false);

  // Bank / Mobile Money Copy Feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyText = (text: string, key: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    addToast('success', 'Copied to Clipboard', `${label}: ${text}`);
    setTimeout(() => setCopiedKey(null), 3000);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.fullName || !contactForm.email || !contactForm.message) {
      addToast('warning', 'Missing Fields', 'Please complete all required fields.');
      return;
    }
    setSubmittingContact(true);
    await submitContactForm(contactForm);
    setContactForm({ fullName: '', email: '', phone: '', subject: '', message: '' });
    setSubmittingContact(false);
  };

  const activeSermons = sermons
    .filter((s) => s.status === 'published')
    .slice(0, homepage.latestSermons.limit || 3);
  const activeEvents = events
    .filter((e) => e.status === 'published')
    .slice(0, homepage.upcomingEvents.limit || 3);
  const activeMinistries = ministries
    .filter((m) => m.status === 'active')
    .slice(0, homepage.ministriesPreview.limit || 4);
  const activeGallery = gallery.slice(0, homepage.galleryPreview.limit || 6);
  const homepageSocials = socialLinks.filter((s) => s.enabled && s.locations.includes('homepage'));

  return (
    <div className="space-y-0 text-slate-800 font-sans">
      <SEOMetadata
        title="Welcome"
        description={`Welcome to ${settings.churchName}. Apostle Walter Epie welcomes you to experience kingdom glory and Jeremiah 29:11 fulfillment.`}
      />

      {/* 1. HERO SLIDER SECTION */}
      {homepage.heroSlider.active && activeSlides.length > 0 && (
        <section id="home" className="relative bg-[#1E1029] text-white overflow-hidden min-h-[580px] lg:min-h-[680px] flex items-center">
          {activeSlides.map((slide, idx) => {
            if (idx !== currentSlideIndex) return null;
            return (
              <div key={slide.id} className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-35 scale-105 transform transition duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1E1029] via-[#1E1029]/80 to-transparent" />
              </div>
            );
          })}

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                <Sparkles size={14} />
                <span>Theme Verse — Jeremiah 29:11</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif text-white leading-tight tracking-tight drop-shadow-md">
                {activeSlides[currentSlideIndex]?.title}
              </h1>

              <p className="text-base sm:text-xl text-purple-100/90 leading-relaxed max-w-2xl font-light">
                {activeSlides[currentSlideIndex]?.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate(activeSlides[currentSlideIndex]?.ctaLink || '#live-stream')}
                  className="px-6 py-3.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-xl transition shadow-xl shadow-amber-500/20 transform hover:-translate-y-0.5 flex items-center space-x-2"
                >
                  <span>{activeSlides[currentSlideIndex]?.ctaText}</span>
                  <ChevronRight size={16} />
                </button>

                <button
                  onClick={() => onNavigate('#about')}
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl border border-white/20 transition backdrop-blur-md"
                >
                  Visit Sanctuary Bamenda
                </button>
              </div>
            </div>

            {/* Slider Dots */}
            {activeSlides.length > 1 && (
              <div className="flex items-center space-x-2 mt-12">
                {activeSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlideIndex(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      i === currentSlideIndex ? 'w-8 bg-[#D4AF37]' : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. WELCOME SECTION (Apostle Walter Epie) */}
      {homepage.welcomeSection.active && (
        <section id="welcome" className="py-20 bg-white border-b border-purple-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-[#D4AF37] bg-purple-900">
                  <img
                    src={homepage.welcomeSection.pastorPhoto}
                    alt={homepage.welcomeSection.pastorName}
                    loading="lazy"
                    className="w-full h-auto max-h-[500px] object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-6 text-white">
                    <h3 className="text-xl font-bold font-serif">{homepage.welcomeSection.pastorName}</h3>
                    <p className="text-xs text-[#D4AF37] font-semibold">{homepage.welcomeSection.pastorTitle}</p>
                    <p className="text-[11px] text-slate-300 mt-1">Mankon Che Street, Bamenda, Cameroon</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="inline-block px-3.5 py-1 bg-[#5A2675]/10 text-[#5A2675] font-bold text-xs uppercase tracking-wider rounded-lg">
                  Pastoral Welcome
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#1E1029] leading-tight">
                  {homepage.welcomeSection.welcomeHeading}
                </h2>
                <p className="text-lg font-semibold text-[#5A2675]">
                  {homepage.welcomeSection.welcomeSubheading}
                </p>
                <div className="prose text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
                  <p>{homepage.welcomeSection.welcomeMessage}</p>
                </div>
                {homepage.welcomeSection.signatureText && (
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold font-serif text-[#1E1029]">
                        {homepage.welcomeSection.signatureText}
                      </p>
                      <p className="text-xs text-slate-500">{settings.churchName}</p>
                    </div>
                    <button
                      onClick={() => onNavigate('#about')}
                      className="text-xs font-bold text-[#5A2675] hover:underline"
                    >
                      Read Full Bio & Sanctuary Story →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. THEME SCRIPTURE SECTION (Jeremiah 29:11) */}
      {homepage.themeScripture.active && (
        <section className="relative py-20 bg-[#5A2675] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-15">
            <img src={homepage.themeScripture.backgroundImage} alt="Scripture Background" loading="lazy" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
            <Quote size={48} className="mx-auto text-[#D4AF37] opacity-80" />
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              {homepage.themeScripture.yearTheme}
            </p>
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-white leading-relaxed max-w-4xl mx-auto">
              "{homepage.themeScripture.verse}"
            </h2>
            <div className="inline-block px-4 py-1.5 bg-[#D4AF37] text-slate-950 font-extrabold text-sm rounded-full shadow-lg">
              {homepage.themeScripture.reference} ({homepage.themeScripture.translation})
            </div>
            <p className="text-sm text-purple-200 max-w-2xl mx-auto italic">
              {homepage.themeScripture.commentary}
            </p>
          </div>
        </section>
      )}

      {/* 4. VISION & MISSION PREVIEW */}
      {homepage.visionMission.active && (
        <section className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-purple-900/10 space-y-4 hover:shadow-md transition">
                <div className="w-12 h-12 bg-[#5A2675]/10 text-[#5A2675] rounded-2xl flex items-center justify-center font-bold text-xl">
                  👁️
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#1E1029]">
                  {homepage.visionMission.visionHeading}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {homepage.visionMission.visionText}
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-amber-500/20 space-y-4 hover:shadow-md transition">
                <div className="w-12 h-12 bg-[#D4AF37]/20 text-[#D4AF37] rounded-2xl flex items-center justify-center font-bold text-xl">
                  🚀
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#1E1029]">
                  {homepage.visionMission.missionHeading}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {homepage.visionMission.missionText}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-center text-sm font-bold uppercase tracking-wider text-slate-500">
                Pillars of Kingdom Excellence
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {homepage.visionMission.coreValues.map((val, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                    <h5 className="font-bold text-sm text-[#5A2675]">{val.title}</h5>
                    <p className="text-xs text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. LIVE STREAM SECTION */}
      {homepage.liveStreamSection.active && (
        <section id="live-stream" className="py-20 bg-[#1E1029] text-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="px-3 py-1 bg-red-600/30 text-red-400 font-bold text-xs rounded-full uppercase tracking-wider border border-red-500/30">
                {homepage.liveStreamSection.badge || 'LIVE BROADCAST'}
              </span>
              <h2 className="text-3xl font-bold font-serif text-white">
                {homepage.liveStreamSection.heading}
              </h2>
              <p className="text-sm text-purple-200">{homepage.liveStreamSection.subheading}</p>
            </div>

            <div className="max-w-4xl mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl border border-purple-900/50 relative">
              {liveStream.isLive ? (
                <div className="aspect-video w-full bg-slate-900 flex items-center justify-center relative">
                  {liveStream.youtubeVideoId ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${liveStream.youtubeVideoId}?autoplay=0`}
                      title="Live Stream"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="text-center p-8 space-y-4">
                      <Radio size={48} className="mx-auto text-red-500 animate-pulse" />
                      <h3 className="text-lg font-bold text-white">{liveStream.title}</h3>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">{liveStream.description}</p>
                      <a
                        href={liveStream.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition"
                      >
                        <Play size={14} />
                        <span>Open Stream on YouTube</span>
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="aspect-video w-full bg-slate-900 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#5A2675] flex items-center justify-center text-[#D4AF37]">
                    <Clock size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Live Broadcast Currently Offline</h3>
                  <p className="text-xs text-purple-200 max-w-md">
                    Join Apostle Walter Epie live during our weekly glory services: Sunday at 08:30 AM (GMT+1) from Mankon Che Street, Bamenda.
                  </p>
                  <button
                    onClick={() => onNavigate('#live')}
                    className="px-5 py-2.5 bg-[#D4AF37] hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl transition"
                  >
                    View Stream Schedule & Prayer Portal →
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 6. TODAY'S DEVOTIONAL SECTION */}
      {homepage.todayDevotional.active && selectedDevotional && (
        <section id="devotional" className="py-20 bg-white border-b border-purple-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="px-3.5 py-1 bg-[#D4AF37]/20 text-[#5A2675] font-bold text-xs rounded-full uppercase tracking-wider">
                {homepage.todayDevotional.badge || 'DAILY BREAD'}
              </span>
              <h2 className="text-3xl font-extrabold font-serif text-[#1E1029]">
                {homepage.todayDevotional.heading}
              </h2>
              <p className="text-sm text-slate-600">{homepage.todayDevotional.subheading}</p>
            </div>

            <div className="bg-[#F8F5FB] rounded-3xl p-6 sm:p-10 border border-purple-900/10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center space-x-3 text-xs font-semibold text-[#5A2675]">
                  <span className="px-3 py-1 bg-[#5A2675]/10 rounded-lg">{selectedDevotional.date}</span>
                  <span>By {selectedDevotional.author}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#1E1029]">
                  {selectedDevotional.title}
                </h3>

                <div className="p-4 bg-white rounded-2xl border-l-4 border-[#D4AF37] shadow-sm space-y-1">
                  <p className="text-xs font-bold text-[#5A2675] uppercase">
                    Scripture Passage: {selectedDevotional.scripturePassage}
                  </p>
                  <p className="text-sm text-slate-800 italic font-serif">"{selectedDevotional.scriptureText}"</p>
                </div>

                <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-3">
                  <p>{selectedDevotional.content}</p>
                </div>

                {homepage.todayDevotional.showPrayer && selectedDevotional.prayerPoint && (
                  <div className="p-5 bg-[#5A2675]/5 rounded-2xl border border-[#5A2675]/15 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#5A2675]">
                      🙏 Prayer Charge for Today
                    </h4>
                    <p className="text-sm text-slate-800 font-medium">{selectedDevotional.prayerPoint}</p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h4 className="text-sm font-bold text-[#1E1029] uppercase">Recent Devotionals</h4>
                  <button onClick={() => onNavigate('#devotionals')} className="text-xs font-bold text-[#5A2675] hover:underline">
                    View All →
                  </button>
                </div>
                <div className="space-y-3">
                  {devotionals.slice(0, 4).map((dev) => (
                    <div
                      key={dev.id}
                      onClick={() => setSelectedDevotional(dev)}
                      className={`p-3 rounded-xl cursor-pointer transition border ${
                        selectedDevotional.id === dev.id
                          ? 'bg-[#5A2675] text-white border-[#5A2675]'
                          : 'bg-slate-50 hover:bg-purple-50 text-slate-800 border-slate-200'
                      }`}
                    >
                      <span className="text-[10px] font-bold opacity-80 uppercase block">{dev.date}</span>
                      <h5 className="text-xs font-bold line-clamp-1 mt-0.5">{dev.title}</h5>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. LATEST SERMONS SECTION */}
      {homepage.latestSermons.active && (
        <section id="sermons" className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5A2675]">
                  {homepage.latestSermons.badge || 'MESSAGES & TEACHINGS'}
                </span>
                <h2 className="text-3xl font-extrabold font-serif text-[#1E1029] mt-1">
                  {homepage.latestSermons.heading}
                </h2>
                <p className="text-sm text-slate-600 mt-1">{homepage.latestSermons.subheading}</p>
              </div>
              <button
                onClick={() => onNavigate('#sermons')}
                className="px-5 py-2.5 bg-[#5A2675] text-white font-bold text-xs rounded-xl hover:bg-[#431c57] transition shrink-0"
              >
                Browse Full Sermon Archive →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activeSermons.map((sermon) => (
                <div
                  key={sermon.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-slate-200 flex flex-col group"
                >
                  <div className="relative aspect-video bg-slate-900 overflow-hidden">
                    <img
                      src={sermon.thumbnailUrl}
                      alt={sermon.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/10 transition" />
                    <button
                      onClick={() => setSelectedSermon(sermon)}
                      className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-[#D4AF37] text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition"
                    >
                      <Play size={20} className="ml-1 fill-slate-950" />
                    </button>
                    {sermon.duration && (
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/70 text-white text-[10px] font-bold rounded">
                        {sermon.duration}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-bold text-[#5A2675]">{sermon.seriesName}</span>
                        <span>{sermon.date}</span>
                      </div>
                      <h3 className="text-lg font-bold font-serif text-[#1E1029] group-hover:text-[#5A2675] transition line-clamp-2">
                        {sermon.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{sermon.description}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">Preacher: {sermon.speaker}</span>
                      <button
                        onClick={() => setSelectedSermon(sermon)}
                        className="text-[#5A2675] font-bold hover:underline"
                      >
                        Listen / Watch →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. MINISTRIES PREVIEW */}
      {homepage.ministriesPreview.active && (
        <section id="ministries" className="py-20 bg-white border-b border-purple-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="px-3.5 py-1 bg-[#5A2675]/10 text-[#5A2675] font-bold text-xs rounded-full uppercase tracking-wider">
                  {homepage.ministriesPreview.badge || 'KINGDOM ARMS'}
                </span>
                <h2 className="text-3xl font-extrabold font-serif text-[#1E1029] mt-2">
                  {homepage.ministriesPreview.heading}
                </h2>
                <p className="text-sm text-slate-600">{homepage.ministriesPreview.subheading}</p>
              </div>
              <button
                onClick={() => onNavigate('#ministries')}
                className="px-5 py-2.5 bg-purple-100 hover:bg-purple-200 text-[#5A2675] font-bold text-xs rounded-xl transition shrink-0"
              >
                View All Ministries & Join →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {activeMinistries.map((min) => (
                <div key={min.id} className="bg-[#F8F5FB] p-6 rounded-3xl border border-purple-900/10 space-y-4 shadow-sm hover:shadow-md transition">
                  {min.imageUrl && (
                    <img src={min.imageUrl} alt={min.name} loading="lazy" className="w-full h-36 object-cover rounded-2xl shadow-sm" />
                  )}
                  <h3 className="text-lg font-bold font-serif text-[#1E1029]">{min.name}</h3>
                  <p className="text-xs font-semibold text-[#5A2675]">Leader: {min.leaderName}</p>
                  <p className="text-xs text-slate-600 line-clamp-3">{min.description}</p>
                  <div className="pt-2 text-[11px] font-medium text-slate-500">
                    🗓️ {min.meetingSchedule}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. UPCOMING EVENTS SECTION */}
      {homepage.upcomingEvents.active && (
        <section id="events" className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="px-3.5 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full uppercase tracking-wider">
                  {homepage.upcomingEvents.badge || 'SANCTUARY CALENDAR'}
                </span>
                <h2 className="text-3xl font-extrabold font-serif text-[#1E1029] mt-2">
                  {homepage.upcomingEvents.heading}
                </h2>
                <p className="text-sm text-slate-600">{homepage.upcomingEvents.subheading}</p>
              </div>
              <button
                onClick={() => onNavigate('#events')}
                className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl transition shrink-0"
              >
                Full Calendar & Registration →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {activeEvents.map((evt) => (
                <div key={evt.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-[#5A2675] text-[#D4AF37] rounded-2xl flex flex-col items-center justify-center font-bold text-xs shrink-0">
                      <span>{new Date(evt.date).getDate()}</span>
                      <span className="uppercase text-[9px]">
                        {new Date(evt.date).toLocaleString('default', { month: 'short' })}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A2675]">
                        {evt.category}
                      </span>
                      <h3 className="text-base font-bold font-serif text-slate-900 leading-snug">{evt.title}</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3">{evt.description}</p>

                  <div className="pt-3 border-t border-slate-100 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center"><Clock size={12} className="mr-1.5 text-[#5A2675]" /> {evt.startTime} – {evt.endTime || 'Finish'}</p>
                    <p className="flex items-center"><MapPin size={12} className="mr-1.5 text-[#5A2675]" /> {evt.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. GALLERY PREVIEW */}
      {homepage.galleryPreview.active && (
        <section id="gallery" className="py-20 bg-white border-b border-purple-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="px-3.5 py-1 bg-[#D4AF37]/20 text-[#5A2675] font-bold text-xs rounded-full uppercase">
                  {homepage.galleryPreview.badge || 'GLORY MEMORIES'}
                </span>
                <h2 className="text-3xl font-extrabold font-serif text-[#1E1029] mt-2">
                  {homepage.galleryPreview.heading}
                </h2>
                <p className="text-sm text-slate-600">{homepage.galleryPreview.subheading}</p>
              </div>
              <button
                onClick={() => onNavigate('#gallery')}
                className="px-5 py-2.5 bg-[#5A2675] text-white font-bold text-xs rounded-xl hover:bg-[#431c57] transition shrink-0"
              >
                View Full Photo Gallery →
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {activeGallery.map((img) => (
                <div key={img.id} className="relative aspect-square rounded-2xl overflow-hidden group shadow-sm cursor-pointer" onClick={() => onNavigate('#gallery')}>
                  <img src={img.imageUrl} alt={img.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition p-3 flex flex-col justify-end text-white text-xs">
                    <p className="font-bold line-clamp-1">{img.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 11. GIVING SECTION */}
      {homepage.givingSection.active && (
        <section id="giving" className="py-20 bg-[#1E1029] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="px-3.5 py-1 bg-[#D4AF37] text-slate-950 font-bold text-xs rounded-full uppercase">
                Covenant Giving & Partnership
              </span>
              <h2 className="text-3xl font-extrabold font-serif text-white">
                {homepage.givingSection.heading}
              </h2>
              <p className="text-sm text-purple-200">{homepage.givingSection.subheading}</p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Bank Accounts */}
              <div className="bg-[#2D133B] p-8 rounded-3xl border border-purple-900/50 space-y-4">
                <h3 className="text-lg font-bold text-[#D4AF37] flex items-center gap-2">
                  🏦 Bank Account Transfers (Cameroon & International)
                </h3>
                <div className="space-y-4 text-xs">
                  {homepage.givingSection.bankDetails.map((b, i) => (
                    <div key={i} className="p-4 bg-[#1E1029] rounded-2xl border border-purple-900/30 space-y-2">
                      <p className="font-bold text-white text-sm">{b.bankName}</p>
                      <div className="flex items-center justify-between text-purple-200">
                        <span>Account No: <span className="font-mono text-[#D4AF37] font-bold">{b.accountNumber}</span></span>
                        <button
                          onClick={() => handleCopyText(b.accountNumber, `bank-${i}`, `${b.bankName} Account`)}
                          className="px-2 py-1 bg-purple-900/60 hover:bg-purple-800 text-xs font-bold rounded flex items-center gap-1 text-[#D4AF37]"
                        >
                          {copiedKey === `bank-${i}` ? <Check size={12} /> : <Copy size={12} />}
                          <span>{copiedKey === `bank-${i}` ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <p className="text-slate-400">Account Name: {b.accountName}</p>
                      {b.swiftCode && <p className="text-slate-400">SWIFT: {b.swiftCode}</p>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Money */}
              <div className="bg-[#2D133B] p-8 rounded-3xl border border-purple-900/50 space-y-4">
                <h3 className="text-lg font-bold text-[#D4AF37] flex items-center gap-2">
                  📱 Mobile Money (MTN / Orange Cameroon)
                </h3>
                <div className="space-y-4 text-xs">
                  {homepage.givingSection.mobileMoney.map((m, i) => (
                    <div key={i} className="p-4 bg-[#1E1029] rounded-2xl border border-purple-900/30 space-y-2">
                      <p className="font-bold text-amber-400 text-sm">{m.provider}</p>
                      <div className="flex items-center justify-between text-purple-200">
                        <span>Phone: <span className="font-mono text-[#D4AF37] font-bold">{m.phone}</span></span>
                        <button
                          onClick={() => handleCopyText(m.phone, `momo-${i}`, `${m.provider} Number`)}
                          className="px-2 py-1 bg-purple-900/60 hover:bg-purple-800 text-xs font-bold rounded flex items-center gap-1 text-[#D4AF37]"
                        >
                          {copiedKey === `momo-${i}` ? <Check size={12} /> : <Copy size={12} />}
                          <span>{copiedKey === `momo-${i}` ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <p className="text-slate-400">Account Name: {m.name}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-purple-300 italic">{homepage.givingSection.givingInstructions}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 12. CONTACT SECTION */}
      {homepage.contactSection.active && (
        <section id="contact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="px-3.5 py-1 bg-[#5A2675]/10 text-[#5A2675] font-bold text-xs rounded-full uppercase">
                Contact & Pastoral Office
              </span>
              <h2 className="text-3xl font-extrabold font-serif text-[#1E1029]">
                {homepage.contactSection.heading}
              </h2>
              <p className="text-sm text-slate-600">{homepage.contactSection.subheading}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 bg-[#F8F5FB] p-8 rounded-3xl border border-purple-900/10 shadow-sm space-y-6">
                <h3 className="text-xl font-bold font-serif text-[#1E1029]">Send a Message or Prayer Request</h3>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={contactForm.fullName}
                        onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                        placeholder="e.g. Divine Mbeng"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="your.email@example.com"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+237 677 000 000"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                      <input
                        type="text"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        placeholder="Prayer Request / Testimony"
                        className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingContact}
                    className="w-full py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-sm rounded-xl transition shadow-lg shadow-purple-900/20 flex items-center justify-center space-x-2"
                  >
                    <span>{submittingContact ? 'Submitting...' : 'Send Message'}</span>
                    <Send size={16} />
                  </button>
                </form>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="bg-[#5A2675] text-white p-8 rounded-3xl space-y-4 shadow-xl">
                  <h3 className="text-xl font-bold font-serif text-[#D4AF37]">{settings.churchName}</h3>
                  <p className="text-xs text-purple-200">Senior Pastor: {settings.seniorPastor}</p>

                  <div className="space-y-3 text-xs border-t border-purple-800 pt-4">
                    <p className="flex items-start">
                      <MapPin size={16} className="mr-2 text-[#D4AF37] shrink-0 mt-0.5" />
                      {homepage.contactSection.streetAddress}, {homepage.contactSection.city}, {homepage.contactSection.region}, {homepage.contactSection.country}
                    </p>
                    <p className="flex items-center">
                      <Clock size={16} className="mr-2 text-[#D4AF37] shrink-0" />
                      {homepage.contactSection.phone1}
                    </p>
                  </div>
                </div>

                {homepage.contactSection.googleMapsEmbedUrl && (
                  <div className="rounded-3xl overflow-hidden border border-slate-200 h-56 shadow-sm">
                    <iframe
                      src={homepage.contactSection.googleMapsEmbedUrl}
                      title="Google Maps Location"
                      className="w-full h-full border-0"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 13. SOCIAL MEDIA SECTION */}
      {homepage.socialMediaSection?.active && (
        <section className="py-16 bg-[#5A2675] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="px-3.5 py-1 bg-[#D4AF37] text-slate-950 font-bold text-xs rounded-full uppercase">
              {homepage.socialMediaSection.badge || 'CONNECT WITH US'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
              {homepage.socialMediaSection.heading || 'Stay Empowered Across Social Media'}
            </h2>
            <p className="text-sm text-purple-200 max-w-2xl mx-auto">
              {homepage.socialMediaSection.subheading || 'Follow Apostle Walter Epie for daily prophetic charges, live broadcasts, and anointed messages.'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              {homepageSocials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-white/10 hover:bg-[#D4AF37] hover:text-slate-950 text-white font-bold text-xs rounded-xl transition border border-white/20 flex items-center space-x-2"
                >
                  <span>{soc.platform}</span>
                  <span className="text-[10px] opacity-80">({soc.handle})</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 14. FOOTER CALLOUT / NEWSLETTER SECTION */}
      {homepage.footerSection?.active && homepage.footerSection.showNewsletter && (
        <section className="py-12 bg-[#2D133B] text-white border-t border-purple-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-lg font-bold font-serif text-[#D4AF37]">
                Never Miss a Prophetic Word
              </h3>
              <p className="text-xs text-purple-200">
                {homepage.footerSection.disclaimer || 'Join thousands receiving daily grace teachings from Mankon Che Street, Bamenda.'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('#contact')}
              className="px-6 py-3 bg-[#D4AF37] text-slate-950 font-extrabold text-xs rounded-xl hover:bg-amber-400 transition shadow-lg shrink-0"
            >
              Contact Pastoral Office
            </button>
          </div>
        </section>
      )}

      {/* Sermon Video Modal */}
      {selectedSermon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-100">
            <div className="relative aspect-video bg-black">
              {selectedSermon.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${selectedSermon.youtubeId}?autoplay=1`}
                  title={selectedSermon.title}
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="flex items-center justify-center h-full p-6 text-center text-white">
                  <p className="text-sm">Video preview unavailable for this message.</p>
                </div>
              )}
              <button
                onClick={() => setSelectedSermon(null)}
                className="absolute top-4 right-4 bg-black/70 text-white p-2 rounded-full hover:bg-black transition"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-3">
              <span className="text-xs font-bold uppercase text-[#5A2675]">{selectedSermon.seriesName}</span>
              <h3 className="text-xl font-bold font-serif text-slate-900">{selectedSermon.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{selectedSermon.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
