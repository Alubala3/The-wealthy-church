import React, { useState } from 'react';
import { Upload, X, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import { storage } from '../../lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  placeholder?: string;
  aspectRatio?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  label = 'Image Asset',
  placeholder = 'https://images.unsplash.com/... or upload image',
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url'>('upload');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleFileChange = async (file: File) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    setUploading(true);
    setProgress(10);

    // If real storage exists, upload to Firebase Storage
    if (storage) {
      try {
        const storageRef = ref(storage, `cms_uploads/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on(
          'state_changed',
          (snapshot) => {
            const p = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
            setProgress(p);
          },
          (error) => {
            console.warn('Storage upload error fallback to Base64:', error);
            readAsBase64(file);
          },
          async () => {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            onChange(downloadURL);
            setUploading(false);
          }
        );
        return;
      } catch (e) {
        console.warn('Firebase Storage error fallback to Base64:', e);
      }
    }

    // Fallback: convert to base64 data URL
    readAsBase64(file);
  };

  const readAsBase64 = (file: File) => {
    const reader = new FileReader();
    reader.onprogress = (e) => {
      if (e.lengthComputable) {
        setProgress(Math.round((e.loaded / e.total) * 100));
      }
    };
    reader.onloadend = () => {
      onChange(reader.result as string);
      setUploading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-semibold text-slate-800">{label}</label>}

      {/* Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('upload')}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition ${
            activeTab === 'upload'
              ? 'bg-[#5A2675] text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Upload size={14} /> File Upload
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('url')}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md transition ${
            activeTab === 'url'
              ? 'bg-[#5A2675] text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <LinkIcon size={14} /> Direct Image URL
        </button>
      </div>

      {activeTab === 'url' ? (
        <div className="relative">
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5A2675]"
          />
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files?.[0]) handleFileChange(e.dataTransfer.files[0]);
          }}
          className={`relative border-2 border-dashed rounded-xl p-4 text-center transition ${
            dragOver ? 'border-[#5A2675] bg-[#5A2675]/5' : 'border-slate-300 hover:border-[#5A2675]/50 bg-slate-50'
          }`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center space-y-1">
            <Upload size={24} className="text-[#5A2675]" />
            <p className="text-xs font-medium text-slate-700">
              Drag and drop image file here, or <span className="text-[#5A2675] underline font-semibold">browse</span>
            </p>
            <p className="text-[11px] text-slate-500">Supports PNG, JPG, WEBP (Max 5MB)</p>
          </div>
        </div>
      )}

      {uploading && (
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mt-1">
          <div className="bg-[#D4AF37] h-2 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      )}

      {value && (
        <div className="relative mt-2 group rounded-xl overflow-hidden border border-slate-200 bg-slate-100 max-h-48 flex items-center justify-center">
          <img src={value} alt="Preview" className="max-h-44 w-auto object-contain rounded-lg shadow-sm" />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full hover:bg-red-700 transition shadow"
            title="Remove Image"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
};
