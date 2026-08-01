import React from 'react';
import { Film, Share2, Award, UserCheck, Target, Zap, ArrowRight, Check } from 'lucide-react';
import { Service } from '../../types';
import { parseJsonArray } from '../../lib/utils';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = {
  Film,
  Share2,
  Award,
  UserCheck,
  Target,
  Zap,
};

export const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const IconComponent = iconMap[service.icon] || Film;
  const features = parseJsonArray(service.features);

  return (
    <div className="group relative bg-pearl-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-gold-500/20 rounded-3xl p-8 shadow-md hover:shadow-glow-gold hover:border-gold-500/60 transition-all duration-500 flex flex-col justify-between">
      <div>
        <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-500/30 text-gold-500 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-obsidian-950 transition-all duration-300 shadow-glow-gold">
          <IconComponent className="w-7 h-7 stroke-[1.75]" />
        </div>

        <h3 className="font-serif text-2xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-gold-500 transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
          {service.shortDesc}
        </p>

        <ul className="space-y-2 mb-8 border-t border-zinc-200 dark:border-zinc-800/80 pt-6 text-xs text-zinc-700 dark:text-zinc-300">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-gold-500 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        to={`/contact?service=${encodeURIComponent(service.title)}`}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-600 dark:text-gold-400 group-hover:text-gold-500 transition-colors pt-2"
      >
        <span>Order Video Service</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};
