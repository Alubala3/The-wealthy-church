import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Calendar, Clock, MapPin, Tag, Users, CheckCircle } from 'lucide-react';
import { ChurchEvent } from '../../../types';

interface EventsPageProps {
  onNavigate: (path: string) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ onNavigate }) => {
  const { events, settings, addToast } = useCMS();
  const publishedEvents = events.filter((e) => e.status === 'published');

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalEvent, setActiveModalEvent] = useState<ChurchEvent | null>(null);

  const categories = ['all', 'Conference', 'Service', 'Outreach', 'Youth', 'Prayer', 'Special'];

  const filteredEvents = publishedEvents.filter((e) => {
    if (selectedCategory === 'all') return true;
    return e.category === selectedCategory;
  });

  const handleRegisterSuccess = () => {
    addToast('success', 'Registration Confirmed!', 'Thank you for registering. See you at Sanctuary Bamenda!');
    setActiveModalEvent(null);
  };

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Sanctuary Calendar & Events"
        description={`Upcoming conferences, special miracle services, and outreach programs at ${settings.churchName}, Bamenda.`}
      />
      <Breadcrumbs items={[{ label: 'Events & Calendar' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase rounded-full border border-emerald-500/40">
            Sanctuary Gathering Calendar
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            Upcoming Services & Special Gatherings
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            Plan your attendance for powerful spiritual encounters in Mankon Che Street, Bamenda, and online live streams.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition capitalize shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#5A2675] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-purple-50 border border-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Events' : cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {evt.imageUrl && (
                    <img
                      src={evt.imageUrl}
                      alt={evt.title}
                      loading="lazy"
                      className="w-full h-40 object-cover rounded-2xl shadow-sm"
                    />
                  )}

                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-[#5A2675] text-[#D4AF37] rounded-2xl flex flex-col items-center justify-center font-bold text-xs shrink-0">
                      <span>{new Date(evt.date).getDate()}</span>
                      <span className="uppercase text-[9px]">
                        {new Date(evt.date).toLocaleString('default', { month: 'short' })}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#5A2675]">
                        {evt.category} • {evt.venueType}
                      </span>
                      <h3 className="text-base font-bold font-serif text-slate-900 leading-snug">{evt.title}</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{evt.description}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="space-y-1 text-xs text-slate-500">
                    <p className="flex items-center"><Clock size={12} className="mr-1.5 text-[#5A2675]" /> {evt.startTime} – {evt.endTime || 'Finish'}</p>
                    <p className="flex items-center"><MapPin size={12} className="mr-1.5 text-[#5A2675]" /> {evt.location}</p>
                  </div>

                  <button
                    onClick={() => setActiveModalEvent(evt)}
                    className="w-full py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition flex items-center justify-center space-x-1.5"
                  >
                    <span>{evt.registrationRequired ? 'Register / View Details' : 'View Details & Calendar'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-500">
            <p>No events found for this category.</p>
          </div>
        )}
      </div>

      {/* Event Details & Registration Modal */}
      {activeModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setActiveModalEvent(null)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition text-xs font-bold"
            >
              ✕
            </button>

            <div className="space-y-2">
              <span className="px-3 py-1 bg-purple-100 text-[#5A2675] font-bold text-xs rounded-full uppercase">
                {activeModalEvent.category} • {activeModalEvent.venueType}
              </span>
              <h2 className="text-2xl font-bold font-serif text-slate-900">{activeModalEvent.title}</h2>
              <p className="text-xs text-slate-500 font-medium">
                🗓️ Date: {activeModalEvent.date} | 🕒 Time: {activeModalEvent.startTime}
              </p>
            </div>

            {activeModalEvent.imageUrl && (
              <img src={activeModalEvent.imageUrl} alt={activeModalEvent.title} className="w-full h-48 object-cover rounded-2xl" />
            )}

            <div className="prose text-slate-700 text-xs sm:text-sm leading-relaxed space-y-3">
              <p>{activeModalEvent.description}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1 text-slate-700">
              <p>📍 <strong>Venue Location:</strong> {activeModalEvent.location}</p>
              <p>📍 <strong>Sanctuary Address:</strong> {settings.contactInfo.street}, {settings.contactInfo.city}, Cameroon</p>
            </div>

            {activeModalEvent.registrationRequired && (
              <div className="p-5 bg-purple-50 rounded-2xl border border-purple-200 space-y-3">
                <h4 className="text-xs font-bold text-[#5A2675] uppercase">Seat Reservation Required</h4>
                <p className="text-xs text-slate-600">Reserve your seat for this special anointed program.</p>
                <button
                  onClick={handleRegisterSuccess}
                  className="w-full py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-md"
                >
                  Confirm Free Event Registration
                </button>
              </div>
            )}

            <SocialShare title={activeModalEvent.title} />
          </div>
        </div>
      )}
    </div>
  );
};
