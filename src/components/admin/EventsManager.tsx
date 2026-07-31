import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { ChurchEvent } from '../../types';
import { ImageUploader } from '../common/ImageUploader';
import { ConfirmModal } from '../common/ConfirmModal';
import { Plus, Search, Calendar, Edit, Trash2, MapPin, Clock, X, Save } from 'lucide-react';

export const EventsManager: React.FC = () => {
  const { events, addEvent, updateEvent, deleteEvent } = useCMS();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Partial<ChurchEvent> | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const initialFormState: Partial<ChurchEvent> = {
    title: '',
    date: new Date().toISOString().split('T')[0],
    startTime: '08:30 AM',
    endTime: '11:30 AM',
    location: 'Main Sanctuary, Mankon Che Street, Bamenda, Cameroon',
    venueType: 'In-Person',
    description: '',
    category: 'Conference',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    isFeatured: true,
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem?.title) return;

    if (editingItem.id) {
      await updateEvent(editingItem.id, editingItem);
    } else {
      await addEvent(editingItem as Omit<ChurchEvent, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const filteredEvents = events.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Calendar className="text-emerald-500" size={24} /> Church Events Management
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Schedule conferences, miracle services, and special worship meetings in Bamenda.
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
          <span>Schedule New Event</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search event title or location..."
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs">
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            className="bg-slate-800/90 rounded-3xl p-5 border border-slate-700/80 flex flex-col justify-between space-y-4 hover:border-purple-800 transition"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
                  {evt.category}
                </span>
                <span className="text-xs text-slate-400 font-semibold">{evt.date}</span>
              </div>

              <h3 className="text-base font-bold font-serif text-white line-clamp-2">{evt.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{evt.description}</p>

              <div className="p-2.5 bg-slate-900 rounded-xl space-y-1 text-xs text-slate-300">
                <p className="flex items-center"><Clock size={12} className="mr-1.5 text-[#D4AF37]" /> {evt.startTime} – {evt.endTime}</p>
                <p className="flex items-center"><MapPin size={12} className="mr-1.5 text-[#D4AF37]" /> {evt.location}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 uppercase text-[10px] font-bold">{evt.venueType}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setEditingItem({ ...evt });
                    setIsModalOpen(true);
                  }}
                  className="p-1.5 text-slate-300 hover:text-white bg-slate-700/60 hover:bg-slate-700 rounded-lg transition"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(evt.id)}
                  className="p-1.5 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg transition"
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
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold font-serif text-white">
                {editingItem.id ? 'Edit Event' : 'Schedule New Event'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white p-1">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Event Title *</label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                  placeholder="e.g. Dominion & Anointing Convention"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Date</label>
                  <input
                    type="date"
                    required
                    value={editingItem.date}
                    onChange={(e) => setEditingItem({ ...editingItem, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Start Time</label>
                  <input
                    type="text"
                    value={editingItem.startTime}
                    onChange={(e) => setEditingItem({ ...editingItem, startTime: e.target.value })}
                    placeholder="08:30 AM"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">End Time</label>
                  <input
                    type="text"
                    value={editingItem.endTime}
                    onChange={(e) => setEditingItem({ ...editingItem, endTime: e.target.value })}
                    placeholder="12:00 PM"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Sanctuary Location Address</label>
                <input
                  type="text"
                  required
                  value={editingItem.location}
                  onChange={(e) => setEditingItem({ ...editingItem, location: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Event Description</label>
                <textarea
                  rows={3}
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <ImageUploader
                label="Event Banner"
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
                  <Save size={16} /> Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Delete Event?"
        message="Are you sure you want to remove this scheduled event?"
        onConfirm={() => deleteConfirmId && deleteEvent(deleteConfirmId)}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
