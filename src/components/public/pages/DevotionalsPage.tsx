import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Search, Calendar, BookOpen, User, Quote, Sparkles, ChevronRight } from 'lucide-react';
import { DailyDevotional } from '../../../types';

interface DevotionalsPageProps {
  onNavigate: (path: string) => void;
}

export const DevotionalsPage: React.FC<DevotionalsPageProps> = ({ onNavigate }) => {
  const { devotionals, settings } = useCMS();
  const publishedDevotionals = devotionals.filter((d) => d.status === 'published');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDevotional, setSelectedDevotional] = useState<DailyDevotional | null>(
    publishedDevotionals.find((d) => d.isFeatured) || publishedDevotionals[0] || null
  );

  const filteredDevotionals = publishedDevotionals.filter((d) => {
    const q = searchQuery.toLowerCase();
    return (
      d.title.toLowerCase().includes(q) ||
      d.scripturePassage.toLowerCase().includes(q) ||
      d.content.toLowerCase().includes(q) ||
      d.author.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title={selectedDevotional ? selectedDevotional.title : 'Daily Devotionals'}
        description={
          selectedDevotional
            ? `Daily Devotional: "${selectedDevotional.title}" — ${selectedDevotional.scripturePassage} by ${selectedDevotional.author}.`
            : `Daily Spirit-filled devotionals by Apostle Walter Epie and the ministry team at ${settings.churchName}.`
        }
      />
      <Breadcrumbs items={[{ label: 'Daily Devotionals' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase rounded-full border border-[#D4AF37]/40">
            Daily Bread & Spiritual Nourishment
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            Daily Devotionals — Apostle Walter Epie
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            Strengthen your daily walk with anointed revelations, scripture charges, and prayer declarations.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area: Devotional Reader */}
          <div className="lg:col-span-8 space-y-6">
            {selectedDevotional ? (
              <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-md border border-purple-900/10 space-y-6">
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs font-semibold text-[#5A2675]">
                  <div className="flex items-center space-x-2">
                    <Calendar size={14} className="text-[#D4AF37]" />
                    <span>{selectedDevotional.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-600">
                    <User size={14} className="text-[#5A2675]" />
                    <span>By {selectedDevotional.author}</span>
                  </div>
                  {selectedDevotional.isFeatured && (
                    <span className="px-2.5 py-0.5 bg-[#D4AF37] text-slate-950 font-extrabold text-[10px] rounded-full uppercase">
                      Featured Today
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#1E1029]">
                  {selectedDevotional.title}
                </h2>

                {/* Scripture Card */}
                <div className="p-5 bg-[#F8F5FB] rounded-2xl border-l-4 border-[#D4AF37] space-y-2">
                  <div className="flex items-center text-xs font-bold text-[#5A2675] uppercase">
                    <BookOpen size={14} className="mr-1.5" />
                    <span>Scripture Passage: {selectedDevotional.scripturePassage}</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-800 font-serif italic">
                    "{selectedDevotional.scriptureText}"
                  </p>
                </div>

                {/* Main Body Content */}
                <div className="prose text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
                  <p>{selectedDevotional.content}</p>
                </div>

                {/* Prayer Point */}
                {selectedDevotional.prayerPoint && (
                  <div className="p-5 bg-purple-50 rounded-2xl border border-purple-200 space-y-1">
                    <h4 className="text-xs font-bold text-[#5A2675] uppercase tracking-wider">
                      🙏 Prayer Charge
                    </h4>
                    <p className="text-sm text-slate-800 font-medium">{selectedDevotional.prayerPoint}</p>
                  </div>
                )}

                {/* Confession */}
                {selectedDevotional.confession && (
                  <div className="p-5 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                    <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                      🗣️ Prophetic Confession
                    </h4>
                    <p className="text-sm text-amber-950 font-serif italic">{selectedDevotional.confession}</p>
                  </div>
                )}

                {/* Social Share Bar */}
                <SocialShare title={selectedDevotional.title} />
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center text-slate-500">
                <p>No devotional selected or matches your search query.</p>
              </div>
            )}
          </div>

          {/* Sidebar: Search & Devotionals List */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-[#1E1029] uppercase border-b pb-2">
                Search Devotionals
              </h3>
              <div className="relative">
                <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by topic, scripture, date..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>

              <div className="space-y-3 pt-2 max-h-[500px] overflow-y-auto pr-1">
                {filteredDevotionals.map((dev) => (
                  <div
                    key={dev.id}
                    onClick={() => setSelectedDevotional(dev)}
                    className={`p-3.5 rounded-2xl cursor-pointer transition border ${
                      selectedDevotional?.id === dev.id
                        ? 'bg-[#5A2675] text-white border-[#5A2675] shadow-md'
                        : 'bg-slate-50 hover:bg-purple-50 text-slate-800 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] opacity-80 uppercase font-bold mb-1">
                      <span>{dev.date}</span>
                      <span>{dev.scripturePassage}</span>
                    </div>
                    <h4 className="text-xs font-bold line-clamp-1">{dev.title}</h4>
                    <p className="text-[11px] opacity-75 line-clamp-2 mt-1">{dev.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
