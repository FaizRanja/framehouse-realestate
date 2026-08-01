import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon: IconComp,
}) => {
  return (
    <div className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 shadow-sm flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {title}
        </span>
        <div className="font-serif text-3xl font-bold text-zinc-900 dark:text-white">
          {value}
        </div>
        {change && (
          <p className="text-[11px] font-medium text-emerald-500 flex items-center gap-1">
            <span>↑ {change}</span>
            <span className="text-zinc-400 font-normal">vs last month</span>
          </p>
        )}
      </div>

      <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/20 text-gold-500 flex items-center justify-center shrink-0">
        <IconComp className="w-6 h-6 stroke-[1.75]" />
      </div>
    </div>
  );
};
