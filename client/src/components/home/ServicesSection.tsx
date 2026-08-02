import React, { useState } from 'react';
import { Service } from '../../types';
import { ServiceCard } from './ServiceCard';
import { Instagram, Video, Youtube, ShieldCheck } from 'lucide-react';
import { FALLBACK_SERVICES } from '../../lib/api';

export const ServicesSection: React.FC<{ services: Service[] }> = ({ services }) => {
  const displayServices = (services && services.length > 0 ? services : FALLBACK_SERVICES) as Service[];
  const [activePlatform, setActivePlatform] = useState<string>('All');

  const platforms = [
    { name: 'All', icon: null },
    { name: 'Instagram Reels', icon: Instagram },
    { name: 'TikTok Content', icon: Video },
    { name: 'YouTube Tours', icon: Youtube },
    { name: 'Zillow & MLS', icon: ShieldCheck },
  ];

  return (
    <section id="services" className="py-24 bg-pearl-50/50 dark:bg-obsidian-950/50 transition-colors border-t border-zinc-200/60 dark:border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            Multi-Platform Video Production
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Video Production For Where Property Buyers Watch.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            We turn authorized property photography into platform-specific cinematic videos engineered for Instagram, TikTok, YouTube, Zillow, and MLS portals.
          </p>
        </div>

        {/* Platform Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {platforms.map((p) => {
            const IconComp = p.icon;
            const isActive = activePlatform === p.name;
            return (
              <button
                key={p.name}
                onClick={() => setActivePlatform(p.name)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-gold-400 via-gold-500 to-amber-400 text-obsidian-950 shadow-glow-gold'
                    : 'bg-pearl-100 dark:bg-obsidian-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-gold-500/20 hover:border-gold-500/50'
                }`}
              >
                {IconComp && <IconComp className="w-3.5 h-3.5" />}
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};
