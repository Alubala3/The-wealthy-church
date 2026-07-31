import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Image, Download, X, Maximize2, Tag } from 'lucide-react';
import { GalleryItem } from '../../../types';

interface GalleryPageProps {
  onNavigate: (path: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const { gallery, settings } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const categories = ['all', ...Array.from(new Set(gallery.map((g) => g.category).filter(Boolean)))];

  const filteredGallery = gallery.filter((g) => {
    if (selectedCategory === 'all') return true;
    return g.category === selectedCategory;
  });

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Sanctuary Photo Gallery"
        description={`Explore photo highlights from worship services, crusades, and miracle conventions at ${settings.churchName}, Bamenda.`}
      />
      <Breadcrumbs items={[{ label: 'Sanctuary Gallery' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase rounded-full border border-[#D4AF37]/40">
            Glory Memories & Encounters
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            Photo Gallery — Bamenda Sanctuary
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            Glimpses of God's power, worship, fellowship, and compassionate outreach in Cameroon.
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
              {cat === 'all' ? 'All Photos' : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredGallery.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveImage(item)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition duration-300 group cursor-pointer relative"
              >
                <div className="aspect-square overflow-hidden bg-slate-900 relative">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white">
                    <Maximize2 size={24} className="drop-shadow-lg" />
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-[#5A2675]">{item.category}</span>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                  <p className="text-[11px] text-slate-500">{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center text-slate-500">
            <p>No photos found for this category.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-100 relative space-y-0">
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 bg-black/70 hover:bg-black text-white p-2 rounded-full transition z-10"
            >
              <X size={18} />
            </button>

            <div className="bg-black max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img src={activeImage.imageUrl} alt={activeImage.title} className="max-h-[70vh] w-auto object-contain" />
            </div>

            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-[#5A2675] uppercase">{activeImage.category}</span>
                <span>{activeImage.date}</span>
              </div>
              <h3 className="text-xl font-bold font-serif text-slate-900">{activeImage.title}</h3>
              {activeImage.caption && <p className="text-xs text-slate-600 leading-relaxed">{activeImage.caption}</p>}
              <SocialShare title={activeImage.title} url={activeImage.imageUrl} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
