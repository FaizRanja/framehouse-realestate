import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { Project } from '../../types';
import { fetchApi } from '../../lib/api';
import { useToast } from '../../context/ToastContext';
import { parseJsonArray } from '../../lib/utils';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSave: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onSave }) => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    category: 'Luxury',
    propertyType: 'Modern Villa',
    description: '',
    thumbnailUrl: '',
    videoUrl: '',
    duration: '45 sec',
    location: 'Beverly Hills, CA',
    deliverables: '4K Listing Video, Instagram Reel',
    featured: true,
    published: true,
  });

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        category: project.category,
        propertyType: project.propertyType,
        description: project.description,
        thumbnailUrl: project.thumbnailUrl,
        videoUrl: project.videoUrl,
        duration: project.duration,
        location: project.location,
        deliverables: parseJsonArray(project.deliverables).join(', '),
        featured: project.featured,
        published: project.published,
      });
    }
  }, [project]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const deliverablesArray = formData.deliverables.split(',').map((s) => s.trim()).filter(Boolean);

    const payload = {
      ...formData,
      deliverables: deliverablesArray,
    };

    const endpoint = project ? `/projects/${project.id}` : '/projects';
    const method = project ? 'PUT' : 'POST';

    const res = await fetchApi(endpoint, {
      method,
      body: JSON.stringify(payload),
    });

    setIsSaving(false);

    if (res.success) {
      showToast(project ? 'Project Saved to DB' : 'Project Created in DB', 'success');
      onSave();
      onClose();
    } else {
      showToast('Error Saving Project', 'error', res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div onClick={onClose} className="fixed inset-0 bg-black/80 backdrop-blur-sm" />

      <div className="relative w-full max-w-2xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 text-zinc-900 dark:text-white my-8">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4 mb-6">
          <h2 className="font-serif text-2xl font-bold">
            {project ? 'Edit Portfolio Project' : 'New Portfolio Project'}
          </h2>
          <button onClick={onClose} className="p-2 text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold uppercase tracking-wider mb-1">Project Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 focus:outline-none focus:border-gold-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
              >
                <option value="Luxury">Luxury</option>
                <option value="Modern">Modern</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Social Reels">Social Reels</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Property Type</label>
              <input
                type="text"
                value={formData.propertyType}
                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Thumbnail Image URL / Path *</label>
              <input
                type="text"
                required
                value={formData.thumbnailUrl}
                onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                placeholder="http://localhost:5000/uploads/... or https://..."
                className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Video MP4 URL / Path *</label>
              <input
                type="text"
                required
                value={formData.videoUrl}
                onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                placeholder="http://localhost:5000/uploads/... or https://..."
                className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Duration</label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g. 45 sec"
                className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
            <div>
              <label className="block font-semibold uppercase tracking-wider mb-1">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Bel Air, CA"
                className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold uppercase tracking-wider mb-1">Deliverables (Comma separated)</label>
            <input
              type="text"
              value={formData.deliverables}
              onChange={(e) => setFormData({ ...formData, deliverables: e.target.value })}
              className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
            />
          </div>

          <div>
            <label className="block font-semibold uppercase tracking-wider mb-1">Description</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
            />
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="rounded text-gold-500"
              />
              <span>Featured on Homepage</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                className="rounded text-gold-500"
              />
              <span>Published Publicly</span>
            </label>
          </div>

          <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 rounded-xl bg-gold-500 text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-glow-gold hover:bg-gold-400"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving...' : 'Save Project to DB'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
