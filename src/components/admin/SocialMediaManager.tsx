import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { SocialLink } from '../../types';
import { ConfirmModal } from '../common/ConfirmModal';
import { Plus, Share2, Trash2, ArrowUp, ArrowDown, Save, Check } from 'lucide-react';

export const SocialMediaManager: React.FC = () => {
  const { socialLinks, updateSocialLinksList, addToast } = useCMS();
  const [linksState, setLinksState] = useState<SocialLink[]>(socialLinks);
  const [saving, setSaving] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    await updateSocialLinksList(linksState);
    setSaving(false);
  };

  const handleToggleEnable = (id: string) => {
    setLinksState(linksState.map((l) => (l.id === id ? { ...l, enabled: !l.enabled } : l)));
  };

  const handleLocationToggle = (id: string, loc: 'header' | 'footer' | 'homepage' | 'contact') => {
    setLinksState(
      linksState.map((l) => {
        if (l.id !== id) return l;
        const exists = l.locations.includes(loc);
        const updated = exists ? l.locations.filter((x) => x !== loc) : [...l.locations, loc];
        return { ...l, locations: updated };
      })
    );
  };

  const moveOrder = (index: number, direction: 'up' | 'down') => {
    const newArr = [...linksState];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= newArr.length) return;
    const temp = newArr[index];
    newArr[index] = newArr[targetIdx];
    newArr[targetIdx] = temp;
    setLinksState(newArr.map((item, i) => ({ ...item, order: i + 1 })));
  };

  const handleAddNewPlatform = () => {
    const newItem: SocialLink = {
      id: 'social-' + Date.now(),
      platform: 'YouTube',
      url: 'https://youtube.com',
      handle: '@TheWealthyChurch',
      enabled: true,
      order: linksState.length + 1,
      locations: ['header', 'footer', 'homepage'],
    };
    setLinksState([...linksState, newItem]);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Share2 className="text-sky-400" size={24} /> Social Media Channels Manager
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage Facebook, YouTube, WhatsApp, and Instagram accounts across header, footer, and contact sections.
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleAddNewPlatform}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl border border-slate-700 transition flex items-center space-x-1"
          >
            <Plus size={14} />
            <span>Add Channel</span>
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg flex items-center space-x-2 border border-[#D4AF37]/30"
          >
            <Save size={16} className="text-[#D4AF37]" />
            <span>{saving ? 'Saving...' : 'Save Social Channels'}</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {linksState.map((link, idx) => (
          <div
            key={link.id}
            className="p-5 bg-slate-800/90 rounded-3xl border border-slate-700/80 space-y-4 transition"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => handleToggleEnable(link.id)}
                  className={`px-3 py-1 font-bold rounded-full text-[10px] uppercase transition ${
                    link.enabled
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {link.enabled ? 'Enabled' : 'Disabled'}
                </button>
                <span className="font-bold text-white text-sm font-serif">{link.platform}</span>
                <span className="text-slate-400 text-xs">{link.handle}</span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => moveOrder(idx, 'up')}
                  disabled={idx === 0}
                  className="p-1.5 bg-slate-900 text-slate-300 hover:text-white rounded-lg disabled:opacity-30"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  onClick={() => moveOrder(idx, 'down')}
                  disabled={idx === linksState.length - 1}
                  className="p-1.5 bg-slate-900 text-slate-300 hover:text-white rounded-lg disabled:opacity-30"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(link.id)}
                  className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-lg"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Platform Name</label>
                <input
                  type="text"
                  value={link.platform}
                  onChange={(e) =>
                    setLinksState(
                      linksState.map((l) => (l.id === link.id ? { ...l, platform: e.target.value } : l))
                    )
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Channel URL / Link</label>
                <input
                  type="url"
                  value={link.url}
                  onChange={(e) =>
                    setLinksState(
                      linksState.map((l) => (l.id === link.id ? { ...l, url: e.target.value } : l))
                    )
                  }
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-xs"
                />
              </div>
            </div>

            {/* Display Locations */}
            <div className="pt-2 border-t border-slate-700/80 space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase">Display Locations</span>
              <div className="flex flex-wrap gap-2 text-xs">
                {(['header', 'footer', 'homepage', 'contact'] as const).map((loc) => {
                  const isSel = link.locations.includes(loc);
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => handleLocationToggle(link.id, loc)}
                      className={`px-3 py-1 rounded-xl capitalize font-semibold transition ${
                        isSel
                          ? 'bg-[#5A2675] text-[#D4AF37] border border-[#D4AF37]/30'
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-700'
                      }`}
                    >
                      {loc} {isSel && '✓'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Remove Channel?"
        message="Are you sure you want to delete this social link?"
        onConfirm={() => {
          if (deleteConfirmId) {
            setLinksState(linksState.filter((l) => l.id !== deleteConfirmId));
            setDeleteConfirmId(null);
          }
        }}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
