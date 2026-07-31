import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { Heart, Copy, Check, ShieldCheck, Sparkles, Send } from 'lucide-react';

interface GivePageProps {
  onNavigate: (path: string) => void;
}

export const GivePage: React.FC<GivePageProps> = ({ onNavigate }) => {
  const { homepage, settings, addToast } = useCMS();
  const givingData = homepage.givingSection;

  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [pledgeForm, setPledgeForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    amount: '',
    purpose: 'Tithe',
    notes: '',
  });
  const [submittingPledge, setSubmittingPledge] = useState(false);

  const handleCopyText = (text: string, key: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    addToast('success', 'Copied to Clipboard', `${label}: ${text}`);
    setTimeout(() => setCopiedKey(null), 3000);
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeForm.fullName || !pledgeForm.amount) {
      addToast('warning', 'Missing Fields', 'Please enter your name and pledge amount.');
      return;
    }
    setSubmittingPledge(true);
    setTimeout(() => {
      addToast('success', 'Covenant Seed Registered', 'May the Lord reward your generous seed according to His glory!');
      setPledgeForm({ fullName: '', email: '', phone: '', amount: '', purpose: 'Tithe', notes: '' });
      setSubmittingPledge(false);
    }, 600);
  };

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Covenant Giving & Partnership"
        description={`Partner with ${settings.churchName} through tithes, offerings, building seed, and gospel outreach in Cameroon.`}
      />
      <Breadcrumbs items={[{ label: 'Give & Partner' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3.5 py-1 bg-[#D4AF37] text-slate-950 font-bold text-xs rounded-full uppercase">
            Covenant Partnership & Sowing
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            {givingData.heading || 'Kingdom Giving & Partnership'}
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            {givingData.subheading || 'Honor the Lord with your substance and with the firstfruits of all your increase.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Scripture Charge */}
        <section className="bg-white rounded-3xl p-8 border border-purple-900/10 shadow-sm max-w-4xl mx-auto text-center space-y-4">
          <Sparkles size={32} className="mx-auto text-[#D4AF37]" />
          <h3 className="text-xl font-bold font-serif text-[#1E1029]">The Power of Covenant Seed</h3>
          <blockquote className="text-sm text-slate-700 italic font-serif max-w-2xl mx-auto">
            "{givingData.scriptureVerse || 'Give, and it shall be given unto you; good measure, pressed down, and shaken together, and running over.'}"
          </blockquote>
          <p className="text-xs font-bold text-[#5A2675] uppercase">{givingData.scriptureRef || 'Luke 6:38'}</p>
        </section>

        {/* Giving Details Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bank Accounts */}
          <div className="bg-[#1E1029] text-white p-8 rounded-3xl border border-purple-900/50 space-y-6 shadow-xl">
            <h3 className="text-lg font-bold text-[#D4AF37] flex items-center gap-2">
              🏦 Bank Account Transfers (Cameroon & International)
            </h3>
            <div className="space-y-4 text-xs">
              {givingData.bankDetails.map((b, i) => (
                <div key={i} className="p-4 bg-[#2D133B] rounded-2xl border border-purple-900/30 space-y-2">
                  <p className="font-bold text-white text-sm">{b.bankName}</p>
                  <div className="flex items-center justify-between text-purple-200">
                    <span>Account No: <span className="font-mono text-[#D4AF37] font-bold">{b.accountNumber}</span></span>
                    <button
                      onClick={() => handleCopyText(b.accountNumber, `bank-page-${i}`, `${b.bankName} Account`)}
                      className="px-2.5 py-1 bg-purple-900/80 hover:bg-purple-800 text-xs font-bold rounded flex items-center gap-1 text-[#D4AF37]"
                    >
                      {copiedKey === `bank-page-${i}` ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === `bank-page-${i}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-slate-300">Account Name: {b.accountName}</p>
                  {b.swiftCode && <p className="text-slate-400">SWIFT: {b.swiftCode}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Money */}
          <div className="bg-[#1E1029] text-white p-8 rounded-3xl border border-purple-900/50 space-y-6 shadow-xl">
            <h3 className="text-lg font-bold text-[#D4AF37] flex items-center gap-2">
              📱 Mobile Money (MTN / Orange Cameroon)
            </h3>
            <div className="space-y-4 text-xs">
              {givingData.mobileMoney.map((m, i) => (
                <div key={i} className="p-4 bg-[#2D133B] rounded-2xl border border-purple-900/30 space-y-2">
                  <p className="font-bold text-amber-400 text-sm">{m.provider}</p>
                  <div className="flex items-center justify-between text-purple-200">
                    <span>Phone: <span className="font-mono text-[#D4AF37] font-bold">{m.phone}</span></span>
                    <button
                      onClick={() => handleCopyText(m.phone, `momo-page-${i}`, `${m.provider} Number`)}
                      className="px-2.5 py-1 bg-purple-900/80 hover:bg-purple-800 text-xs font-bold rounded flex items-center gap-1 text-[#D4AF37]"
                    >
                      {copiedKey === `momo-page-${i}` ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === `momo-page-${i}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <p className="text-slate-300">Account Name: {m.name}</p>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-purple-200 italic">{givingData.givingInstructions}</p>
          </div>
        </div>

        {/* Giving Notification / Seed Pledge Form */}
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-purple-900/10 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold font-serif text-[#1E1029]">Notify Church Finance of Your Seed</h3>
            <p className="text-xs text-slate-600">Submit this form after making your bank transfer or mobile money seed for official record & prayer blessing.</p>
          </div>

          <form onSubmit={handlePledgeSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={pledgeForm.fullName}
                  onChange={(e) => setPledgeForm({ ...pledgeForm, fullName: e.target.value })}
                  placeholder="Your Name"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Purpose / Category</label>
                <select
                  value={pledgeForm.purpose}
                  onChange={(e) => setPledgeForm({ ...pledgeForm, purpose: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675] font-semibold"
                >
                  <option value="Tithe">Tithe (10%)</option>
                  <option value="Offering">General Offering</option>
                  <option value="Building Seed">Sanctuary Building Project</option>
                  <option value="Partnership">Apostolic Partnership</option>
                  <option value="Firstfruit">Firstfruit Seed</option>
                  <option value="Other">Other Covenant Seed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Amount Given (XAF / USD) *</label>
                <input
                  type="text"
                  required
                  value={pledgeForm.amount}
                  onChange={(e) => setPledgeForm({ ...pledgeForm, amount: e.target.value })}
                  placeholder="e.g. 50,000 XAF"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-bold mb-1">Phone / WhatsApp</label>
                <input
                  type="tel"
                  value={pledgeForm.phone}
                  onChange={(e) => setPledgeForm({ ...pledgeForm, phone: e.target.value })}
                  placeholder="+237 677 000 000"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submittingPledge}
              className="w-full py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg flex items-center justify-center space-x-2"
            >
              <span>{submittingPledge ? 'Registering...' : 'Register Giving Confirmation'}</span>
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
