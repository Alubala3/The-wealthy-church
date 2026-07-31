import React from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Heart, MapPin, Sparkles, BookOpen, ShieldCheck, Users, Clock } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { homepage, settings } = useCMS();

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-10">
      <SEOMetadata
        title="About Us & Vision"
        description={`Learn about ${settings.churchName}, led by Apostle Walter Epie in Mankon Che Street, Bamenda, Cameroon.`}
      />
      <Breadcrumbs items={[{ label: 'About & Vision' }]} onNavigate={onNavigate} />

      {/* Hero Header */}
      <section className="bg-[#1E1029] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="px-3.5 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase tracking-wider rounded-full border border-[#D4AF37]/40">
            Apostolic Sanctuary in Bamenda, Cameroon
          </span>
          <h1 className="text-3xl sm:text-5xl font-black font-serif text-white">
            About {settings.churchName}
          </h1>
          <p className="text-base sm:text-lg text-purple-200 max-w-3xl mx-auto font-light leading-relaxed">
            Unlocking Kingdom Destiny, Spiritual Elevation & Excellence through the divine word of God under Senior Pastor Apostle Walter Epie.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Apostle Walter Epie Profile */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-purple-900/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border-4 border-[#D4AF37] shadow-xl">
              <img
                src={homepage.welcomeSection.pastorPhoto}
                alt={homepage.welcomeSection.pastorName}
                loading="lazy"
                className="w-full h-auto max-h-[550px] object-cover"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-xl font-bold font-serif text-[#1E1029]">{homepage.welcomeSection.pastorName}</h3>
              <p className="text-xs text-[#5A2675] font-bold">{homepage.welcomeSection.pastorTitle}</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-[#5A2675]/10 text-[#5A2675] font-bold text-xs uppercase rounded-lg">
              <Sparkles size={14} />
              <span>Senior Pastor & General Overseer</span>
            </div>

            <h2 className="text-3xl font-extrabold font-serif text-[#1E1029]">
              Anointed Ministry of Power, Prosperity & Restoration
            </h2>

            <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
              <p>
                Apostle Walter Epie is the Founder and Senior Pastor of THE WEALTHY CHURCH INTERNATIONAL and serves as the National Prayer Director of the Cameroon Kingdom Prayer Network.
              </p>
              <p>
                With a divine calling to raise a generation of prayer believers, his ministry is marked by passionate preaching, prophetic ministry, and unwavering commitment to revival. Through his leadership, countless lives have experienced healing, transformation, and a renewed passion for Jesus Christ.
              </p>
              <p>
                Together with Pastor Brendaline Epie Akwani, they continue to serve God's people with humility, excellence, and love.
              </p>
              <blockquote className="p-4 bg-[#F8F5FB] border-l-4 border-[#D4AF37] rounded-r-2xl font-serif italic text-[#5A2675] font-semibold">
                "{homepage.themeScripture.verse}" — {homepage.themeScripture.reference}
              </blockquote>
            </div>

            <SocialShare title={`About ${homepage.welcomeSection.pastorName}`} />
          </div>
        </section>

        {/* Vision & Mission Detailed */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-purple-900/10 shadow-sm space-y-4">
            <div className="w-12 h-12 bg-[#5A2675] text-[#D4AF37] rounded-2xl flex items-center justify-center font-black text-xl">
              👁️
            </div>
            <h3 className="text-2xl font-bold font-serif text-[#1E1029]">{homepage.visionMission.visionHeading}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{homepage.visionMission.visionText}</p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-amber-500/20 shadow-sm space-y-4">
            <div className="w-12 h-12 bg-[#D4AF37] text-slate-950 rounded-2xl flex items-center justify-center font-black text-xl">
              🚀
            </div>
            <h3 className="text-2xl font-bold font-serif text-[#1E1029]">{homepage.visionMission.missionHeading}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{homepage.visionMission.missionText}</p>
          </div>
        </section>

        {/* Statement of Faith */}
        <section className="bg-[#1E1029] text-white rounded-3xl p-8 sm:p-12 space-y-8 shadow-xl">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 bg-[#D4AF37] text-slate-950 text-xs font-bold uppercase rounded-full">
              Pillars of Doctrine
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">Our Statement of Faith</h2>
            <p className="text-xs text-purple-200">Grounded strictly in the unchanging truth of the Holy Scriptures.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs text-purple-100">
            <div className="p-5 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-2">
              <h4 className="text-sm font-bold text-[#D4AF37]">1. The Holy Scriptures</h4>
              <p className="text-slate-300 leading-relaxed">We believe the Bible is the inspired, infallible Word of God, the supreme authority in faith and divine conduct.</p>
            </div>
            <div className="p-5 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-2">
              <h4 className="text-sm font-bold text-[#D4AF37]">2. The Holy Trinity</h4>
              <p className="text-slate-300 leading-relaxed">We believe in one God eternally existent in three persons: God the Father, God the Son (Jesus Christ), and God the Holy Spirit.</p>
            </div>
            <div className="p-5 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-2">
              <h4 className="text-sm font-bold text-[#D4AF37]">3. Salvation by Grace</h4>
              <p className="text-slate-300 leading-relaxed">We believe salvation is received through repentance and faith in the completed work of Jesus Christ on the cross.</p>
            </div>
            <div className="p-5 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-2">
              <h4 className="text-sm font-bold text-[#D4AF37]">4. Kingdom Dominion</h4>
              <p className="text-slate-300 leading-relaxed">We believe believers are redeemed to walk in righteousness, health, covenant prosperity, and purposeful influence.</p>
            </div>
            <div className="p-5 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-2">
              <h4 className="text-sm font-bold text-[#D4AF37]">5. Holy Ghost Empowerment</h4>
              <p className="text-slate-300 leading-relaxed">We believe in the baptism of the Holy Spirit with the evidence of speaking in tongues and spiritual gifts.</p>
            </div>
            <div className="p-5 bg-[#2D133B] rounded-2xl border border-purple-900/50 space-y-2">
              <h4 className="text-sm font-bold text-[#D4AF37]">6. The Second Coming</h4>
              <p className="text-slate-300 leading-relaxed">We believe in the personal, imminent return of our Lord Jesus Christ and the eternal reign of His saints.</p>
            </div>
          </div>
        </section>

        {/* Location & Sanctuary Info */}
        <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-xl font-bold font-serif text-[#1E1029]">Visit Main Sanctuary Bamenda</h3>
            <p className="text-xs text-slate-600 flex items-center">
              <MapPin size={14} className="text-[#5A2675] mr-1 shrink-0" />
              {settings.contactInfo.street}, {settings.contactInfo.city}, {settings.contactInfo.region}, Cameroon
            </p>
          </div>
          <button
            onClick={() => onNavigate('#contact')}
            className="px-6 py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-md shrink-0"
          >
            Get Directions & Service Hours →
          </button>
        </section>
      </div>
    </div>
  );
};
