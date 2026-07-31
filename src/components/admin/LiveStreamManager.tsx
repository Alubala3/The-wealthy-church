import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { Radio, Save, ExternalLink, Play, AlertCircle } from 'lucide-react';

export const LiveStreamManager: React.FC = () => {
  const { liveStream, updateLiveStreamConfig } = useCMS();
  const [formState, setFormState] = useState(liveStream);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await updateLiveStreamConfig(formState);
    setSaving(false);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Radio className="text-red-500 animate-pulse" size={24} /> Live Stream Sanctuary Manager
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Dynamic YouTube live stream controls so video links are never hardcoded in code.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg flex items-center space-x-2 border border-[#D4AF37]/30"
        >
          <Save size={16} className="text-[#D4AF37]" />
          <span>{saving ? 'Saving...' : 'Save Broadcast Settings'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* Live Broadcast Switcher */}
        <div className="p-6 bg-slate-800/90 rounded-3xl border border-slate-700/80 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-sm font-bold text-white flex items-center gap-2">
              <Radio size={18} className={formState.isLive ? 'text-red-500 animate-pulse' : 'text-slate-500'} />
              Broadcasting Sanctuary Live Stream
            </span>
            <p className="text-xs text-slate-400">
              When enabled, a red 🔴 LIVE badge appears across the website and embeds the stream automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFormState({ ...formState, isLive: !formState.isLive })}
            className={`px-5 py-2.5 rounded-full text-xs font-black transition ${
              formState.isLive
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-xl shadow-red-600/30'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            {formState.isLive ? '🔴 LIVE NOW' : 'OFFLINE'}
          </button>
        </div>

        {/* Video & Stream Details */}
        <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-4">
          <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
            YouTube Broadcast Configuration
          </h3>

          <div>
            <label className="block text-slate-300 mb-1 font-semibold">YouTube Stream URL or Video ID *</label>
            <input
              type="text"
              required
              value={formState.youtubeUrl}
              onChange={(e) => {
                const url = e.target.value;
                let videoId = url;
                if (url.includes('v=')) videoId = url.split('v=')[1]?.split('&')[0] || url;
                else if (url.includes('youtu.be/')) videoId = url.split('youtu.be/')[1]?.split('?')[0] || url;
                setFormState({ ...formState, youtubeUrl: url, youtubeVideoId: videoId });
              }}
              placeholder="https://www.youtube.com/watch?v=YOUR_LIVE_ID"
              className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Stream Title</label>
              <input
                type="text"
                value={formState.title}
                onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
              />
            </div>
            <div>
              <label className="block text-slate-300 mb-1 font-semibold">Next Scheduled Service Time</label>
              <input
                type="datetime-local"
                value={formState.scheduledStartTime || ''}
                onChange={(e) => setFormState({ ...formState, scheduledStartTime: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 mb-1 font-semibold">Stream Description / Notes</label>
            <textarea
              rows={3}
              value={formState.description}
              onChange={(e) => setFormState({ ...formState, description: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
            />
          </div>
        </div>

        {/* Website Announcement Banner */}
        <div className="bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <h3 className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider">
              Live Stream Announcement Banner
            </h3>
            <label className="flex items-center space-x-2 text-slate-300">
              <input
                type="checkbox"
                checked={formState.announcementBanner.enabled}
                onChange={(e) =>
                  setFormState({
                    ...formState,
                    announcementBanner: { ...formState.announcementBanner, enabled: e.target.checked },
                  })
                }
              />
              <span>Banner Active</span>
            </label>
          </div>

          <div>
            <label className="block text-slate-300 mb-1 font-semibold">Banner Message Text</label>
            <input
              type="text"
              value={formState.announcementBanner.text}
              onChange={(e) =>
                setFormState({
                  ...formState,
                  announcementBanner: { ...formState.announcementBanner, text: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
            />
          </div>
        </div>

        {/* Live Embed Preview Test */}
        {formState.youtubeVideoId && (
          <div className="bg-slate-900 p-4 rounded-3xl border border-purple-900/40 space-y-2">
            <h4 className="text-xs font-bold text-white uppercase flex items-center gap-2">
              <Play size={14} className="text-red-500" /> Live Stream Embed Preview
            </h4>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${formState.youtubeVideoId}`}
                title="Live Stream Preview"
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </form>
    </div>
  );
};
