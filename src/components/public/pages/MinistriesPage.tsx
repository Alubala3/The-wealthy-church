import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Users, Calendar, Mail, CheckCircle, Send } from 'lucide-react';
import { Ministry } from '../../../types';

interface MinistriesPageProps {
  onNavigate: (path: string) => void;
}

export const MinistriesPage: React.FC<MinistriesPageProps> = ({ onNavigate }) => {
  const { ministries, settings, addToast } = useCMS();
  const activeMinistries = ministries.filter((m) => m.status === 'active');

  const [selectedMinistry, setSelectedMinistry] = useState<Ministry | null>(null);

  // Form State for Joining a Ministry
  const [joinForm, setJoinForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    ministryName: '',
    notes: '',
  });
  const [submittingJoin, setSubmittingJoin] = useState(false);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinForm.fullName || !joinForm.email || !joinForm.ministryName) {
      addToast('warning', 'Missing Fields', 'Please complete all required fields.');
      return;
    }
    setSubmittingJoin(true);
    setTimeout(() => {
      addToast('success', 'Application Received!', `Your application to join ${joinForm.ministryName} has been submitted to the pastoral leadership.`);
      setJoinForm({ fullName: '', email: '', phone: '', ministryName: '', notes: '' });
      setSelectedMinistry(null);
      setSubmittingJoin(false);
    }, 600);
  };

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Kingdom Ministries & Arms"
        description={`Explore ministry arms at ${settings.churchName}, Bamenda. Choir, Youth, Evangelism, Women of Faith, Men of Valor.`}
      />
      <Breadcrumbs items={[{ label: 'Ministries & Arms' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase rounded-full border border-[#D4AF37]/40">
            Kingdom Service & Fellowship
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            Church Ministries & Leadership Arms
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            Discover your place of service, growth, and fellowship within the body of Christ at The Wealthy Church International.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Ministries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeMinistries.map((min) => (
            <div
              key={min.id}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {min.imageUrl && (
                  <img src={min.imageUrl} alt={min.name} loading="lazy" className="w-full h-44 object-cover rounded-2xl shadow-sm" />
                )}
                <h3 className="text-xl font-bold font-serif text-[#1E1029]">{min.name}</h3>
                <div className="space-y-1 text-xs text-slate-600">
                  <p className="font-semibold text-[#5A2675]">Leader: {min.leaderName}</p>
                  <p className="flex items-center text-slate-500"><Calendar size={12} className="mr-1 text-[#5A2675]" /> {min.meetingSchedule}</p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{min.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setSelectedMinistry(min);
                    setJoinForm((prev) => ({ ...prev, ministryName: min.name }));
                  }}
                  className="w-full py-2.5 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition flex items-center justify-center space-x-1.5"
                >
                  <Users size={14} />
                  <span>Join {min.name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Join Ministry Modal */}
      {selectedMinistry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setSelectedMinistry(null)}
              className="absolute top-4 right-4 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition text-xs font-bold"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase text-[#5A2675]">Kingdom Service Application</span>
              <h3 className="text-2xl font-bold font-serif text-slate-900">Join {selectedMinistry.name}</h3>
              <p className="text-xs text-slate-600">Leader: {selectedMinistry.leaderName} • {selectedMinistry.meetingSchedule}</p>
            </div>

            <form onSubmit={handleJoinSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={joinForm.fullName}
                  onChange={(e) => setJoinForm({ ...joinForm, fullName: e.target.value })}
                  placeholder="e.g. Mary Ngu"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={joinForm.email}
                    onChange={(e) => setJoinForm({ ...joinForm, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={joinForm.phone}
                    onChange={(e) => setJoinForm({ ...joinForm, phone: e.target.value })}
                    placeholder="+237 677 000 000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Brief Statement / Background</label>
                <textarea
                  rows={3}
                  value={joinForm.notes}
                  onChange={(e) => setJoinForm({ ...joinForm, notes: e.target.value })}
                  placeholder="Tell us why you would love to serve in this ministry arm..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>

              <button
                type="submit"
                disabled={submittingJoin}
                className="w-full py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg flex items-center justify-center space-x-2"
              >
                <span>{submittingJoin ? 'Submitting Application...' : 'Submit Application'}</span>
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
