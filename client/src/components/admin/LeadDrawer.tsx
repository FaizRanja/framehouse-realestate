import React, { useState } from 'react';
import { X, Send, User, Mail, Phone, Building, MapPin, Tag, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { Lead, LeadStatus } from '../../types';
import { fetchApi } from '../../lib/api';
import { useToast } from '../../context/ToastContext';
import { formatDate } from '../../lib/utils';

interface LeadDrawerProps {
  lead: Lead | null;
  onClose: () => void;
  onRefresh: () => void;
}

export const LeadDrawer: React.FC<LeadDrawerProps> = ({ lead, onClose, onRefresh }) => {
  const { showToast } = useToast();
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [status, setStatus] = useState<LeadStatus | ''>(lead?.status || '');

  if (!lead) return null;

  const statuses: LeadStatus[] = ['NEW', 'CONTACTED', 'QUALIFIED', 'PROPOSAL_SENT', 'WON', 'LOST'];

  const handleStatusChange = async (newStatus: LeadStatus) => {
    setStatus(newStatus);
    const res = await fetchApi(`/leads/${lead.id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status: newStatus }),
    });

    if (res.success) {
      showToast('Lead Status Updated', 'success', `Status set to ${newStatus}`);
      onRefresh();
    } else {
      showToast('Update Failed', 'error', res.message);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    setIsAddingNote(true);
    const res = await fetchApi(`/leads/${lead.id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ content: newNote }),
    });

    setIsAddingNote(false);

    if (res.success) {
      showToast('Note Added', 'success');
      setNewNote('');
      onRefresh();
    } else {
      showToast('Note Error', 'error', res.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-xl bg-ivory-50 dark:bg-obsidian-950 border-l border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white shadow-2xl flex flex-col justify-between overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between sticky top-0 bg-ivory-50/90 dark:bg-obsidian-950/90 backdrop-blur-md z-10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold-500">
                Lead ID #{lead.id.slice(0, 8)}
              </span>
              <h2 className="font-serif text-2xl font-bold">{lead.fullName}</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-6 space-y-8 flex-1">
            {/* Status Change Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Manage Lead Status
              </label>
              <div className="flex flex-wrap gap-2">
                {statuses.map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      lead.status === st
                        ? 'bg-gold-500 text-black shadow-glow-gold'
                        : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-gold-500/20'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-ivory-100 dark:bg-obsidian-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3 text-xs">
              <h3 className="font-bold uppercase tracking-wider text-gold-500 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                Contact & Brokerage Info
              </h3>
              <div className="grid grid-cols-2 gap-4 text-zinc-700 dark:text-zinc-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gold-500" />
                  <a href={`mailto:${lead.email}`} className="hover:underline truncate">
                    {lead.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold-500" />
                  <a href={`tel:${lead.phone}`} className="hover:underline">
                    {lead.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <Building className="w-3.5 h-3.5 text-gold-500" />
                  <span>{lead.company || 'Independent Agent'}</span>
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="bg-ivory-100 dark:bg-obsidian-900 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-3 text-xs">
              <h3 className="font-bold uppercase tracking-wider text-gold-500 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                Property & Video Intake Specifications
              </h3>
              <div className="space-y-2 text-zinc-700 dark:text-zinc-300">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0 mt-0.5" />
                  <span className="font-semibold">{lead.propertyAddress}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div>
                    <span className="text-zinc-400">Type:</span> {lead.propertyType}
                  </div>
                  <div>
                    <span className="text-zinc-400">Listing Price:</span> {lead.listingPrice || 'N/A'}
                  </div>
                  <div>
                    <span className="text-zinc-400">Package:</span> {lead.desiredVideoType}
                  </div>
                  <div>
                    <span className="text-zinc-400">Turnaround:</span> {lead.desiredDeliveryDate || 'Standard'}
                  </div>
                </div>
              </div>
            </div>

            {/* Internal Notes Section */}
            <div className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gold-500 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Internal Team Notes
              </h3>

              <form onSubmit={handleAddNote} className="space-y-2">
                <textarea
                  rows={2}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Add private note (e.g. Sent proposal via email)..."
                  className="w-full p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs focus:outline-none focus:border-gold-500"
                />
                <button
                  type="submit"
                  disabled={isAddingNote || !newNote.trim()}
                  className="px-4 py-2 rounded-lg bg-gold-500 text-black text-xs font-bold uppercase tracking-wider hover:bg-gold-400 disabled:opacity-50"
                >
                  Save Note
                </button>
              </form>

              <div className="space-y-2">
                {lead.notes?.map((note) => (
                  <div
                    key={note.id}
                    className="p-3 rounded-xl bg-ivory-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 text-xs space-y-1"
                  >
                    <p className="text-zinc-800 dark:text-zinc-200">{note.content}</p>
                    <div className="flex items-center justify-between text-[10px] text-zinc-400">
                      <span>{note.author?.name || 'Admin'}</span>
                      <span>{formatDate(note.createdAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
