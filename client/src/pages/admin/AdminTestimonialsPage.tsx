import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Testimonial } from '../../types';
import { Plus, Trash2, Edit2, Star } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const AdminTestimonialsPage: React.FC = () => {
  const { showToast } = useToast();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  const loadTestimonials = async () => {
    const res = await fetchApi('/testimonials');
    if (res.success && res.testimonials) {
      setTestimonials(res.testimonials);
    }
  };

  useEffect(() => {
    loadTestimonials();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this testimonial?')) return;
    const res = await fetchApi(`/testimonials/${id}`, { method: 'DELETE' });
    if (res.success) {
      showToast('Testimonial Deleted', 'info');
      loadTestimonials();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold">Client Testimonials Manager</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Manage agent and broker reviews displayed on the website.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-gold-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs italic text-zinc-700 dark:text-zinc-300">"{t.content}"</p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <p className="font-serif font-bold text-xs text-zinc-900 dark:text-white">{t.clientName}</p>
                <p className="text-[10px] text-gold-500">{t.brokerage}</p>
              </div>
              <button
                onClick={() => handleDelete(t.id)}
                className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
