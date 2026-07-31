import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { HomepageConfig } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import {
  Save,
  Eye,
  Plus,
  Trash2,
  Sliders,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Check,
} from 'lucide-react';

export const HomepageManager: React.FC = () => {
  const { homepage, updateHomepageSection, addToast } = useCMS();
  const [activeTab, setActiveTab] = useState<keyof HomepageConfig>('heroSlider');
  const [saving, setSaving] = useState(false);

  // Local state copy for atomic edits
  const [localState, setLocalState] = useState<HomepageConfig>(homepage);

  const handleSaveSection = async <K extends keyof HomepageConfig>(sectionKey: K) => {
    setSaving(true);
    await updateHomepageSection(sectionKey, localState[sectionKey]);
    setSaving(false);
  };

  const tabs: { key: keyof HomepageConfig; label: string; num: number }[] = [
    { key: 'heroSlider', label: '1. Hero Slider', num: 1 },
    { key: 'welcomeSection', label: '2. Welcome Section', num: 2 },
    { key: 'themeScripture', label: '3. Theme Scripture', num: 3 },
    { key: 'visionMission', label: '4. Vision & Mission', num: 4 },
    { key: 'ministriesPreview', label: '5. Ministries Preview', num: 5 },
    { key: 'latestSermons', label: '6. Latest Sermons', num: 6 },
    { key: 'liveStreamSection', label: '7. Live Stream Section', num: 7 },
    { key: 'upcomingEvents', label: '8. Upcoming Events', num: 8 },
    { key: 'todayDevotional', label: '9. Today\'s Devotional', num: 9 },
    { key: 'galleryPreview', label: '10. Gallery Preview', num: 10 },
    { key: 'givingSection', label: '11. Giving Section', num: 11 },
    { key: 'contactSection', label: '12. Contact Section', num: 12 },
    { key: 'socialMediaSection', label: '13. Social Media Section', num: 13 },
    { key: 'footerSection', label: '14. Footer Section', num: 14 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white">Homepage Sections Manager</h2>
          <p className="text-xs text-slate-400">
            Edit all 14 homepage sections individually. Changes apply immediately to the public portal.
          </p>
        </div>
        <button
          onClick={() => handleSaveSection(activeTab)}
          disabled={saving}
          className="px-5 py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg shadow-purple-900/40 flex items-center space-x-2 border border-[#D4AF37]/30"
        >
          <Save size={16} className="text-[#D4AF37]" />
          <span>{saving ? 'Saving...' : `Save Section #${tabs.find((t) => t.key === activeTab)?.num}`}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Section Tabs Selector */}
        <div className="lg:col-span-4 bg-slate-800/80 p-3 rounded-3xl border border-slate-700/80 space-y-1 max-h-[600px] overflow-y-auto">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 my-2">
            14 Editable Sections
          </p>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition text-left ${
                activeTab === tab.key
                  ? 'bg-[#5A2675] text-white border border-[#D4AF37]/30 shadow-md'
                  : 'text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold ${
                (localState[tab.key] as any)?.active !== false
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-rose-500/20 text-rose-400'
              }`}>
                {(localState[tab.key] as any)?.active !== false ? 'Active' : 'Disabled'}
              </span>
            </button>
          ))}
        </div>

        {/* Section Content Editor */}
        <div className="lg:col-span-8 bg-slate-800/80 p-6 rounded-3xl border border-slate-700/80 space-y-6">
          {/* TAB 1: HERO SLIDER */}
          {activeTab === 'heroSlider' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-lg font-bold text-white font-serif">Section 1: Hero Slider</h3>
                <label className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localState.heroSlider.active}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        heroSlider: { ...localState.heroSlider, active: e.target.checked },
                      })
                    }
                    className="rounded text-[#5A2675] focus:ring-[#5A2675]"
                  />
                  <span>Section Active on Homepage</span>
                </label>
              </div>

              <div className="space-y-6">
                {localState.heroSlider.slides.map((slide, index) => (
                  <div key={slide.id} className="p-4 bg-slate-900 rounded-2xl border border-slate-700 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#D4AF37]">Slide #{index + 1}</span>
                      <button
                        onClick={() => {
                          const updated = localState.heroSlider.slides.filter((_, i) => i !== index);
                          setLocalState({
                            ...localState,
                            heroSlider: { ...localState.heroSlider, slides: updated },
                          });
                        }}
                        className="text-rose-400 hover:text-rose-300 text-xs p-1"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1 font-semibold">Slide Main Title</label>
                        <input
                          type="text"
                          value={slide.title}
                          onChange={(e) => {
                            const updated = [...localState.heroSlider.slides];
                            updated[index].title = e.target.value;
                            setLocalState({ ...localState, heroSlider: { ...localState.heroSlider, slides: updated } });
                          }}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-400 mb-1 font-semibold">Slide Subtitle</label>
                        <input
                          type="text"
                          value={slide.subtitle}
                          onChange={(e) => {
                            const updated = [...localState.heroSlider.slides];
                            updated[index].subtitle = e.target.value;
                            setLocalState({ ...localState, heroSlider: { ...localState.heroSlider, slides: updated } });
                          }}
                          className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-slate-400 mb-1 font-semibold">CTA Button Text</label>
                          <input
                            type="text"
                            value={slide.ctaText}
                            onChange={(e) => {
                              const updated = [...localState.heroSlider.slides];
                              updated[index].ctaText = e.target.value;
                              setLocalState({ ...localState, heroSlider: { ...localState.heroSlider, slides: updated } });
                            }}
                            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-slate-400 mb-1 font-semibold">CTA Button Link</label>
                          <input
                            type="text"
                            value={slide.ctaLink}
                            onChange={(e) => {
                              const updated = [...localState.heroSlider.slides];
                              updated[index].ctaLink = e.target.value;
                              setLocalState({ ...localState, heroSlider: { ...localState.heroSlider, slides: updated } });
                            }}
                            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs"
                          />
                        </div>
                      </div>

                      <ImageUploader
                        label="Background Banner Image"
                        value={slide.imageUrl}
                        onChange={(url) => {
                          const updated = [...localState.heroSlider.slides];
                          updated[index].imageUrl = url;
                          setLocalState({ ...localState, heroSlider: { ...localState.heroSlider, slides: updated } });
                        }}
                      />
                    </div>
                  </div>
                ))}

                <button
                  onClick={() => {
                    const newSlide = {
                      id: 'slide-' + Date.now(),
                      title: 'NEW SLIDE TITLE',
                      subtitle: 'Subtitle text goes here',
                      ctaText: 'Learn More',
                      ctaLink: '#contact',
                      imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80',
                      order: localState.heroSlider.slides.length + 1,
                      active: true,
                    };
                    setLocalState({
                      ...localState,
                      heroSlider: {
                        ...localState.heroSlider,
                        slides: [...localState.heroSlider.slides, newSlide],
                      },
                    });
                  }}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl border border-slate-700 transition flex items-center justify-center space-x-1.5"
                >
                  <Plus size={14} />
                  <span>Add New Slide</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: WELCOME SECTION */}
          {activeTab === 'welcomeSection' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-lg font-bold text-white font-serif">Section 2: Welcome Section (Pastor)</h3>
                <label className="flex items-center space-x-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={localState.welcomeSection.active}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        welcomeSection: { ...localState.welcomeSection, active: e.target.checked },
                      })
                    }
                  />
                  <span>Active</span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Pastor Name</label>
                  <input
                    type="text"
                    value={localState.welcomeSection.pastorName}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        welcomeSection: { ...localState.welcomeSection, pastorName: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Pastor Title</label>
                  <input
                    type="text"
                    value={localState.welcomeSection.pastorTitle}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        welcomeSection: { ...localState.welcomeSection, pastorTitle: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Welcome Heading</label>
                <input
                  type="text"
                  value={localState.welcomeSection.welcomeHeading}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      welcomeSection: { ...localState.welcomeSection, welcomeHeading: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Welcome Subheading</label>
                <input
                  type="text"
                  value={localState.welcomeSection.welcomeSubheading}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      welcomeSection: { ...localState.welcomeSection, welcomeSubheading: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Full Welcome Message</label>
                <textarea
                  rows={4}
                  value={localState.welcomeSection.welcomeMessage}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      welcomeSection: { ...localState.welcomeSection, welcomeMessage: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Senior Pastor Photo"
                value={localState.welcomeSection.pastorPhoto}
                onChange={(url) =>
                  setLocalState({
                    ...localState,
                    welcomeSection: { ...localState.welcomeSection, pastorPhoto: url },
                  })
                }
              />
            </div>
          )}

          {/* TAB 3: THEME SCRIPTURE */}
          {activeTab === 'themeScripture' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-lg font-bold text-white font-serif">Section 3: Theme Scripture (Jeremiah 29:11)</h3>
                <label className="flex items-center space-x-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={localState.themeScripture.active}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        themeScripture: { ...localState.themeScripture, active: e.target.checked },
                      })
                    }
                  />
                  <span>Active</span>
                </label>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Verse Text</label>
                <textarea
                  rows={3}
                  value={localState.themeScripture.verse}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      themeScripture: { ...localState.themeScripture, verse: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Reference</label>
                  <input
                    type="text"
                    value={localState.themeScripture.reference}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        themeScripture: { ...localState.themeScripture, reference: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Translation</label>
                  <input
                    type="text"
                    value={localState.themeScripture.translation}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        themeScripture: { ...localState.themeScripture, translation: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Commentary / Charge</label>
                <textarea
                  rows={2}
                  value={localState.themeScripture.commentary}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      themeScripture: { ...localState.themeScripture, commentary: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Banner Background Image"
                value={localState.themeScripture.backgroundImage}
                onChange={(url) =>
                  setLocalState({
                    ...localState,
                    themeScripture: { ...localState.themeScripture, backgroundImage: url },
                  })
                }
              />
            </div>
          )}

          {/* TAB 4: VISION & MISSION */}
          {activeTab === 'visionMission' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-lg font-bold text-white font-serif">Section 4: Vision & Mission</h3>
                <label className="flex items-center space-x-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={localState.visionMission.active}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        visionMission: { ...localState.visionMission, active: e.target.checked },
                      })
                    }
                  />
                  <span>Active</span>
                </label>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Vision Heading</label>
                <input
                  type="text"
                  value={localState.visionMission.visionHeading}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      visionMission: { ...localState.visionMission, visionHeading: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Vision Text</label>
                <textarea
                  rows={3}
                  value={localState.visionMission.visionText}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      visionMission: { ...localState.visionMission, visionText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Mission Heading</label>
                <input
                  type="text"
                  value={localState.visionMission.missionHeading}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      visionMission: { ...localState.visionMission, missionHeading: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Mission Text</label>
                <textarea
                  rows={3}
                  value={localState.visionMission.missionText}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      visionMission: { ...localState.visionMission, missionText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>
          )}

          {/* TAB 11: GIVING SECTION */}
          {activeTab === 'givingSection' && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-lg font-bold text-white font-serif">Section 11: Giving & Tithes</h3>
                <label className="flex items-center space-x-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={localState.givingSection.active}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        givingSection: { ...localState.givingSection, active: e.target.checked },
                      })
                    }
                  />
                  <span>Active</span>
                </label>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Heading</label>
                <input
                  type="text"
                  value={localState.givingSection.heading}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      givingSection: { ...localState.givingSection, heading: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Giving Instructions</label>
                <textarea
                  rows={2}
                  value={localState.givingSection.givingInstructions}
                  onChange={(e) =>
                    setLocalState({
                      ...localState,
                      givingSection: { ...localState.givingSection, givingInstructions: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>
          )}

          {/* GENERIC SECTION HEADERS FOR TABS 5,6,7,8,9,10,12,13,14 */}
          {['ministriesPreview', 'latestSermons', 'liveStreamSection', 'upcomingEvents', 'todayDevotional', 'galleryPreview', 'contactSection', 'socialMediaSection', 'footerSection'].includes(activeTab) && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <h3 className="text-lg font-bold text-white font-serif capitalize">{activeTab.replace(/([A-Z])/g, ' $1')} Section</h3>
                <label className="flex items-center space-x-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={(localState[activeTab] as any).active !== false}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        [activeTab]: { ...(localState[activeTab] as any), active: e.target.checked },
                      })
                    }
                  />
                  <span>Section Active</span>
                </label>
              </div>

              {(localState[activeTab] as any).heading !== undefined && (
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Section Heading</label>
                  <input
                    type="text"
                    value={(localState[activeTab] as any).heading || ''}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        [activeTab]: { ...(localState[activeTab] as any), heading: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              )}

              {(localState[activeTab] as any).subheading !== undefined && (
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Section Subheading</label>
                  <input
                    type="text"
                    value={(localState[activeTab] as any).subheading || ''}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        [activeTab]: { ...(localState[activeTab] as any), subheading: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              )}

              {(localState[activeTab] as any).badge !== undefined && (
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Badge Label</label>
                  <input
                    type="text"
                    value={(localState[activeTab] as any).badge || ''}
                    onChange={(e) =>
                      setLocalState({
                        ...localState,
                        [activeTab]: { ...(localState[activeTab] as any), badge: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              )}

              <p className="text-slate-400 text-[11px] pt-4 italic">
                Content for this section is generated directly from its primary module (e.g., Sermons, Events, Devotionals, Gallery).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
