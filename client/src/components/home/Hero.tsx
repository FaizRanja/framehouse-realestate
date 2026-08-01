import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Sparkles, ArrowRight, Volume2, VolumeX, ShieldCheck, Instagram, Youtube, Video, CheckCircle2 } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../../lib/motion';
import { MagneticButton } from '../common/MagneticButton';

interface HeroProps {
  onPlayDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlayDemo }) => {
  const [isMuted, setIsMuted] = useState(true);

  // Mouse Parallax Motion Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const heroVideoUrl = 'http://localhost:5000/uploads/file-1785583111733-990686295.mp4';

  const platforms = [
    { name: 'Instagram Reels', icon: Instagram },
    { name: 'TikTok Property Content', icon: Video },
    { name: 'YouTube Shorts & 4K', icon: Youtube },
    { name: 'Zillow & MLS Portals', icon: ShieldCheck },
  ];

  useEffect(() => {
    // Desktop mouse parallax handler
    if (window.innerWidth < 1024) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
      mouseX.set(x * 12);
      mouseY.set(y * 12);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Transform values for parallax
  const parallaxX = useTransform(mouseX, (x) => x);
  const parallaxY = useTransform(mouseY, (y) => y);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-pearl-50 dark:bg-obsidian-950 text-zinc-900 dark:text-white transition-colors">
      {/* Background Ambient Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-500/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto space-y-6"
        >
          {/* Trust Pill Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-600 dark:text-gold-400 text-xs font-semibold uppercase tracking-widest shadow-glow-gold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Built for Realtors • Brokers • Luxury Listings • Real Estate Teams</span>
          </motion.div>

          {/* Line-by-Line Staggered Editorial Headline */}
          <motion.h1
            variants={fadeInUp}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08]"
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: 50, opacity: 0, filter: 'blur(8px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block"
              >
                Turn Property Photos Into
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: 50, opacity: 0, filter: 'blur(8px)' }}
                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block italic text-gold-gradient font-serif"
              >
                Cinematic Social & Listing Videos.
              </motion.span>
            </span>
          </motion.h1>

          {/* Supporting Subheading */}
          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto leading-relaxed font-sans"
          >
            We transform authorized property photography into high-converting videos tailored for Instagram Reels, TikTok, YouTube, Zillow, MLS, and modern real estate marketing.
          </motion.p>

          {/* Platform Tags Bar */}
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {platforms.map((plat) => {
              const IconComponent = plat.icon;
              return (
                <span
                  key={plat.name}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-ivory-100 dark:bg-obsidian-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-gold-500/20 flex items-center gap-2 shadow-sm"
                >
                  <IconComponent className="w-3.5 h-3.5 text-gold-500" />
                  <span>{plat.name}</span>
                </span>
              );
            })}
          </motion.div>

          {/* Magnetic CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <MagneticButton strength={18}>
              <Link
                to="/contact"
                data-cursor="ORDER"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400 hover:brightness-110 shadow-glow-gold transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Request Property Video
                <ArrowRight className="w-4 h-4" />
              </Link>
            </MagneticButton>

            <MagneticButton strength={12}>
              <Link
                to="/work"
                data-cursor="VIEW"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs font-bold tracking-wider text-zinc-800 dark:text-zinc-200 bg-ivory-100 dark:bg-obsidian-900 border border-zinc-300 dark:border-gold-500/30 hover:border-gold-500 transition-all duration-300"
              >
                Watch Video Samples
              </Link>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Hero Video Showcase Card with Parallax */}
        <motion.div
          style={{ x: parallaxX, y: parallaxY }}
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 max-w-5xl mx-auto relative group"
        >
          {/* Glowing Frame Background */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gold-500/40 via-amber-400/30 to-gold-600/40 blur-2xl opacity-75 group-hover:opacity-100 transition duration-1000" />

          <div
            data-cursor="PLAY"
            className="relative rounded-2xl overflow-hidden border border-gold-500/30 bg-obsidian-950 shadow-2xl group"
          >
            <video
              key={heroVideoUrl}
              src={heroVideoUrl}
              poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              crossOrigin="anonymous"
              className="w-full max-h-[70vh] object-contain bg-black transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40 pointer-events-none" />

            {/* Top Floating Badges */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
              <div className="flex items-center gap-2">
                <motion.span
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider bg-black/80 text-gold-400 border border-gold-500/40 backdrop-blur-md flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping" />
                  Live Property Reel
                </motion.span>

                <span className="px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-black/70 text-white border border-white/20 backdrop-blur-md">
                  45 sec
                </span>
              </div>

              {/* Mute/Unmute toggle */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-2.5 rounded-full bg-black/70 text-gold-400 hover:bg-gold-500 hover:text-black transition-colors border border-gold-500/30 backdrop-blur-md"
                aria-label="Toggle Audio"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />}
              </button>
            </div>

            {/* Center Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <button
                onClick={onPlayDemo}
                className="w-20 h-20 rounded-full bg-gradient-to-tr from-gold-600 via-gold-500 to-amber-300 text-obsidian-950 flex items-center justify-center shadow-glow-gold-lg hover:scale-110 active:scale-95 transition-all duration-300 backdrop-blur-md group-hover:brightness-110"
                aria-label="Play Full Reel Modal"
              >
                <Play className="w-8 h-8 fill-current translate-x-0.5" />
              </button>
            </div>

            {/* Bottom Info Bar */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-white z-20 pointer-events-none">
              <div>
                <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                  Featured Property Reel Sample
                </span>
                <h3 className="font-serif text-lg sm:text-xl font-bold">
                  The Summit Estate — Beverly Hills
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300 bg-black/60 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 text-gold-400" />
                <span>Formatted for Instagram Reels, TikTok & MLS</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Real Estate Portals & Platforms Ticker */}
        <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800/80 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Formatted & Optimized For All Major Real Estate Platforms
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-80 grayscale hover:grayscale-0 transition-all text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300">
            <span className="flex items-center gap-1.5"><Instagram className="w-4 h-4 text-pink-500" /> Instagram Reels</span>
            <span className="flex items-center gap-1.5"><Video className="w-4 h-4 text-cyan-400" /> TikTok Property</span>
            <span className="flex items-center gap-1.5"><Youtube className="w-4 h-4 text-red-500" /> YouTube Shorts & 4K</span>
            <span>Zillow Listing Portals</span>
            <span>Redfin & Realtor.com</span>
            <span>MLS Systems</span>
          </div>
        </div>
      </div>
    </section>
  );
};
