import React from 'react';
import { Share2, Copy, Check } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';

interface SocialShareProps {
  title: string;
  url?: string;
}

export const SocialShare: React.FC<SocialShareProps> = ({ title, url }) => {
  const { addToast } = useCMS();
  const [copied, setCopied] = React.useState(false);
  const shareUrl = url || window.location.href;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    addToast('success', 'Link Copied', 'Page link copied to your clipboard.');
    setTimeout(() => setCopied(false), 3000);
  };

  const encodedTitle = encodeURIComponent(`"${title}" — The Wealthy Church International`);
  const encodedUrl = encodeURIComponent(shareUrl);

  const shareWhatsapp = `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`;
  const shareFacebook = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const shareX = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
      <span className="text-xs font-bold text-slate-500 flex items-center space-x-1 mr-1">
        <Share2 size={13} className="text-[#D4AF37]" />
        <span>Share:</span>
      </span>

      <a
        href={shareWhatsapp}
        target="_blank"
        rel="noreferrer"
        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition shadow-sm"
      >
        WhatsApp
      </a>

      <a
        href={shareFacebook}
        target="_blank"
        rel="noreferrer"
        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition shadow-sm"
      >
        Facebook
      </a>

      <a
        href={shareX}
        target="_blank"
        rel="noreferrer"
        className="px-3 py-1 bg-slate-900 hover:bg-black text-white rounded-lg text-xs font-bold transition shadow-sm"
      >
        X (Twitter)
      </a>

      <button
        onClick={handleCopy}
        className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition flex items-center space-x-1 border border-slate-200"
      >
        {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
        <span>{copied ? 'Copied!' : 'Copy Link'}</span>
      </button>
    </div>
  );
};
