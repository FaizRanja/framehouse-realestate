import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <section className="relative py-24 bg-gradient-to-br from-obsidian-900 via-obsidian-950 to-black text-white border-t border-gold-500/20 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest border border-gold-500/40 shadow-glow-gold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Your Property. Your Brand. Our Motion.</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-tight">
          Ready To Make Buyers Stop Scrolling?
        </h2>

        <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto font-sans leading-relaxed">
          Join top luxury agents and brokerages using FRAMEHOUSE property videos to showcase listings across Instagram, TikTok, YouTube, and real estate portals.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400 hover:brightness-110 shadow-glow-gold transition-all"
          >
            <span>Request Property Video Reel</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
