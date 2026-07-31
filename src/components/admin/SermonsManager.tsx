import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { Sermon } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { ConfirmModal } from '../common/ConfirmModal';
import { Plus, Search, Video, Edit, Trash2, Star, Play, X, Save } from 'lucide-react';

export const SermonsManager: React.FC = () => {
  const { sermons, addSermon, updateSermon, deleteSermon } = useCMS();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [seriesFilter, setSeriesFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Sermon> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Partial<Sermon> = {
    title: '',
    speaker: 'Apostle Walter Epie',
    seriesName: 'Kingdom Wealth & Dominion Series',
    date: new Date().toISOString().split('T')[0],
    duration: '1h 15m',
    youtubeId: 'dQw4w9WgXcQ',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    audioUrl: '',
    scriptureReference: 'Jeremiah 29:11',
    description: '',
    thumbnailUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    isFeatured: false,
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.title) return;

    if (editingItem.id) {
      await updateSermon(editingItem.id, editingItem);
    } else {
      await addSermon(editingItem as Omit<Sermon, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const seriesList = Array.from(new Set(sermons.map((s) => s.seriesName)));

  const filteredSermons = sermons.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.seriesName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    const matchesSeries = seriesFilter === 'all' || s.seriesName === seriesFilter;
    return matchesSearch && matchesStatus && matchesSeries;
  });

  const totalPages = Math.ceil(filteredSermons.length / itemsPerPage) || 1;
  const paginatedSermons = filteredSermons.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Video className="text-[#5A2675]" size={24} /> Sermon Archive Management
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage kingdom teaching videos, series audio, and YouTube live archives.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingItem(initialFormState);
            setIsModalOpen(true);
          }}
          className="px-4 py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg shadow-purple-900/40 flex items-center space-x-2 border border-[#D4AF37]/30"
        >
          <Plus size={16} className="text-[#D4AF37]" />
          <span>Upload / Add Sermon</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search sermon title, speaker or series..."
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs w-full sm:w-auto">
          <select
            value={seriesFilter}
            onChange={(e) => setSeriesFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white font-semibold"
          >
            <option value="all">All Sermon Series</option>
            {seriesList.map((ser) => (
              <option key={ser} value={ser}>
                {ser}
              </option>
            ))}
          </select>

          <div className="flex items-center space-x-1">
            {(['all', 'published', 'draft'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg capitalize font-bold transition ${
                  statusFilter === st ? 'bg-[#5A2675] text-white' : 'bg-slate-900 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sermon Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedSermons.map((sermon) => (
          <div
            key={sermon.id}
            className="bg-slate-800/90 rounded-3xl overflow-hidden border border-slate-700/80 flex flex-col justify-between hover:border-purple-800 transition"
          >
            <div className="relative aspect-video bg-black">
              <img src={sermon.thumbnailUrl} alt={sermon.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute top-2 right-2 flex items-center space-x-1">
                <button
                  onClick={() => updateSermon(sermon.id, { isFeatured: !sermon.isFeatured })}
                  className={`p-1.5 rounded-lg bg-black/60 transition ${
                    sermon.isFeatured ? 'text-amber-400' : 'text-slate-400'
                  }`}
                >
                  <Star size={16} fill={sermon.isFeatured ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="absolute bottom-2 left-2 bg-black/70 px-2 py-0.5 rounded text-[10px] font-bold text-white">
                {sermon.duration}
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[#D4AF37]">{sermon.seriesName}</span>
                  <span className="text-slate-400">{sermon.date}</span>
                </div>
                <h3 className="text-base font-bold font-serif text-white line-clamp-2">{sermon.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{sermon.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">Preacher: {sermon.speaker}</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setEditingItem({ ...sermon });
                      setIsModalOpen(true);
                    }}
                    className="p-1.5 text-slate-300 hover:text-white bg-slate-700/60 hover:bg-slate-700 rounded-lg transition"
                  >
                    <Edit size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(sermon.id)}
                    className="p-1.5 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg transition"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold font-serif text-white">
                {editingItem.id ? 'Edit Sermon Details' : 'Upload New Sermon Record'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Sermon Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Unlocking Kingdom Wealth"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Speaker / Preacher</label>
                  <input
                    type="text"
                    required
                    value={editingItem.speaker}
                    onChange={(e) => setEditingItem({ ...editingItem, speaker: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Sermon Series Name</label>
                  <input
                    type="text"
                    value={editingItem.seriesName}
                    onChange={(e) => setEditingItem({ ...editingItem, seriesName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Preached Date</label>
                  <input
                    type="date"
                    required
                    value={editingItem.date}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Duration</label>
                  <input
                    type="text"
                    value={editingItem.duration}
                    onChange={(e) => setEditingItem({ ...editingItem, duration: e.target.value })}
                    placeholder="1h 20m"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Status</label>
                  <select
                    value={editingItem.status}
                    onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">YouTube Video ID / URL</label>
                <input
                  type="text"
                  value={editingItem.youtubeId}
                  onChange={(e) => setEditingItem({ ...editingItem, youtubeId: e.target.value })}
                  placeholder="e.g. dQw4w9WgXcQ"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Sermon Summary / Notes</label>
                <textarea
                  rows={3}
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Sermon Thumbnail"
                value={editingItem.thumbnailUrl || ''}
                onChange={(url) => setEditingItem({ ...editingItem, thumbnailUrl: url })}
              />

              <div className="pt-3 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#5A2675] text-white font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Save size={16} /> Save Sermon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Delete Sermon?"
        message="Are you sure you want to delete this sermon entry from the archive?"
        onConfirm={() => deleteConfirmId && deleteSermon(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
