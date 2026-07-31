import React, { useState } from 'react';
import { useCMS } from '../../../context/CMSContext';
import { SEOMetadata } from '../common/SEOMetadata';
import { Breadcrumbs } from '../common/Breadcrumbs';
import { SocialShare } from '../common/SocialShare';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { homepage, settings, submitContactForm, addToast, socialLinks } = useCMS();
  const contactData = homepage.contactSection;

  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.fullName || !contactForm.email || !contactForm.message) {
      addToast('warning', 'Missing Fields', 'Please fill in all required fields.');
      return;
    }
    setSubmitting(true);
    await submitContactForm(contactForm);
    addToast('success', 'Message Sent!', 'Thank you! Your message has been sent to Apostle Walter Epie and the pastoral office.');
    setContactForm({ fullName: '', email: '', phone: '', subject: '', message: '' });
    setSubmitting(false);
  };

  return (
    <div className="bg-[#F8F5FB] min-h-screen pb-20 space-y-8">
      <SEOMetadata
        title="Contact Pastoral Office & Location"
        description={`Contact Apostle Walter Epie and the sanctuary office at ${settings.churchName}, Mankon Che Street, Bamenda, Cameroon.`}
      />
      <Breadcrumbs items={[{ label: 'Contact Us' }]} onNavigate={onNavigate} />

      {/* Page Header */}
      <section className="bg-[#1E1029] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <span className="px-3.5 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold uppercase rounded-full border border-[#D4AF37]/40">
            Pastoral Office & Sanctuary Location
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
            {contactData.heading || 'Get in Touch with Us'}
          </h1>
          <p className="text-sm text-purple-200 max-w-2xl mx-auto">
            {contactData.subheading || 'We look forward to welcoming you at our sanctuary in Bamenda or hearing your prayer request.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Message Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-purple-900/10 shadow-sm space-y-6">
            <h3 className="text-xl font-bold font-serif text-[#1E1029]">Send a Direct Message / Prayer Request</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={contactForm.fullName}
                    onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                    placeholder="e.g. Divine Mbeng"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    placeholder="+237 677 000 000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Subject</label>
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Prayer Request / Counseling"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Your Message *</label>
                <textarea
                  required
                  rows={5}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Write your message or prayer request here..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-[#5A2675] hover:bg-[#431c57] text-white font-bold text-xs rounded-xl transition shadow-lg shadow-purple-900/20 flex items-center justify-center space-x-2"
              >
                <span>{submitting ? 'Sending Message...' : 'Send Message Now'}</span>
                <Send size={16} />
              </button>
            </form>
          </div>

          {/* Contact Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1E1029] text-white p-8 rounded-3xl space-y-6 shadow-xl border border-purple-900/50">
              <div>
                <h3 className="text-xl font-bold font-serif text-[#D4AF37]">{settings.churchName}</h3>
                <p className="text-xs text-purple-200">Senior Pastor: {settings.seniorPastor}</p>
              </div>

              <div className="space-y-4 text-xs text-slate-300 border-t border-purple-800 pt-4">
                <p className="flex items-start">
                  <MapPin size={18} className="mr-2 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{contactData.streetAddress}, {contactData.city}, {contactData.region}, {contactData.country}</span>
                </p>
                <p className="flex items-center">
                  <Phone size={18} className="mr-2 text-[#D4AF37] shrink-0" />
                  <span>Primary Phone: {contactData.phone1}</span>
                </p>
                {contactData.phone2 && (
                  <p className="flex items-center">
                    <Phone size={18} className="mr-2 text-[#D4AF37] shrink-0" />
                    <span>Secondary Phone: {contactData.phone2}</span>
                  </p>
                )}
                <p className="flex items-center">
                  <Mail size={18} className="mr-2 text-[#D4AF37] shrink-0" />
                  <span>{contactData.email}</span>
                </p>
              </div>

              <SocialShare title="Contact The Wealthy Church International Bamenda" />
            </div>

            {/* Google Maps Frame */}
            {contactData.googleMapsEmbedUrl && (
              <div className="rounded-3xl overflow-hidden border border-slate-200 h-64 shadow-sm bg-slate-100">
                <iframe
                  src={contactData.googleMapsEmbedUrl}
                  title="Google Maps Location"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
