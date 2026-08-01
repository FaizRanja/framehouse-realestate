import React, { useState } from 'react';
import { Search, Bell, ExternalLink } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { Link } from 'react-router-dom';

export const AdminTopbar: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 bg-ivory-50/90 dark:bg-obsidian-950/90 border-b border-zinc-200 dark:border-zinc-800 px-6 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md transition-colors">
      {/* Search Input */}
      <div className="relative w-64 sm:w-80">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          type="text"
          placeholder="Search leads, address, projects..."
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs focus:outline-none focus:border-gold-500 text-zinc-900 dark:text-white"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <Link
          to="/"
          target="_blank"
          className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-gold-500 flex items-center gap-1.5 transition-colors"
        >
          <span>Live Agency Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        <ThemeToggle />

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold-500 animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold-500" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-ivory-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-2xl p-4 z-50 space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                  System Notifications
                </h4>
                <span className="text-[10px] text-gold-500">Live API</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-zinc-800">
                  <p className="font-semibold text-zinc-900 dark:text-white">New Lead Intake</p>
                  <p className="text-[11px] text-zinc-500">Amanda Hayes submitted 1420 Laurel Way</p>
                  <span className="text-[9px] text-zinc-400">10 mins ago</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
