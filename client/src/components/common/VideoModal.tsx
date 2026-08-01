import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight, Sparkles, MapPin, Clock, Volume2, VolumeX, Film, Play, Pause } from 'lucide-react';
import { Project } from '../../types';
import { parseJsonArray, getMediaUrl } from '../../lib/utils';
import { useNavigate } from 'react-router-dom';

interface VideoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose }) => {
  const navigate = useNavigate();
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = project ? getMediaUrl(project.videoUrl) : '';
  const posterSrc = project ? getMediaUrl(project.thumbnailUrl) : '';

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      setIsPlaying(true);
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  useEffect(() => {
    if (videoRef.current && videoSrc) {
      videoRef.current.play().catch(() => {
        // Handle browser autoplay policy by muting initially if sound auto-play is blocked
        if (videoRef.current) {
          videoRef.current.muted = true;
          setIsMuted(true);
          videoRef.current.play().catch(() => setIsPlaying(false));
        }
      });
    }
  }, [videoSrc]);

  if (!project) return null;

  const deliverables = parseJsonArray(project.deliverables);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const handleCTA = () => {
    onClose();
    navigate(`/contact?videoType=${encodeURIComponent(project.title)}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-2xl"
        />

        {/* Centered Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-obsidian-950 border border-gold-500/40 rounded-3xl overflow-hidden shadow-glow-gold-lg z-10 text-white my-auto"
        >
          {/* Top Bar Header */}
          <div className="px-5 py-3.5 bg-obsidian-900 border-b border-zinc-800 flex items-center justify-between z-20 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-xs font-mono font-bold uppercase tracking-wider text-gold-400">
                FRAMEHOUSE Cinema Studio Player
              </span>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-300 hover:bg-gold-500 hover:text-black transition-colors flex items-center justify-center"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* HTML5 Video Player Container */}
          <div className="relative bg-black w-full overflow-hidden group shrink-0 flex items-center justify-center min-h-[260px] sm:min-h-[360px]">
            <video
              ref={videoRef}
              key={videoSrc}
              src={videoSrc}
              poster={posterSrc}
              controls
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full max-h-[55vh] object-contain cursor-pointer"
              onClick={togglePlay}
            />

            {/* Floating Play Overlay Button if paused */}
            {!isPlaying && (
              <button
                onClick={togglePlay}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-gold-500 text-black flex items-center justify-center shadow-glow-gold z-20 hover:scale-110 transition-transform"
              >
                <Play className="w-8 h-8 fill-current translate-x-0.5" />
              </button>
            )}

            {/* Sound Toggle Floating Button */}
            <button
              onClick={() => {
                const nextMuted = !isMuted;
                setIsMuted(nextMuted);
                if (videoRef.current) videoRef.current.muted = nextMuted;
              }}
              className="absolute top-3 left-3 z-30 px-3 py-1.5 rounded-full bg-black/80 text-gold-400 hover:bg-gold-500 hover:text-black font-semibold text-xs border border-gold-500/40 backdrop-blur-md flex items-center gap-1.5 transition-colors"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-red-400" />
                  <span>Unmute Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>Audio Playing</span>
                </>
              )}
            </button>
          </div>

          {/* Project Details Footer */}
          <div className="p-5 sm:p-6 space-y-5 bg-obsidian-900/80 overflow-y-auto max-h-[40vh] text-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-500/20 text-gold-400 border border-gold-500/30">
                    {project.category}
                  </span>
                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-gold-400" />
                    {project.duration}
                  </span>
                  <span className="text-xs text-zinc-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-gold-400" />
                    {project.location}
                  </span>
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {project.title}
                </h2>
              </div>

              <button
                onClick={handleCTA}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400 hover:brightness-110 shadow-glow-gold transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Order Video Like This
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gold-400 flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5" />
                  Agency Story & Concept
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {project.description}
                </p>
              </div>

              <div className="space-y-2 bg-obsidian-950 p-4 rounded-xl border border-zinc-800">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  Included Formats & Exports
                </h3>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
