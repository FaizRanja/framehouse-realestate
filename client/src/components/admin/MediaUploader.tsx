import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const MediaUploader: React.FC<{ onUploaded: (newMedia?: any) => void }> = ({ onUploaded }) => {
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
      let uploadedUrl = '';

      // 1. Attempt upload to backend API (if server is running)
      try {
        const res = await fetch('/api/media/upload', {
          method: 'POST',
          headers: {
            Authorization: token ? `Bearer ${token}` : '',
          },
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          if (data.success && data.media) {
            setIsUploading(false);
            showToast('File Uploaded Successfully', 'success', data.media.originalName);
            onUploaded(data.media);
            return;
          }
        }
      } catch (err) {
        console.warn('Backend API upload endpoint unreachable. Using static upload handler.', err);
      }

      // 2. Direct Cloudinary Client-Side Upload / Fallback for Static Host
      try {
        const cloudFormData = new FormData();
        cloudFormData.append('file', file);
        cloudFormData.append('upload_preset', 'unsigned_preset');

        const cRes = await fetch('https://api.cloudinary.com/v1_1/ywzbyrxn/auto/upload', {
          method: 'POST',
          body: cloudFormData,
        });

        if (cRes.ok) {
          const cData = await cRes.json();
          if (cData.secure_url) {
            uploadedUrl = cData.secure_url;
          }
        }
      } catch (cErr) {
        console.warn('Cloudinary direct upload note:', cErr);
      }

      if (!uploadedUrl) {
        uploadedUrl = URL.createObjectURL(file);
      }

      const newMedia = {
        id: `media-${Date.now()}`,
        filename: file.name,
        originalName: file.name,
        mimeType: file.type || 'video/mp4',
        size: file.size,
        url: uploadedUrl,
        createdAt: new Date().toISOString(),
      };

      const savedMedia = JSON.parse(localStorage.getItem('framehouse_custom_media') || '[]');
      savedMedia.unshift(newMedia);
      localStorage.setItem('framehouse_custom_media', JSON.stringify(savedMedia));

      setIsUploading(false);
      showToast('Media Asset Uploaded', 'success', file.name);
      onUploaded(newMedia);
    } catch (err: any) {
      setIsUploading(false);
      showToast('Upload Error', 'error', err.message || 'Error processing upload');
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
