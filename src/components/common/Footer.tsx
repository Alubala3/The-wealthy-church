import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { MapPin, Phone, Mail, Heart, Send } from 'lucide-react';

interface FooterProps {
  onNavigatePublic: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePublic }) => {
  const { settings, socialLinks, addToast } = useCMS();
  const [email, setEmail] = useState('');

  const footerSocials = socialLinks.filter((s) => s.enabled && s.locations.includes('footer'));

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    addToast('success', 'Subscribed!', 'Thank you for joining our prayer and sermon updates mailing list.');
    setEmail('');
  };

  return (
    <footer className="bg-[#1E1029] text-slate-300 pt-16 pb-12 border-t-4 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Brand & Theme */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#5A2675] flex items-center justify-center text-[#D4AF37] font-black text-xl border border-[#D4AF37]/40 shadow-lg">
              W
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white font-serif tracking-tight">
                {settings.churchName}
              </h2>
              <p className="text-xs text-[#D4AF37] font-semibold">{settings.seniorPastor}</p>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{settings.footer.aboutText}</p>
          <div className="p-3 bg-[#2D133B] border border-purple-900/50 rounded-xl">
            <p className="text-[11px] font-semibold text-[#D4AF37] uppercase tracking-wider">
              Theme Scripture
            </p>
            <p className="text-xs text-purple-100 font-serif italic mt-1">
              "For I know the plans I have for you," declares the LORD... — Jeremiah 29:11
            </p>
          </div>
        </div>

        {/* Col 2: Service Times */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#D4AF37]/30 pb-2">
            Weekly Services
          </h3>
          <ul className="space-y-3 text-xs">
            {settings.serviceTimes.map((st) => (
              <li key={st.id} className="bg-[#2D133B]/60 p-2.5 rounded-lg border border-purple-900/30">
                <span className="font-bold text-[#D4AF37] block">{st.day}: {st.name}</span>
                <span className="text-slate-300 block mt-0.5">{st.time}</span>
                <span className="text-slate-400 text-[11px] block">{st.location}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact & Location */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#D4AF37]/30 pb-2">
            Sanctuary Address
          </h3>
          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex items-start space-x-2.5">
              <MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                {settings.contactInfo.street}, {settings.contactInfo.city}, {settings.contactInfo.region}, {settings.contactInfo.country}
              </span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Phone size={16} className="text-[#D4AF37] shrink-0" />
              <span>{settings.contactInfo.phonePrimary}</span>
            </div>
            <div className="flex items-center space-x-2.5">
              <Mail size={16} className="text-[#D4AF37] shrink-0" />
              <span>{settings.contactInfo.email}</span>
            </div>
          </div>

          <div className="pt-2">
            <h4 className="text-xs font-bold text-white uppercase mb-2">Social Connection</h4>
            <div className="flex flex-wrap gap-2">
              {footerSocials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 bg-[#2D133B] hover:bg-[#5A2675] text-[#D4AF37] text-xs rounded-lg transition border border-purple-900/40"
                >
                  {soc.platform}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Col 4: Newsletter */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-[#D4AF37]/30 pb-2">
            Devotional Newsletter
          </h3>
          <p className="text-xs text-slate-400">
            Subscribe to receive daily devotionals by Apostle Walter Epie directly in your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-3.5 py-2 bg-[#2D133B] border border-purple-900/50 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            />
            <button
              type="submit"
              className="w-full py-2 bg-[#D4AF37] text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition flex items-center justify-center space-x-1.5 shadow-md"
            >
              <span>Subscribe Now</span>
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-purple-900/50 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>{settings.footer.copyright}</p>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onNavigatePublic('#admin')}
            className="hover:text-[#D4AF37] transition text-slate-500 hover:underline"
          >
            Staff Portal
          </button>
          <p className="flex items-center text-slate-400">
            Powered by <Heart size={12} className="text-rose-500 mx-1 fill-rose-500" /> Firebase Church CMS
          </p>
        </div>
      </div>
    </footer>
  );
};
