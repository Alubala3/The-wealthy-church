import React, { useState } from 'react';
import { useCMS } from '../../context/CMSContext';
import { ContactMessage } from '../../types';
import { ConfirmModal } from '../common/ConfirmModal';
import { Inbox, Search, CheckCircle, Archive, Trash2, Mail, Phone, Calendar, X, Save } from 'lucide-react';

export const ContactInboxManager: React.FC = () => {
  const { contactMessages, updateContactMessage, deleteContactMessage } = useCMS();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unread' | 'read' | 'archived'>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [internalNoteInput, setInternalNoteInput] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredMessages = contactMessages.filter((msg) => {
    const matchesSearch =
      msg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || msg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSelectMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    setInternalNoteInput(msg.internalNotes || '');
    if (msg.status === 'unread') {
      updateContactMessage(msg.id, { status: 'read' });
    }
  };

  const handleSaveInternalNotes = async () => {
    if (!selectedMessage) return;
    await updateContactMessage(selectedMessage.id, { internalNotes: internalNoteInput });
    setSelectedMessage({ ...selectedMessage, internalNotes: internalNoteInput });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-extrabold font-serif text-white flex items-center gap-2">
            <Inbox className="text-amber-400" size={24} /> Contact & Prayer Inbox
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Read prayer requests and contact messages sent by church members and visitors.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search sender, email or prayer text..."
            className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#5A2675]"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs">
          {(['all', 'unread', 'read', 'archived'] as const).map((st) => (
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto">
          {filteredMessages.length === 0 ? (
            <div className="p-8 text-center bg-slate-800/80 rounded-3xl border border-slate-700 text-slate-400 text-xs">
              No messages found.
            </div>
          ) : (
            filteredMessages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleSelectMessage(msg)}
                className={`p-4 rounded-2xl border cursor-pointer transition space-y-2 ${
                  selectedMessage?.id === msg.id
                    ? 'bg-[#5A2675]/30 border-[#D4AF37]'
                    : msg.status === 'unread'
                    ? 'bg-slate-800 border-purple-800'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    {msg.status === 'unread' && <div className="w-2 h-2 rounded-full bg-rose-500" />}
                    <span className="font-bold text-white">{msg.fullName}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{new Date(msg.submittedAt).toLocaleDateString()}</span>
                </div>
                <p className="text-xs text-[#D4AF37] font-semibold">{msg.subject || 'General Inquiry'}</p>
                <p className="text-xs text-slate-400 line-clamp-2">{msg.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Message Detail View */}
        <div className="lg:col-span-7 bg-slate-800/90 p-6 rounded-3xl border border-slate-700/80 space-y-6">
          {selectedMessage ? (
            <div className="space-y-6 text-xs">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div>
                  <h3 className="text-base font-bold text-white font-serif">{selectedMessage.fullName}</h3>
                  <p className="text-slate-400">{selectedMessage.email} • {selectedMessage.phone || 'No phone'}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() =>
                      updateContactMessage(selectedMessage.id, {
                        status: selectedMessage.status === 'archived' ? 'read' : 'archived',
                      })
                    }
                    className="p-2 bg-slate-900 hover:bg-slate-700 text-slate-300 rounded-xl"
                    title="Archive Message"
                  >
                    <Archive size={16} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(selectedMessage.id)}
                    className="p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-xl"
                    title="Delete Message"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-700 space-y-2">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase">Subject: {selectedMessage.subject}</span>
                <p className="text-slate-200 text-sm whitespace-pre-wrap leading-relaxed">{selectedMessage.message}</p>
              </div>

              {/* Internal Pastoral Notes */}
              <div className="space-y-2">
                <label className="block text-slate-400 font-bold uppercase text-[10px]">
                  Internal Pastoral & Team Notes
                </label>
                <textarea
                  rows={3}
                  value={internalNoteInput}
                  onChange={(e) => setInternalNoteInput(e.target.value)}
                  placeholder="Record pastoral prayer notes or response follow-up state..."
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs"
                />
                <button
                  type="button"
                  onClick={handleSaveInternalNotes}
                  className="px-4 py-2 bg-[#5A2675] text-white font-bold rounded-xl flex items-center gap-1.5 shadow"
                >
                  <Save size={14} /> Save Pastoral Notes
                </button>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center text-slate-500 text-xs">
              Select a message from the list to view full details and record pastoral notes.
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={!!deleteConfirmId}
        title="Delete Message?"
        message="Are you sure you want to delete this message?"
        onConfirm={() => {
          if (deleteConfirmId) {
            deleteContactMessage(deleteConfirmId);
            setSelectedMessage(null);
            setDeleteConfirmId(null);
          }
        }}
        onClose={() => setDeleteConfirmId(null)}
      />
    </div>
  );
};
