import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { WebsiteSettings } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { Settings, Save, Palette, MapPin, Globe, Clock, Shield } from 'lucide-react';

export const WebsiteSettingsManager: React.FC = () => {
  const { settings, updateWebsiteSettings } = useCMS();
  const [formState, setFormState] = useState<WebsiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'brand' | 'contact' | 'services' | 'seo'>('brand');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateWebsiteSettings(formState);
    setSaving(false);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Settings className="text-[#D4AF37]" size={24} /> Website Settings & Configuration
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Global church branding, Cameroon contact addresses, service times, and SEO.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg flex items-center space-x-2 border border-[#D4AF37]/30"
        >
          <Save size={16} className="text-[#D4AF37]" />
          <span>{saving ? 'Saving...' : 'Save Settings'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-3 text-xs font-bold">
        {[
          { id: 'brand', label: 'Church Brand & Logos', icon: Palette },
          { id: 'contact', label: 'Contact & Location', icon: MapPin },
          { id: 'services', label: 'Service Schedule', icon: Clock },
          { id: 'seo', label: 'SEO & Analytics', icon: Globe },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition ${
                activeTab === t.id
                  ? 'bg-[#5A2675] text-white border border-[#D4AF37]/30'
                  : 'text-slate-400 hover:bg-slate-800'
              }`}
            >
              <Icon size={14} className={activeTab === t.id ? 'text-[#D4AF37]' : ''} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* BRAND TAB */}
        {activeTab === 'brand' && (
          <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-4">
            <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              Church Name & Brand Colors
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Church Name</label>
                <input
                  type="text"
                  required
                  value={formState.churchName}
                  onChange={(e) => setFormState({ ...formState, churchName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-serif font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Senior Pastor</label>
                <input
                  type="text"
                  required
                  value={formState.seniorPastor}
                  onChange={(e) => setFormState({ ...formState, seniorPastor: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-serif"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Primary Color (#5A2675)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={formState.brandColors.primary}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        brandColors: { ...formState.brandColors, primary: e.target.value },
                      })
                    }
                    className="w-9 h-9 rounded bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formState.brandColors.primary}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        brandColors: { ...formState.brandColors, primary: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white uppercase font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Accent Color (#D4AF37)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={formState.brandColors.accent}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        brandColors: { ...formState.brandColors, accent: e.target.value },
                      })
                    }
                    className="w-9 h-9 rounded bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formState.brandColors.accent}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        brandColors: { ...formState.brandColors, accent: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white uppercase font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Secondary Color (#FFFFFF)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={formState.brandColors.secondary}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        brandColors: { ...formState.brandColors, secondary: e.target.value },
                      })
                    }
                    className="w-9 h-9 rounded bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={formState.brandColors.secondary}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        brandColors: { ...formState.brandColors, secondary: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white uppercase font-mono"
                  />
                </div>
              </div>
            </div>

            <ImageUploader
              label="Church Logo Asset"
              value={formState.logoUrl}
              onChange={(url) => setFormState({ ...formState, logoUrl: url })}
            />
          </div>
        )}

        {/* CONTACT TAB */}
        {activeTab === 'contact' && (
          <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-4">
            <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              Sanctuary Contact & Address (Cameroon)
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Street Address</label>
                <input
                  type="text"
                  value={formState.contactInfo.street}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      contactInfo: { ...formState.contactInfo, street: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">City / Town</label>
                <input
                  type="text"
                  value={formState.contactInfo.city}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      contactInfo: { ...formState.contactInfo, city: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Region</label>
                <input
                  type="text"
                  value={formState.contactInfo.region}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      contactInfo: { ...formState.contactInfo, region: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Country</label>
                <input
                  type="text"
                  value={formState.contactInfo.country}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      contactInfo: { ...formState.contactInfo, country: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">Primary Phone</label>
                <input
                  type="text"
                  value={formState.contactInfo.phonePrimary}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      contactInfo: { ...formState.contactInfo, phonePrimary: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Google Maps Embed URL</label>
              <input
                type="text"
                value={formState.googleMaps.embedUrl}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    googleMaps: { ...formState.googleMaps, embedUrl: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono"
              />
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-4">
            <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              Weekly Service Schedule
            </h3>
            {formState.serviceTimes.map((st, idx) => (
              <div key={st.id} className="p-4 bg-slate-900 rounded-2xl border border-slate-700 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={st.day}
                    onChange={(e) => {
                      const updated = [...formState.serviceTimes];
                      updated[idx].day = e.target.value;
                      setFormState({ ...formState, serviceTimes: updated });
                    }}
                    placeholder="Day (e.g. Sunday)"
                    className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                  <input
                    type="text"
                    value={st.name}
                    onChange={(e) => {
                      const updated = [...formState.serviceTimes];
                      updated[idx].name = e.target.value;
                      setFormState({ ...formState, serviceTimes: updated });
                    }}
                    placeholder="Service Name"
                    className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                  <input
                    type="text"
                    value={st.time}
                    onChange={(e) => {
                      const updated = [...formState.serviceTimes];
                      updated[idx].time = e.target.value;
                      setFormState({ ...formState, serviceTimes: updated });
                    }}
                    placeholder="Time"
                    className="px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SEO TAB */}
        {activeTab === 'seo' && (
          <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-4">
            <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              SEO & Social Sharing Metadata
            </h3>
            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Default Meta Title</label>
              <input
                type="text"
                value={formState.seoDefaults.metaTitle}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    seoDefaults: { ...formState.seoDefaults, metaTitle: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
              />
            </div>
            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Meta Description</label>
              <textarea
                rows={3}
                value={formState.seoDefaults.metaDescription}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    seoDefaults: { ...formState.seoDefaults, metaDescription: e.target.value },
                  })
                }
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
