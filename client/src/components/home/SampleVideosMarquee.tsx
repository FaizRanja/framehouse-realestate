import React, { useState } from 'react';
import { Play, Instagram, Video, Youtube, Sparkles, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const SampleVideosMarquee: React.FC<{ onSelectVideo: (videoUrl: string, title: string) => void }> = ({
  onSelectVideo,
}) => {
  const [activeMuted, setActiveMuted] = useState<Record<string, boolean>>({});

  const sampleReels = [
    {
      id: 'reel-1',
      title: 'Beverly Hills Modern Mansion Reel',
      location: 'Beverly Hills, CA',
      platform: 'Instagram Reel (9:16)',
      duration: '45s',
      thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613589/framehouse_reals/file-1785583111733-990686295_yrwt6u.mp4',
      views: '142k views',
      badgeIcon: Instagram,
    },
    {
      id: 'reel-2',
      title: 'Bel Air Skyline Penthouse Short',
      location: 'Bel Air, CA',
      platform: 'TikTok Video (9:16)',
      duration: '35s',
      thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613593/framehouse_reals/file-1785583641780-966495584_x1ebvt.mp4',
      views: '98k views',
      badgeIcon: Video,
    },
    {
      id: 'reel-3',
      title: 'Montecito Oceanfront Estate Tour',
      location: 'Montecito, CA',
      platform: 'YouTube Short (9:16)',
      duration: '50s',
      thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613597/framehouse_reals/file-1785584146760-180259141_w74oig.mp4',
      views: '210k views',
      badgeIcon: Youtube,
    },
    {
      id: 'reel-4',
      title: 'Miami Glass Loft Twilight Reel',
      location: 'Miami, FL',
      platform: 'Instagram Reel (9:16)',
      duration: '40s',
      thumbnail: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80',
      videoUrl: 'https://res.cloudinary.com/ywzbyrxn/video/upload/v1785613589/framehouse_reals/file-1785583111733-990686295_yrwt6u.mp4',
      views: '85k views',
      badgeIcon: Instagram,
    },
  ];

  const toggleMute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveMuted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-24 bg-gradient-to-b from-obsidian-950 via-emerald-950/60 to-obsidian-950 text-white relative overflow-hidden border-y border-gold-500/20">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400" />
            Live Sample Video Reels Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            See How Our Real Estate Reels Look In Motion.
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-sans">
            Play real sample video reels produced for Instagram, TikTok, YouTube Shorts, and real estate portals.
          </p>
        </div>

        {/* 4-Card Vertical Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {sampleReels.map((reel) => {
            const BadgeIcon = reel.badgeIcon;
            const isMuted = activeMuted[reel.id] ?? true;

            return (
              <motion.div
                key={reel.id}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={() => onSelectVideo(reel.videoUrl, reel.title)}
                className="group relative bg-obsidian-900 border border-gold-500/30 rounded-3xl overflow-hidden shadow-2xl hover:shadow-glow-gold hover:border-gold-400 transition-all duration-500 cursor-pointer flex flex-col justify-between aspect-[9/16]"
              >
                {/* Video / Thumbnail Player */}
                <div className="absolute inset-0 bg-black">
                  <video
                    src={reel.videoUrl}
                    poster={reel.thumbnail}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="auto"
                    crossOrigin="anonymous"
                    className="w-full h-full object-contain bg-black transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 pointer-events-none" />
                </div>

                {/* Top Badge Overlay */}
                <div className="relative z-20 p-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-black/80 text-gold-400 border border-gold-500/40 backdrop-blur-md flex items-center gap-1.5">
                    <BadgeIcon className="w-3.5 h-3.5" />
                    {reel.platform}
                  </span>

                  <button
                    onClick={(e) => toggleMute(reel.id, e)}
                    className="p-2 rounded-full bg-black/70 text-gold-400 hover:bg-gold-500 hover:text-black transition-colors backdrop-blur-md"
                    aria-label="Toggle Sound"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />}
                  </button>
                </div>

                {/* Center Play Button Overlay */}
                <div className="relative z-20 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-gold-500 via-gold-400 to-amber-300 text-obsidian-950 flex items-center justify-center shadow-glow-gold transform group-hover:scale-110 transition-all duration-300">
                    <Play className="w-7 h-7 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Details Overlay */}
                <div className="relative z-20 p-5 space-y-2 text-white pointer-events-none">
                  <div className="flex items-center justify-between text-[11px] text-gold-400 font-semibold">
                    <span>{reel.location}</span>
                    <span>{reel.views}</span>
                  </div>
                  <h4 className="font-serif font-bold text-lg leading-snug group-hover:text-gold-400 transition-colors">
                    {reel.title}
                  </h4>
                  <div className="pt-2 flex items-center gap-1 text-[11px] font-bold text-gold-400 uppercase tracking-wider">
                    <span>Click To Play Full 4K Sample</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
