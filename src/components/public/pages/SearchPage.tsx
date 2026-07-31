import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { Search, BookOpen, Play, Calendar, Users, ArrowRight } from 'lucide-react';

interface SearchPageProps {
  onNavigate: (path: string) => void;
  initialQuery?: string;
}

export const SearchPage: React.FC<SearchPageProps> = ({ onNavigate, initialQuery = '' }) => {
  const { devotionals, sermons, events, ministries } = useCMS();
  const [query, setQuery] = useState(initialQuery);

  const q = query.toLowerCase().trim();

  // Search Results
  const matchingDevotionals = q
    ? devotionals.filter(
        (d) =>
          d.status === 'published' &&
          (d.title.toLowerCase().includes(q) ||
            d.scripturePassage.toLowerCase().includes(q) ||
            d.content.toLowerCase().includes(q) ||
            d.author.toLowerCase().includes(q))
      )
    : [];

  const matchingSermons = q
    ? sermons.filter(
        (s) =>
          s.status === 'published' &&
          (s.title.toLowerCase().includes(q) ||
            s.speaker.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.seriesName?.toLowerCase().includes(q))
      )
    : [];

  const matchingEvents = q
    ? events.filter(
        (e) =>
          e.status === 'published' &&
          (e.title.toLowerCase().includes(q) ||
            e.description.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q) ||
            e.location.toLowerCase().includes(q))
      )
    : [];

  const matchingMinistries = q
    ? ministries.filter(
        (m) =>
          m.status === 'active' &&
          (m.name.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q) ||
            m.leaderName.toLowerCase().includes(q))
      )
    : [];

  const totalResults =
    matchingDevotionals.length + matchingSermons.length + matchingEvents.length + matchingMinistries.length;

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title={query ? `Search Results for "${query}"` : 'Global Website Search'}
        description="Search devotionals, sermons, events, and ministries across The Wealthy Church International website."
      />
      <Breadcrumbs items={[{ label: 'Global Search' }]} onNavigate={onNavigate} />

      {/* Header Search Input */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-4 text-center">
          <h1 className="text-3xl font-extrabold font-serif text-white">Search Church Library & Portal</h1>
          <div className="relative">
            <Search size={20} className="absolute left-4 top-3.5 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type keywords (e.g., 'faith', 'Walter Epie', 'healing', 'Sunday')..."
              className="w-full pl-12 pr-4 py-3 bg-white text-slate-900 rounded-2xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-[#D4AF37]"
            />
          </div>
          {query && (
            <p className="text-xs text-purple-200">
              Found <strong>{totalResults}</strong> result(s) for "{query}"
            </p>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {!query ? (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-500 max-w-2xl mx-auto space-y-3">
            <Search size={40} className="mx-auto text-[#5A2675] opacity-50" />
            <h3 className="text-lg font-bold text-slate-800">Enter a keyword above to search</h3>
            <p className="text-xs">Search across sermons, daily devotionals, upcoming sanctuary events, and ministry arms.</p>
          </div>
        ) : totalResults === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-500 max-w-2xl mx-auto space-y-3">
            <p className="text-base font-semibold">No results found matching "{query}".</p>
            <p className="text-xs">Try searching with broader terms such as "grace", "sermon", "prayer", or "Bamenda".</p>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Devotionals Results */}
            {matchingDevotionals.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#5A2675] border-b pb-2">
                  <BookOpen size={18} />
                  <h2 className="text-xl font-bold font-serif">Daily Devotionals ({matchingDevotionals.length})</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingDevotionals.map((dev) => (
                    <div
                      key={dev.id}
                      onClick={() => onNavigate('#devotionals')}
                      className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#5A2675] transition cursor-pointer shadow-sm space-y-2"
                    >
                      <div className="flex justify-between text-[10px] font-bold uppercase text-[#5A2675]">
                        <span>{dev.date}</span>
                        <span>{dev.scripturePassage}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{dev.title}</h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{dev.content}</p>
                      <div className="text-[11px] font-bold text-[#5A2675] flex items-center justify-end">
                        Read Devotional <ArrowRight size={12} className="ml-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sermons Results */}
            {matchingSermons.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#5A2675] border-b pb-2">
                  <Play size={18} />
                  <h2 className="text-xl font-bold font-serif">Sermons & Messages ({matchingSermons.length})</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingSermons.map((sermon) => (
                    <div
                      key={sermon.id}
                      onClick={() => onNavigate('#sermons')}
                      className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#5A2675] transition cursor-pointer shadow-sm space-y-2"
                    >
                      <div className="flex justify-between text-[10px] font-bold uppercase text-[#5A2675]">
                        <span>{sermon.seriesName}</span>
                        <span>{sermon.date}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">{sermon.title}</h3>
                      <p className="text-xs text-slate-600 font-semibold">Preacher: {sermon.speaker}</p>
                      <p className="text-xs text-slate-500 line-clamp-2">{sermon.description}</p>
                      <div className="text-[11px] font-bold text-[#5A2675] flex items-center justify-end">
                        Watch Message <ArrowRight size={12} className="ml-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Events Results */}
            {matchingEvents.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#5A2675] border-b pb-2">
                  <Calendar size={18} />
                  <h2 className="text-xl font-bold font-serif">Sanctuary Events ({matchingEvents.length})</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingEvents.map((evt) => (
                    <div
                      key={evt.id}
                      onClick={() => onNavigate('#events')}
                      className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#5A2675] transition cursor-pointer shadow-sm space-y-2"
                    >
                      <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {evt.category} • {evt.date}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">{evt.title}</h3>
                      <p className="text-xs text-slate-600 line-clamp-2">{evt.description}</p>
                      <div className="text-[11px] font-bold text-[#5A2675] flex items-center justify-end">
                        View Event <ArrowRight size={12} className="ml-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Ministries Results */}
            {matchingMinistries.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-[#5A2675] border-b pb-2">
                  <Users size={18} />
                  <h2 className="text-xl font-bold font-serif">Ministries & Arms ({matchingMinistries.length})</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingMinistries.map((min) => (
                    <div
                      key={min.id}
                      onClick={() => onNavigate('#ministries')}
                      className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#5A2675] transition cursor-pointer shadow-sm space-y-2"
                    >
                      <h3 className="text-base font-bold text-slate-900">{min.name}</h3>
                      <p className="text-xs font-semibold text-[#5A2675]">Leader: {min.leaderName}</p>
                      <p className="text-xs text-slate-600 line-clamp-2">{min.description}</p>
                      <div className="text-[11px] font-bold text-[#5A2675] flex items-center justify-end">
                        Join Ministry <ArrowRight size={12} className="ml-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
