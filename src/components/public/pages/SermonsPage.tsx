import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Play, Download, Search, Filter, Calendar, User, FileText, Music } from 'lucide-react';
import { Sermon } from '../../../types';

interface SermonsPageProps {
  onNavigate: (path: string) => void;
}

export const SermonsPage: React.FC<SermonsPageProps> = ({ onNavigate }) => {
  const { sermons, settings } = useCMS();
  const publishedSermons = sermons.filter((s) => s.status === 'published');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeries, setSelectedSeries] = useState<string>('all');
  const [activeSermon, setActiveSermon] = useState<Sermon | null>(null);

  // Unique series names
  const seriesList = Array.from(
    new Set(publishedSermons.map((s) => s.seriesName).filter(Boolean))
  ) as string[];

  const filteredSermons = publishedSermons.filter((s) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      s.title.toLowerCase().includes(q) ||
      s.speaker.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.scriptureReference.toLowerCase().includes(q);

    const matchesSeries = selectedSeries === 'all' || s.seriesName === selectedSeries;

    return matchesSearch && matchesSeries;
  });

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Sermons & Anointed Messages"
        description={`Watch and listen to life-changing sermon archives by Apostle Walter Epie and anointed ministers at ${settings.churchName}.`}
      />
      <Breadcrumbs items={[{ label: 'Sermons' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase rounded-full border border-[#D4AF37]/40">
            Apostolic Sermon Library
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            Messages & Anointed Teachings
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            Experience the transformative power of the Word preached with boldness, signs, and wonders.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Search & Series Filter Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96">
            <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, speaker, scripture..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
            />
          </div>

          <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <Filter size={14} className="text-[#5A2675] shrink-0" />
            <span className="text-xs font-bold text-slate-600 shrink-0">Series Filter:</span>
            <button
              onClick={() => setSelectedSeries('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
                selectedSeries === 'all'
                  ? 'bg-[#5A2675] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Series
            </button>
            {seriesList.map((ser) => (
              <button
                key={ser}
                onClick={() => setSelectedSeries(ser)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 ${
                  selectedSeries === ser
                    ? 'bg-[#5A2675] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {ser}
              </button>
            ))}
          </div>
        </div>

        {/* Sermons Grid */}
        {filteredSermons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSermons.map((sermon) => (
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
                    onClick={() => setActiveSermon(sermon)}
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
                    <p className="text-xs text-[#5A2675] font-semibold italic">Ref: {sermon.scriptureReference}</p>
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{sermon.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Preacher: {sermon.speaker}</span>
                    <button
                      onClick={() => setActiveSermon(sermon)}
                      className="text-[#5A2675] font-bold hover:underline"
                    >
                      Watch Message →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-500">
            <p>No sermons found matching your query or selected series filter.</p>
          </div>
        )}
      </div>

      {/* Sermon Lightbox Modal */}
      {activeSermon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-100">
            <div className="relative aspect-video bg-black">
              {activeSermon.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeSermon.youtubeId}?autoplay=1`}
                  title={activeSermon.title}
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="flex items-center justify-center h-full p-6 text-center text-white">
                  <p className="text-sm">Video link unavailable. Audio stream link below.</p>
                </div>
              )}
              <button
                onClick={() => setActiveSermon(null)}
                className="absolute top-4 right-4 bg-black/70 text-white p-2 rounded-full hover:bg-black transition"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#5A2675] uppercase">{activeSermon.seriesName}</span>
                <span className="text-slate-500">{activeSermon.date}</span>
              </div>
              <h3 className="text-2xl font-bold font-serif text-slate-900">{activeSermon.title}</h3>
              <p className="text-xs font-bold text-slate-700">Preacher: {activeSermon.speaker}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{activeSermon.description}</p>

              {activeSermon.notesPdfUrl && (
                <a
                  href={activeSermon.notesPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 text-[#5A2675] text-xs font-bold rounded-xl border border-purple-200 transition"
                >
                  <FileText size={14} />
                  <span>Download Sermon Outline PDF</span>
                </a>
              )}

              <SocialShare title={activeSermon.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
