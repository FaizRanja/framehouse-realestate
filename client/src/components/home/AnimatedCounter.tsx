import React from 'react';
import { Film, Users, Clock, Star } from 'lucide-react';
import { SiteSettings } from '../../types';

export const AnimatedCounter: React.FC<{ settings?: SiteSettings }> = ({ settings }) => {
  const stats = [
    {
      label: 'Videos Created',
      value: settings?.statsVideos || '500+',
      icon: Film,
    },
    {
      label: 'Agents & Brokers Served',
      value: settings?.statsAgents || '150+',
      icon: Users,
    },
    {
      label: 'Typical Turnaround',
      value: settings?.statsTurnaround || '24–72h',
      icon: Clock,
    },
    {
      label: 'Client Satisfaction',
      value: settings?.statsRating || '4.9/5',
      icon: Star,
    },
  ];

  return (
    <section className="py-16 bg-zinc-900 text-white dark:bg-obsidian-900 border-y border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => {
            const IconComp = stat.icon;
            return (
              <div key={idx} className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 text-gold-400 flex items-center justify-center mx-auto mb-3">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="font-serif text-3xl sm:text-4xl font-bold text-gold-400">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
