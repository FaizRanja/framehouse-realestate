import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Film, Menu, X, ArrowRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'Packages', path: '/pricing' },
    { name: 'Process', path: '/#process' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory-50/95 dark:bg-obsidian-950/95 backdrop-blur-xl border-b border-zinc-200/80 dark:border-zinc-800/80 py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-600 via-gold-500 to-amber-300 flex items-center justify-center shadow-glow-gold group-hover:scale-105 transition-transform">
                <Film className="w-5 h-5 text-obsidian-950 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-widest text-xl font-bold text-zinc-900 dark:text-white uppercase leading-none">
                  FRAMEHOUSE
                </span>
                <span className="text-[9px] tracking-[0.25em] text-gold-600 dark:text-gold-400 uppercase font-semibold leading-tight mt-0.5">
                  Real Estate Visuals
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-gold-500 relative py-1 ${
                      isActive
                        ? 'text-gold-500 font-semibold'
                        : 'text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              <ThemeToggle />
              <Link
                to="/contact"
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-400 hover:brightness-110 shadow-glow-gold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Request Video
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center gap-3 md:hidden">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2.5 rounded-xl text-zinc-800 dark:text-zinc-100 bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 hover:bg-ivory-200 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Modal */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 240 }}
            className="md:hidden fixed inset-0 z-[999] bg-obsidian-950 flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
          >
            {/* Top Bar inside Overlay */}
            <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
              <Link to="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-gold-600 via-gold-500 to-amber-300 flex items-center justify-center shadow-glow-gold">
                  <Film className="w-5 h-5 text-obsidian-950 stroke-[2.5]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif tracking-widest text-lg font-bold text-white uppercase leading-none">
                    FRAMEHOUSE
                  </span>
                  <span className="text-[9px] tracking-[0.25em] text-gold-400 uppercase font-semibold leading-tight mt-0.5">
                    Real Estate Visuals
                  </span>
                </div>
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-gold-400" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-3 my-auto py-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-xl font-serif font-bold py-3.5 px-5 rounded-2xl flex items-center justify-between transition-all ${
                      isActive
                        ? 'bg-gold-500/20 text-gold-400 border border-gold-500/40 shadow-glow-gold'
                        : 'text-zinc-200 hover:text-gold-400 hover:bg-zinc-900/80'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <div className="w-2.5 h-2.5 rounded-full bg-gold-400 shadow-glow-gold" />}
                  </Link>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-zinc-800 space-y-4">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Appearance</span>
                <ThemeToggle />
              </div>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-400 shadow-glow-gold active:scale-[0.98] transition-all"
              >
                Request Video
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
