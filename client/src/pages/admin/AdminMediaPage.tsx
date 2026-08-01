import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { MediaItem } from '../../types';
import { MediaUploader } from '../../components/admin/MediaUploader';
import { Copy, Trash2, Check, Play, ExternalLink, Film } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { getMediaUrl } from '../../lib/utils';

export const AdminMediaPage: React.FC = () => {
  const { showToast } = useToast();
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePreviewUrl, setActivePreviewUrl] = useState<string | null>(null);

  const loadMedia = async () => {
    const customMedia = JSON.parse(localStorage.getItem('framehouse_custom_media') || '[]');
    const res = await fetchApi('/media');
    if (res.success && res.media) {
      setMediaList([...customMedia, ...res.media]);
    } else {
      setMediaList([...customMedia]);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showToast('Media URL Copied to Clipboard', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this media asset permanently?')) return;
    const customMedia = JSON.parse(localStorage.getItem('framehouse_custom_media') || '[]');
    const updatedCustom = customMedia.filter((m: any) => m.id !== id);
    localStorage.setItem('framehouse_custom_media', JSON.stringify(updatedCustom));

    await fetchApi(`/media/${id}`, { method: 'DELETE' });
    showToast('Media File Deleted', 'info');
    loadMedia();
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-zinc-900 dark:text-white">
            Media Asset Library
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Upload property video MP4 files & poster images directly to the backend storage folder.
          </p>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-gold-500/10 text-gold-400 border border-gold-500/30 hover:bg-gold-500 hover:text-black transition-colors"
        >
          <span>View On Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Upload Drag & Drop Box */}
      <MediaUploader onUploaded={loadMedia} />

      {/* Uploaded Files Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
            <Film className="w-4 h-4 text-gold-500" />
            Uploaded Media Assets ({mediaList.length})
          </h3>
          <span className="text-xs text-zinc-500">
            Stored in: <code className="text-gold-400 font-mono">/server/uploads/</code>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mediaList.map((item) => {
            const resolvedUrl = getMediaUrl(item.url);
            const isVideo = item.mimeType?.startsWith('video') || item.url?.endsWith('.mp4') || item.url?.endsWith('.mov');

            return (
              <div
                key={item.id}
                className="bg-pearl-50 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between group hover:border-gold-500/50 transition-colors"
              >
                {/* Media Preview Box */}
                <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden group">
                  {isVideo ? (
                    <video
                      src={resolvedUrl}
                      controls
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={resolvedUrl}
                      alt={item.originalName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-black/80 text-gold-400 border border-gold-500/30 backdrop-blur-md">
                    {isVideo ? 'Video MP4' : 'Image'}
                  </div>

                  {isVideo && (
                    <button
                      onClick={() => setActivePreviewUrl(resolvedUrl)}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                      aria-label="Play Full Screen"
                    >
                      <div className="w-12 h-12 rounded-full bg-gold-500 text-black flex items-center justify-center shadow-glow-gold">
                        <Play className="w-6 h-6 fill-current translate-x-0.5" />
                      </div>
                    </button>
                  )}
                </div>

                {/* Info Bar */}
                <div className="p-3 space-y-1">
                  <p className="text-xs font-semibold text-zinc-900 dark:text-white truncate" title={item.originalName}>
                    {item.originalName}
                  </p>
                  <p className="text-[10px] text-zinc-500 font-mono truncate">
                    {item.url}
                  </p>
                </div>

                {/* Actions Footer */}
                <div className="p-3 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleCopyUrl(resolvedUrl, item.id)}
                    className="flex-1 py-1.5 rounded-lg bg-zinc-800 text-white hover:bg-gold-500 hover:text-black font-semibold text-[11px] flex items-center justify-center gap-1 transition-colors"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === item.id ? 'Copied URL!' : 'Copy Link'}</span>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-colors"
                    aria-label="Delete asset"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Video Preview Modal */}
      {activePreviewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-obsidian-950 border border-gold-500/40 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-4 bg-obsidian-900 border-b border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gold-400">
                Media Asset Full Preview
              </span>
              <button
                onClick={() => setActivePreviewUrl(null)}
                className="px-3 py-1 rounded-lg bg-zinc-800 text-zinc-300 hover:bg-gold-500 hover:text-black text-xs font-bold"
              >
                Close Preview
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={activePreviewUrl}
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
