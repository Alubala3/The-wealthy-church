import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { Ministry } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { ConfirmModal } from '../common/ConfirmModal';
import { Plus, Search, Users, Edit, Trash2, X, Save } from 'lucide-react';

export const MinistriesManager: React.FC = () => {
  const { ministries, addMinistry, updateMinistry, deleteMinistry } = useCMS();

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<Ministry> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Partial<Ministry> = {
    name: '',
    description: '',
    leaderName: '',
    leaderTitle: 'Ministry Leader',
    meetingSchedule: 'Wednesdays at 5:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80',
    status: 'active',
    isFeatured: true,
    order: ministries.length + 1,
    activities: ['Praise & Worship', 'Prayer Intercession', 'Community Outreach'],
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.name) return;

    if (editingItem.id) {
      await updateMinistry(editingItem.id, editingItem);
    } else {
      await addMinistry(editingItem as Omit<Ministry, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const filteredMinistries = ministries.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.leaderName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Users className="text-sky-500" size={24} /> Church Ministries Management
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Organize worship, youth, women, men, and evangelism arms across Bamenda.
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
          <span>Add Ministry Arm</span>
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search ministry name or leader..."
          className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMinistries.map((min) => (
          <div
            key={min.id}
            className="bg-slate-800/90 rounded-3xl p-5 border border-slate-700/80 flex flex-col justify-between space-y-4 hover:border-purple-800 transition"
          >
            <div className="space-y-3">
              {min.imageUrl && (
                <img src={min.imageUrl} alt={min.name} className="w-full h-32 object-cover rounded-2xl" />
              )}
              <h3 className="text-lg font-bold font-serif text-white">{min.name}</h3>
              <p className="text-xs text-[#D4AF37] font-semibold">Leader: {min.leaderName}</p>
              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{min.description}</p>
              <p className="text-[11px] text-slate-500">🗓️ {min.meetingSchedule}</p>
            </div>

            <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                min.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'
              }`}>
                {min.status}
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setEditingItem({ ...min });
                    setIsModalOpen(true);
                  }}
                  className="p-1.5 text-slate-300 hover:text-white bg-slate-700/60 rounded-lg"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(min.id)}
                  className="p-1.5 text-rose-400 hover:text-rose-300 bg-rose-500/10 rounded-lg"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold font-serif text-white">
                {editingItem.id ? 'Edit Ministry' : 'Add Ministry Arm'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Ministry Name *</label>
                <input
                  type="text"
                  required
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  placeholder="e.g. Wealthy Worship Choir"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Leader Name</label>
                  <input
                    type="text"
                    value={editingItem.leaderName}
                    onChange={(e) => setEditingItem({ ...editingItem, leaderName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Meeting Schedule</label>
                  <input
                    type="text"
                    value={editingItem.meetingSchedule}
                    onChange={(e) => setEditingItem({ ...editingItem, meetingSchedule: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Ministry Overview</label>
                <textarea
                  rows={3}
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Ministry Photo"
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
                  <Save size={16} /> Save Ministry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Delete Ministry?"
        message="Are you sure you want to delete this ministry arm?"
        onConfirm={() => deleteConfirmId && deleteMinistry(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
