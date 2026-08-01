import React, { useState } from 'react';
import { Upload, Check, Copy } from 'lucide-react';
import { fetchApi } from '../../lib/api';
import { useToast } from '../../context/ToastContext';

export const MediaUploader: React.FC<{ onUploaded: () => void }> = ({ onUploaded }) => {
  const { showToast } = useToast();
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const formData = new FormData();
    formData.append('file', file);

    setIsUploading(true);

    try {
      const token = localStorage.getItem('framehouse_admin_token');
      const res = await fetch('/api/media/upload', {
        method: 'POST',
        headers: {
          Authorization: token ? `Bearer ${token}` : '',
        },
        body: formData,
      });

      const data = await res.json();
      setIsUploading(false);

      if (data.success) {
        showToast('File Uploaded Successfully', 'success', data.media.originalName);
        onUploaded();
      } else {
        showToast('Upload Failed', 'error', data.message);
      }
    } catch (err: any) {
      setIsUploading(false);
      showToast('Upload Error', 'error', err.message);
    }
  };

  return (
    <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-3xl p-8 text-center hover:border-gold-500 transition-colors bg-ivory-100/50 dark:bg-obsidian-900/50">
      <div className="w-12 h-12 rounded-full bg-gold-500/10 text-gold-500 flex items-center justify-center mx-auto mb-3">
        <Upload className="w-6 h-6" />
      </div>
      <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-white">
        Upload Project Images & Videos
      </h3>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-4 max-w-sm mx-auto">
        Drag & drop MP4, MOV, JPEG, PNG or WEBP files (Max file size: 50MB).
      </p>

      <label className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gold-500 hover:bg-gold-400 cursor-pointer shadow-glow-gold">
        <span>{isUploading ? 'Uploading File...' : 'Choose File'}</span>
        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
      </label>
    </div>
  );
};
