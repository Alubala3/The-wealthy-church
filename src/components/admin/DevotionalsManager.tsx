import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { DailyDevotional } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { ConfirmModal } from '../common/ConfirmModal';
import {
  Plus,
  Search,
  BookOpen,
  Edit,
  Trash2,
  CheckCircle2,
  X,
  Star,
  FileText,
  Save,
} from 'lucide-react';

export const DevotionalsManager: React.FC = () => {
  const { devotionals, addDevotional, updateDevotional, deleteDevotional } = useCMS();

  // Filters & State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Form Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<DailyDevotional> | null>(null);

  // Delete Confirm State
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Partial<DailyDevotional> = {
    title: '',
    date: new Date().toISOString().split('T')[0],
    author: 'Apostle Walter Epie',
    scripturePassage: 'Jeremiah 29:11',
    scriptureText: 'For I know the plans I have for you, declares the LORD...',
    content: '',
    prayerPoint: 'Father, align my steps with Your divine plans of prosperity and peace today.',
    confession: 'I walk in covenant dominion and supernatural increase in Jesus name.',
    imageUrl: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    isFeatured: false,
  };

  const handleOpenNew = () => {
    setEditingItem(initialFormState);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (dev: DailyDevotional) => {
    setEditingItem({ ...dev });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.title || !editingItem?.content) return;

    if (editingItem.id) {
      await updateDevotional(editingItem.id, editingItem);
    } else {
      await addDevotional(editingItem as Omit<DailyDevotional, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const filteredDevotionals = devotionals.filter((d) => {
    const matchesSearch =
      d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.scripturePassage.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || d.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredDevotionals.length / itemsPerPage) || 1;
  const paginatedDevotionals = filteredDevotionals.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <BookOpen className="text-[#D4AF37]" size={24} /> Daily Devotionals Management
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Publish and manage daily spiritual bread authored by Apostle Walter Epie.
          </p>
        </div>
        <button
          onClick={handleOpenNew}
          className="px-4 py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg shadow-purple-900/40 flex items-center space-x-2 border border-[#D4AF37]/30"
        >
          <Plus size={16} className="text-[#D4AF37]" />
          <span>New Daily Devotional</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search devotional title or scripture..."
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs w-full sm:w-auto">
          <span className="text-slate-400 font-semibold">Status:</span>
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

      {/* Devotionals Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedDevotionals.map((dev) => (
          <div
            key={dev.id}
            className="bg-slate-800/90 rounded-3xl p-5 border border-slate-700/80 flex flex-col justify-between space-y-4 hover:border-purple-800 transition"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded-md border border-[#D4AF37]/20">
                  {dev.date}
                </span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => updateDevotional(dev.id, { isFeatured: !dev.isFeatured })}
                    className={`p-1 rounded-md transition ${dev.isFeatured ? 'text-amber-400' : 'text-slate-600 hover:text-slate-400'}`}
                    title="Toggle Featured Status"
                  >
                    <Star size={16} fill={dev.isFeatured ? 'currentColor' : 'none'} />
                  </button>

                  <span
                    onClick={() =>
                      updateDevotional(dev.id, { status: dev.status === 'published' ? 'draft' : 'published' })
                    }
                    className={`cursor-pointer px-2 py-0.5 text-[10px] font-extrabold rounded-md uppercase ${
                      dev.status === 'published'
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {dev.status}
                  </span>
                </div>
              </div>

              <h3 className="text-base font-bold font-serif text-white line-clamp-2">{dev.title}</h3>

              <div className="p-2.5 bg-slate-900 rounded-xl text-xs text-slate-300 border border-slate-800">
                <span className="font-bold text-[#D4AF37]">Scripture: </span>
                <span>{dev.scripturePassage}</span>
              </div>

              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{dev.content}</p>
            </div>

            <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 text-[11px]">By {dev.author}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleOpenEdit(dev)}
                  className="p-1.5 text-slate-300 hover:text-white bg-slate-700/60 hover:bg-slate-700 rounded-lg transition"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(dev.id)}
                  className="p-1.5 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg transition"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 text-xs text-slate-400">
          <span>Page {currentPage} of {totalPages}</span>
          <div className="flex items-center space-x-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="px-3 py-1.5 bg-slate-800 rounded-lg disabled:opacity-50"
            >
              Previous
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="px-3 py-1.5 bg-slate-800 rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Form Edit Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold font-serif text-white">
                {editingItem.id ? 'Edit Daily Devotional' : 'New Daily Devotional'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Devotional Date</label>
                  <input
                    type="date"
                    required
                    value={editingItem.date}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Author</label>
                  <input
                    type="text"
                    required
                    value={editingItem.author}
                    onChange={(e) => setEditingItem({ ...editingItem, author: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Devotional Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Walking in Divine Dominion"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Scripture Reference Passage</label>
                  <input
                    type="text"
                    required
                    value={editingItem.scripturePassage}
                    onChange={(e) => setEditingItem({ ...editingItem, scripturePassage: e.target.value })}
                    placeholder="e.g. Jeremiah 29:11"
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
                <label className="block text-slate-400 mb-1 font-semibold">Key Scripture Verse Text</label>
                <textarea
                  rows={2}
                  required
                  value={editingItem.scriptureText}
                  onChange={(e) => setEditingItem({ ...editingItem, scriptureText: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Full Devotional Exposition *</label>
                <textarea
                  rows={5}
                  required
                  value={editingItem.content}
                  onChange={(e) => setEditingItem({ ...editingItem, content: e.target.value })}
                  placeholder="Exposition content..."
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Prayer Charge Point</label>
                <textarea
                  rows={2}
                  value={editingItem.prayerPoint}
                  onChange={(e) => setEditingItem({ ...editingItem, prayerPoint: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Devotional Header Image"
                value={editingItem.imageUrl || ''}
                onChange={(url) => setEditingItem({ ...editingItem, imageUrl: url })}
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
                  <Save size={16} /> Save Devotional
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete */}
      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Delete Devotional?"
        message="Are you sure you want to delete this daily devotional? This operation cannot be undone."
        onConfirm={() => deleteConfirmId && deleteDevotional(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
