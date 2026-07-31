import React, { useState } from 'react';
import { Search, X, BookOpen, Video, Calendar, Users, ChevronRight } from 'lucide-react';
import { useCMS } from '../../context/CMSContext';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const { searchContent } = useCMS();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  if (!isOpen) return null;

  const results = searchContent(query);
  const filteredResults = filterType === 'all' ? results : results.filter((r) => r.type === filterType);

  const getIcon = (type: string) => {
    switch (type) {
      case 'sermon':
        return <Video size={16} className="text-[#5A2675]" />;
      case 'devotional':
        return <BookOpen size={16} className="text-[#D4AF37]" />;
      case 'event':
        return <Calendar size={16} className="text-emerald-600" />;
      case 'ministry':
        return <Users size={16} className="text-sky-600" />;
      default:
        return <Search size={16} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-100">
        {/* Search Header Input */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
          <Search size={20} className="text-[#5A2675] mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sermons, daily devotionals, events, ministries..."
            className="w-full text-base bg-transparent focus:outline-none text-slate-800 placeholder-slate-400 font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-600 text-xs px-2 py-1 rounded bg-slate-200"
            >
              Clear
            </button>
          )}
          <button onClick={onClose} className="ml-3 text-slate-400 hover:text-slate-700 p-1 rounded-lg">
            <X size={20} />
          </button>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center space-x-2 px-4 py-2 border-b border-slate-100 bg-slate-50 text-xs font-semibold overflow-x-auto">
          {['all', 'sermon', 'devotional', 'event', 'ministry'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-lg capitalize transition ${
                filterType === type
                  ? 'bg-[#5A2675] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-200/60'
              }`}
            >
              {type === 'all' ? 'All Results' : `${type}s`}
            </button>
          ))}
        </div>

        {/* Search Results Content */}
        <div className="max-h-96 overflow-y-auto p-4 divide-y divide-slate-100">
          {!query.trim() ? (
            <div className="py-8 text-center text-slate-400">
              <Search size={36} className="mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Type keywords above to search across the entire church portal.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">Jeremiah 29:11</span>
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">Apostle Walter Epie</span>
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">Dominion</span>
                <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">Bamenda</span>
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-8 text-center text-slate-500">
              <p className="text-sm">No results found matching "{query}"</p>
            </div>
          ) : (
            filteredResults.map((item) => (
              <div
                key={item.id + item.type}
                onClick={() => {
                  onNavigate(item.url);
                  onClose();
                }}
                className="py-3 px-3 hover:bg-purple-50/50 rounded-xl cursor-pointer transition flex items-start justify-between group"
              >
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-slate-100 group-hover:bg-[#5A2675]/10 rounded-lg shrink-0 mt-0.5">
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5A2675] bg-[#5A2675]/10 px-2 py-0.5 rounded-md">
                        {item.type}
                      </span>
                      {item.category && (
                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          {item.category}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#5A2675] mt-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">{item.subtitle}</p>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.snippet}</p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-[#5A2675] shrink-0 self-center" />
              </div>
            ))
          )}
        </div>

        <div className="bg-slate-50 px-4 py-2 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
          <span>The Wealthy Church International Global Search Engine</span>
          <span>{filteredResults.length} item(s) found</span>
        </div>
      </div>
    </div>
  );
};
