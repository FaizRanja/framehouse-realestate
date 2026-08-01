import React from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { PricingPlan } from '../../types';
import { parseJsonArray } from '../../lib/utils';
import { Link } from 'react-router-dom';

export const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => {
  const features = parseJsonArray(plan.features);

  return (
    <div
      className={`relative rounded-3xl p-8 transition-all duration-500 flex flex-col justify-between ${
        plan.isPopular
          ? 'bg-gradient-to-b from-obsidian-900 via-obsidian-950 to-black text-white border-2 border-gold-500 shadow-glow-gold scale-102 z-10'
          : 'bg-pearl-100 dark:bg-obsidian-900/90 text-zinc-900 dark:text-white border border-zinc-200 dark:border-gold-500/20 hover:border-gold-500/50'
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400 text-obsidian-950 shadow-glow-gold flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          {plan.badge}
        </div>
      )}

      <div>
        <div className="text-center pb-6 border-b border-zinc-200 dark:border-zinc-800/80">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-500">
            {plan.name}
          </span>
          <div className="mt-3 font-serif text-2xl font-bold tracking-tight text-white">
            Custom Package
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-sans">{plan.subtitle}</p>
        </div>

        <ul className="py-8 space-y-3.5 text-xs">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <div className="w-4 h-4 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3 stroke-[2.5]" />
              </div>
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        to={`/contact?package=${encodeURIComponent(plan.name)}`}
        className={`w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all ${
          plan.isPopular
            ? 'bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400 text-obsidian-950 hover:brightness-110 shadow-glow-gold'
            : 'bg-zinc-900 text-white dark:bg-zinc-800 hover:bg-gold-500 hover:text-black'
        }`}
      >
        <span>Request Production Suite</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};
