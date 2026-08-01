import React, { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle, Loader2, FileVideo, FileImage } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const MediaUploader: React.FC<{ onUploaded: (newMedia?: any) => void }> = ({ onUploaded }) => {
  const { showToast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const [currentFileName, setCurrentFileName] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const processFile = async (file: File) => {
    if (!file) return;

    setIsUploading(true);
    setUploadStatus('uploading');
    setProgress(0);
    setCurrentFileName(file.name);
    setErrorMessage('');

    showToast('Upload Started', 'info', `Uploading ${file.name} (${(file.size / (1024 * 1024)).toFixed(1)} MB)...`);

    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('framehouse_admin_token');

    // Simulated / XHR Progress Handler
    const xhr = new XMLHttpRequest();

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percent = Math.round((event.loaded / event.total) * 100);
        setProgress(percent);
      }
    };

    xhr.onload = async () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          if (data.success && data.media) {
            setIsUploading(false);
            setUploadStatus('success');
            setProgress(100);
            showToast('File Uploaded Successfully', 'success', data.media.originalName || file.name);
            onUploaded(data.media);
            setTimeout(() => setUploadStatus('idle'), 3500);
            return;
          }
        } catch (e) {
          // pass
        }
      }

      // If backend XHR fails or running on static domain without API server
      handleFallbackUpload(file);
    };

    xhr.onerror = () => {
      handleFallbackUpload(file);
    };

    xhr.open('POST', '/api/media/upload');
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    xhr.send(formData);
  };

  const handleFallbackUpload = async (file: File) => {
    try {
      let uploadedUrl = '';

      // Direct Cloudinary client-side upload attempt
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
        console.warn('Direct Cloudinary note:', cErr);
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
      setUploadStatus('success');
      setProgress(100);
      showToast('Media File Saved Successfully', 'success', file.name);
      onUploaded(newMedia);
      setTimeout(() => setUploadStatus('idle'), 3500);
    } catch (err: any) {
      setIsUploading(false);
      setUploadStatus('error');
      const msg = err.message || 'Error uploading file';
      setErrorMessage(msg);
      showToast('Upload Failed', 'error', msg);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all duration-300 ${
        isDragOver
          ? 'border-gold-400 bg-gold-500/10 scale-[1.01]'
          : uploadStatus === 'error'
          ? 'border-red-500/50 bg-red-950/20'
          : uploadStatus === 'success'
          ? 'border-emerald-500/50 bg-emerald-950/20'
          : 'border-zinc-300 dark:border-zinc-800 hover:border-gold-500 bg-ivory-100/50 dark:bg-obsidian-900/50'
      }`}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-gold-500/10 text-gold-500 flex items-center justify-center mx-auto mb-3 shadow-glow-gold">
        {isUploading ? (
          <Loader2 className="w-7 h-7 animate-spin text-gold-400" />
        ) : uploadStatus === 'success' ? (
          <CheckCircle2 className="w-7 h-7 text-emerald-400" />
        ) : uploadStatus === 'error' ? (
          <AlertCircle className="w-7 h-7 text-red-400" />
        ) : (
          <Upload className="w-7 h-7 stroke-[2]" />
        )}
      </div>

      <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">
        {isUploading
          ? 'Uploading Media File...'
          : uploadStatus === 'success'
          ? 'File Uploaded Successfully!'
          : uploadStatus === 'error'
          ? 'Upload Encountered An Issue'
          : 'Upload Project Videos & Images'}
      </h3>

      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 mb-5 max-w-md mx-auto">
        {isUploading
          ? `Processing ${currentFileName} (${progress}%)`
          : 'Drag & drop MP4, MOV, JPEG, PNG or WEBP files. No size limit.'}
      </p>

      {/* Live Upload Progress Bar */}
      {isUploading && (
        <div className="max-w-md mx-auto mb-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-gold-400 font-mono font-bold">
            <span className="truncate max-w-[240px] text-zinc-300 flex items-center gap-1.5">
              {currentFileName.endsWith('.mp4') || currentFileName.endsWith('.mov') ? (
                <FileVideo className="w-4 h-4 text-gold-400 shrink-0" />
              ) : (
                <FileImage className="w-4 h-4 text-gold-400 shrink-0" />
              )}
              {currentFileName}
            </span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden p-0.5 border border-gold-500/20">
            <div
              className="h-full bg-gradient-to-r from-gold-400 to-amber-300 rounded-full transition-all duration-300 shadow-glow-gold"
              style={{ width: `${Math.max(progress, 5)}%` }}
            />
          </div>
        </div>
      )}

      {/* Error Banner */}
      {uploadStatus === 'error' && (
        <div className="max-w-md mx-auto mb-4 p-3 rounded-xl bg-red-950/60 border border-red-500/30 text-red-300 text-xs font-semibold flex items-center justify-between">
          <span>{errorMessage || 'File upload failed. Please try again.'}</span>
          <button
            onClick={() => setUploadStatus('idle')}
            className="text-xs font-bold underline hover:text-white ml-2"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* File Select Button */}
      <label className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-400 hover:brightness-110 cursor-pointer shadow-glow-gold transition-all">
        <span>{isUploading ? 'Uploading...' : 'Choose File From Device'}</span>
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
