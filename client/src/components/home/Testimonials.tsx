import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../../types';
import { FALLBACK_TESTIMONIALS } from '../../lib/api';

export const Testimonials: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => {
  const displayTestimonials = (testimonials && testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS) as Testimonial[];

  return (
    <section className="py-24 bg-ivory-50 dark:bg-obsidian-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            Client Endorsements
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white">
            Trusted By Top Producing Agents & Brokers.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            See how FRAMEHOUSE listing videos help agents generate attention, engagement, and qualified buyer leads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayTestimonials.slice(0, 6).map((t) => (
            <div
              key={t.id}
              className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-8 flex flex-col justify-between hover:border-gold-500/50 transition-all duration-300 shadow-sm hover:shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-gold-500">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-gold-500/30" />
                <p className="text-sm text-zinc-700 dark:text-zinc-300 italic leading-relaxed">
                  "{t.content}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800/60 flex items-center gap-4">
                <img
                  src={t.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={t.clientName}
                  className="w-12 h-12 rounded-full object-cover border border-gold-500/30"
                />
                <div>
                  <h4 className="font-serif font-bold text-sm text-zinc-900 dark:text-white">
                    {t.clientName}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.clientRole} • <span className="text-gold-600 dark:text-gold-400">{t.brokerage}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
