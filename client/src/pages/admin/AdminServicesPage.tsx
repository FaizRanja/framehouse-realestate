import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Service } from '../../types';
import { Film, Check } from 'lucide-react';
import { parseJsonArray } from '../../lib/utils';

export const AdminServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetchApi('/services').then((res) => {
      if (res.success && res.services) setServices(res.services);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="font-serif text-3xl font-bold">Services Manager</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Dynamic video offerings and service feature lists stored in MySQL.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gold-500/10 text-gold-500 flex items-center justify-center">
                <Film className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">
                {service.title}
              </h3>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">{service.shortDesc}</p>
            <ul className="space-y-1 text-xs text-zinc-500 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              {parseJsonArray(service.features).map((f, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-gold-500" />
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
