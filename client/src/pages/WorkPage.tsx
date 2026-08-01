import React, { useState, useEffect } from 'react';
import { PortfolioGrid } from '../components/home/PortfolioGrid';
import { VideoModal } from '../components/common/VideoModal';
import { fetchApi } from '../lib/api';
import { Project } from '../types';
import { Search } from 'lucide-react';

export const WorkPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const loadProjects = async () => {
      const res = await fetchApi('/projects?publishedOnly=true');
      if (res.success && res.projects) {
        setProjects(res.projects);
      }
    };
    loadProjects();
  }, []);

  const filteredProjects = projects.filter((p) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.propertyType.toLowerCase().includes(q)
    );
  });

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            Portfolio Archive
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-zinc-900 dark:text-white">
            Cinematic Real Estate Portfolio
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400">
            Explore listing video reels produced for luxury agents, brokers, and premier properties across the country.
          </p>

          {/* Search bar */}
          <div className="max-w-md mx-auto relative pt-4">
            <Search className="w-4 h-4 absolute left-4 top-7 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by address, city, or property style..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-ivory-100 dark:bg-obsidian-900 border border-zinc-300 dark:border-zinc-800 text-sm focus:outline-none focus:border-gold-500"
            />
          </div>
        </div>

        <PortfolioGrid
          projects={filteredProjects}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        <VideoModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </div>
  );
};
