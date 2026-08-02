import React from 'react';
import { PricingPlan } from '../../types';
import { PricingCard } from './PricingCard';
import { FALLBACK_PRICING } from '../../lib/api';

export const PricingSection: React.FC<{ plans: PricingPlan[] }> = ({ plans }) => {
  const displayPlans = (plans && plans.length > 0 ? plans : FALLBACK_PRICING) as PricingPlan[];

  return (
    <section id="pricing" className="py-24 bg-pearl-50 dark:bg-obsidian-950 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            Tailored Video Investment Options
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Production Suites For Every Property & Platform.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Choose single property video packages or monthly brokerage retainers designed for Instagram Reels, TikTok, YouTube & MLS platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {displayPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-12 text-center text-xs text-zinc-500 dark:text-zinc-400">
          Need custom multi-listing volume or brokerage team rates?{' '}
          <a href="/contact" className="text-gold-500 font-semibold underline underline-offset-4">
            Contact our executive production team
          </a>
        </div>
      </div>
    </section>
  );
};
