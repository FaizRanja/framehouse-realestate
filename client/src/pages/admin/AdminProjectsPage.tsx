import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Project } from '../../types';
import { Plus, Edit2, Trash2, Eye, Star } from 'lucide-react';
import { ProjectModal } from '../../components/admin/ProjectModal';
import { useToast } from '../../context/ToastContext';
import { getMediaUrl } from '../../lib/utils';

export const AdminProjectsPage: React.FC = () => {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadProjects = async () => {
    const res = await fetchApi('/projects?admin=true');
    if (res.success && res.projects) {
      setProjects(res.projects);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project permanently?')) return;
    const res = await fetchApi(`/projects/${id}`, { method: 'DELETE' });
    if (res.success) {
      showToast('Project Deleted', 'info');
      loadProjects();
    } else {
      showToast('Delete Failed', 'error', res.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold">Portfolio Project Manager</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Add, edit, or publish listing videos showcased on the main website portfolio.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProject(null);
            setIsModalOpen(true);
          }}
          className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gold-500 hover:bg-gold-400 shadow-glow-gold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div className="relative aspect-video bg-black">
              <img
                src={getMediaUrl(project.thumbnailUrl)}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/70 text-gold-400 border border-gold-500/30">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gold-500 text-black flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    Featured
                  </span>
                )}
              </div>
            </div>

            <div className="p-5 space-y-2">
              <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {project.location} • {project.duration}
              </p>
            </div>

            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
              <span
                className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                  project.published
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-zinc-800 text-zinc-400'
                }`}
              >
                {project.published ? 'Published' : 'Draft'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditingProject(project);
                    setIsModalOpen(true);
                  }}
                  className="p-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-gold-400"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  className="p-1.5 rounded-lg bg-zinc-800 text-red-400 hover:bg-red-950/40"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <ProjectModal
          project={editingProject}
          onClose={() => setIsModalOpen(false)}
          onSave={loadProjects}
        />
      )}
    </div>
  );
};
