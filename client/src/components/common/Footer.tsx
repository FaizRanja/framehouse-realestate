import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Instagram, Facebook, Youtube, Linkedin, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-300 dark:bg-obsidian-950 dark:text-zinc-400 border-t border-zinc-800 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-zinc-800/80">
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-gold-600 via-gold-500 to-amber-300 flex items-center justify-center">
                <Film className="w-4 h-4 text-obsidian-950 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif tracking-widest text-lg font-bold text-white uppercase">
                  FRAMEHOUSE
                </span>
                <span className="text-[8px] tracking-[0.2em] text-gold-400 uppercase font-semibold">
                  Real Estate Visuals
                </span>
              </div>
            </Link>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Cinematic real estate visuals for modern property marketing. Transforming authorized photography into scroll-stopping property videos.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-gold-500 hover:text-black transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/work" className="hover:text-gold-400 transition-colors">Our Work</Link></li>
              <li><Link to="/services" className="hover:text-gold-400 transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="hover:text-gold-400 transition-colors">Pricing & Packages</Link></li>
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Request a Video</Link></li>
            </ul>
          </div>

          {/* Supported Target Clients */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Target Clients</h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li>Luxury Realtors & Agents</li>
              <li>Real Estate Brokerages</li>
              <li>Property Marketing Teams</li>
              <li>Commercial Estate Agents</li>
              <li>Residential Listings</li>
            </ul>
          </div>

          {/* Disclaimer Box */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              Rights & Media Disclosure
            </h4>
            <p className="text-[11px] text-zinc-400 leading-relaxed bg-zinc-800/40 p-3 rounded-lg border border-zinc-800">
              We work with photography and media that clients have the right to use. Demo materials are used only to demonstrate our production style and are not presented as ownership of third-party property photography.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 FRAMEHOUSE Visuals Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-zinc-300">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-zinc-300">Terms of Service</Link>
            <Link to="/admin/login" className="hover:text-gold-400 text-zinc-400">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
