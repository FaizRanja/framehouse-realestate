import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { PricingPlan } from '../../types';
import { DollarSign, Check } from 'lucide-react';
import { parseJsonArray } from '../../lib/utils';

export const AdminPricingPage: React.FC = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);

  useEffect(() => {
    fetchApi('/pricing').then((res) => {
      if (res.success && res.plans) setPlans(res.plans);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="font-serif text-3xl font-bold">Pricing Plans Manager</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Manage flagship $500 package and monthly retainer tier structures.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4"
          >
            <div>
              <span className="text-xs font-bold text-gold-500">{plan.name}</span>
              <div className="font-serif text-3xl font-bold text-zinc-900 dark:text-white mt-1">
                {plan.price}
              </div>
              <p className="text-[11px] text-zinc-500">{plan.subtitle}</p>
            </div>
            <ul className="space-y-2 text-xs text-zinc-400 border-t border-zinc-200 dark:border-zinc-800 pt-4">
              {parseJsonArray(plan.features).map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
