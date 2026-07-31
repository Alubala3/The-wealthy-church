import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { GalleryItem } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { ConfirmModal } from '../common/ConfirmModal';
import { Plus, Image as ImageIcon, Trash2, X, Save } from 'lucide-react';

export const GalleryManager: React.FC = () => {
  const { gallery, addGalleryItem, deleteGalleryItem } = useCMS();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<GalleryItem>>({
    title: '',
    category: 'Sunday Worship',
    imageUrl: '',
    caption: 'Glorious service at Mankon Che Street Sanctuary',
    tags: ['Sanctuary', 'Worship', 'Bamenda'],
  });
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem.title || !editingItem.imageUrl) return;

    await addGalleryItem(editingItem as Omit<GalleryItem, 'id' | 'createdAt'>);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <ImageIcon className="text-[#D4AF37]" size={24} /> Sanctuary Gallery & Media
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Upload worship moments, miracle service photos, and sanctuary media.
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg shadow-purple-900/40 flex items-center space-x-2 border border-[#D4AF37]/30"
        >
          <Plus size={16} className="text-[#D4AF37]" />
          <span>Upload Image Asset</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.map((img) => (
          <div key={img.id} className="relative group aspect-square rounded-2xl overflow-hidden bg-slate-800 border border-slate-700">
            <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
            <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition p-4 flex flex-col justify-between text-white text-xs">
              <div>
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase">{img.category}</span>
                <p className="font-bold mt-1">{img.title}</p>
              </div>
              <button
                onClick={() => setDeleteConfirmId(img.id)}
                className="self-end p-1.5 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold font-serif text-white">Upload New Photo Asset</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Image Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Anointing Service Worship"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Category</label>
                <input
                  type="text"
                  value={editingItem.category}
                  onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Photo File / URL"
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
                  <Save size={16} /> Save Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Delete Photo?"
        message="Are you sure you want to delete this photo asset?"
        onConfirm={() => deleteConfirmId && deleteGalleryItem(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
