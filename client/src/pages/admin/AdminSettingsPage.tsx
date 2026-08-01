import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Save, Settings } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const AdminSettingsPage: React.FC = () => {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<Record<string, string>>({
    companyName: 'FRAMEHOUSE',
    tagline: 'REAL ESTATE VISUALS',
    heroTitle: 'Turn Property Photos Into Cinematic Real Estate Stories.',
    heroSubtitle: 'We transform your authorized property photography into polished cinematic videos designed for social media, listings, ads, and modern real estate marketing.',
    contactEmail: 'hello@framehousevisuals.com',
    contactPhone: '+1 (800) 555-FRAME',
    statsVideos: '500+',
    statsAgents: '150+',
    statsTurnaround: '24–72h',
    statsRating: '4.9/5',
    assetDisclaimer: 'We work with photography and media that clients have the right to use. Demo materials are used only to demonstrate our production style and are not presented as ownership of third-party property photography.',
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchApi('/settings').then((res) => {
      if (res.success && res.settings) {
        setSettings((prev) => ({ ...prev, ...res.settings }));
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const res = await fetchApi('/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });

    setIsSaving(false);

    if (res.success) {
      showToast('Settings Updated', 'success', 'Site copy changes saved to database.');
    } else {
      showToast('Save Failed', 'error', res.message);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <h1 className="font-serif text-3xl font-bold">Global Site Settings</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Edit global website copy, hero headers, agency statistics, and contact information.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        <div className="bg-ivory-100 dark:bg-obsidian-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="font-serif font-bold text-sm text-gold-500 uppercase tracking-wider">
            Brand Identity & Headlines
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Company Name</label>
              <input
                type="text"
                value={settings.companyName || ''}
                onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Tagline</label>
              <input
                type="text"
                value={settings.tagline || ''}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold uppercase tracking-wider mb-1">Hero Headline</label>
            <input
              type="text"
              value={settings.heroTitle || ''}
              onChange={(e) => setSettings({ ...settings, heroTitle: e.target.value })}
              className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase tracking-wider mb-1">Hero Subheading</label>
            <textarea
              rows={2}
              value={settings.heroSubtitle || ''}
              onChange={(e) => setSettings({ ...settings, heroSubtitle: e.target.value })}
              className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
            />
          </div>
        </div>

        <div className="bg-ivory-100 dark:bg-obsidian-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="font-serif font-bold text-sm text-gold-500 uppercase tracking-wider">
            Statistics Counters (Editable)
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Videos Created</label>
              <input
                type="text"
                value={settings.statsVideos || ''}
                onChange={(e) => setSettings({ ...settings, statsVideos: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Agents Served</label>
              <input
                type="text"
                value={settings.statsAgents || ''}
                onChange={(e) => setSettings({ ...settings, statsAgents: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Turnaround</label>
              <input
                type="text"
                value={settings.statsTurnaround || ''}
                onChange={(e) => setSettings({ ...settings, statsTurnaround: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Rating</label>
              <input
                type="text"
                value={settings.statsRating || ''}
                onChange={(e) => setSettings({ ...settings, statsRating: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
          </div>
        </div>

        <div className="bg-ivory-100 dark:bg-obsidian-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
          <h3 className="font-serif font-bold text-sm text-gold-500 uppercase tracking-wider">
            Media Rights & Copyright Disclaimer Notice
          </h3>
          <textarea
            rows={3}
            value={settings.assetDisclaimer || ''}
            onChange={(e) => setSettings({ ...settings, assetDisclaimer: e.target.value })}
            className="w-full p-3 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800"
          />
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gold-500 hover:bg-gold-400 shadow-glow-gold flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Changes...' : 'Save All Settings'}</span>
        </button>
      </form>
    </div>
  );
};
