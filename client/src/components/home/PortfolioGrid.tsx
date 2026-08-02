import React, { useState } from 'react';
import { Project } from '../../types';
import { PortfolioCard } from './PortfolioCard';
import { motion, AnimatePresence } from 'framer-motion';
import { FALLBACK_PROJECTS } from '../../lib/api';

interface PortfolioGridProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({ projects, onSelectProject }) => {
  const displayProjects = (projects && projects.length > 0 ? projects : FALLBACK_PROJECTS) as Project[];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Luxury', 'Modern', 'Residential', 'Commercial', 'Social Reels'];

  const filteredProjects = displayProjects.filter((p) => {
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="work" className="py-24 bg-ivory-50 dark:bg-obsidian-950 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400">
            Selected Video Works
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Properties Deserve More Than a Photo Gallery.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-sans">
            We turn existing property photography into cinematic marketing content designed to capture attention and win listings.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gold-500 text-obsidian-950 shadow-glow-gold'
                    : 'bg-ivory-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-ivory-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Portfolio Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-zinc-500">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
};
