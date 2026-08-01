import React, { useState } from 'react';
import { Play, Clock, MapPin, Sparkles } from 'lucide-react';
import { Project } from '../../types';
import { motion } from 'framer-motion';
import { getMediaUrl } from '../../lib/utils';

interface PortfolioCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  const videoSrc = getMediaUrl(project.videoUrl);
  const imageSrc = getMediaUrl(project.thumbnailUrl);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect(project)}
      data-cursor="VIEW"
      className="group relative bg-pearl-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-gold-500/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-glow-gold hover:border-gold-500/60 transition-all duration-500 cursor-pointer flex flex-col justify-between"
    >
      {/* Thumbnail & Video Sample Player */}
      <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-950">
        <img
          src={imageSrc}
          alt={project.title}
          className="w-full h-full object-contain bg-black transition-transform duration-700 group-hover:scale-108"
        />

        {/* Video Preview on Hover */}
        {isHovered && videoSrc && (
          <video
            src={videoSrc}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            crossOrigin="anonymous"
            className="absolute inset-0 w-full h-full object-contain bg-black z-10 transition-opacity duration-500"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity z-10" />

        {/* Badges */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-black/80 text-gold-400 border border-gold-500/30 backdrop-blur-md">
            {project.category}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold text-white bg-black/80 border border-white/20 backdrop-blur-md flex items-center gap-1">
            <Clock className="w-3 h-3 text-gold-400" />
            {project.duration}
          </span>
        </div>

        {/* Hover Play Button */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-gold-600 to-amber-300 text-obsidian-950 flex items-center justify-center shadow-glow-gold transform scale-90 group-hover:scale-110 transition-all duration-300 backdrop-blur-md">
            <Play className="w-6 h-6 fill-current translate-x-0.5" />
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 font-sans">
            <MapPin className="w-3.5 h-3.5 text-gold-500" />
            <span>{project.location}</span>
            <span>•</span>
            <span>{project.propertyType}</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-zinc-900 dark:text-white group-hover:text-gold-500 transition-colors">
            {project.title}
          </h3>
        </div>

        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs font-bold text-gold-600 dark:text-gold-400 uppercase tracking-wider">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            Watch Full Sample Reel
          </span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </motion.div>
  );
};
