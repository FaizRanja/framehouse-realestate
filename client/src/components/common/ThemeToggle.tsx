import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark/light theme"
      className={`p-2 rounded-full transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-zinc-800/80 text-gold-400 hover:bg-zinc-700 hover:text-gold-300 border border-zinc-700/50'
          : 'bg-ivory-200 text-zinc-800 hover:bg-ivory-300 border border-ivory-300'
      } ${className}`}
    >
      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
};
