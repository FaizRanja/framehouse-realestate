import React from 'react';
import { Film, Award, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CTASection } from '../components/home/CTASection';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            About FRAMEHOUSE
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-zinc-900 dark:text-white">
            We Make Real Estate Photography Move.
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            FRAMEHOUSE was founded to bridge the gap between static property photography and high-budget video campaigns. We empower real estate agents to present every listing like a luxury production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          <div className="bg-ivory-100 dark:bg-obsidian-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center">
              <Film className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-white">Cinematic Motion</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We apply custom camera speed curves, depth layering, lighting accents, and sound design to authorized client photography.
            </p>
          </div>

          <div className="bg-ivory-100 dark:bg-obsidian-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-white">Agent Branding First</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Every video highlights your personal real estate brand, brokerage logo, headshot, and MLS-compliant contact slates.
            </p>
          </div>

          <div className="bg-ivory-100 dark:bg-obsidian-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-white">Rights & Security</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              We maintain strict compliance with photographer usage rights and process media exclusively for your property marketing.
            </p>
          </div>
        </div>
      </div>

      <CTASection />
    </div>
  );
};
