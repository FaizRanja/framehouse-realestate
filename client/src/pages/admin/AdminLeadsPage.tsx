import React, { useState, useEffect } from 'react';
import { fetchApi } from '../../lib/api';
import { Lead, LeadStatus } from '../../types';
import { LeadDrawer } from '../../components/admin/LeadDrawer';
import { Search, Filter, Trash2, Eye } from 'lucide-react';
import { formatDate } from '../../lib/utils';
import { useToast } from '../../context/ToastContext';

export const AdminLeadsPage: React.FC = () => {
  const { showToast } = useToast();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const loadLeads = async () => {
    let url = `/leads?status=${statusFilter}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    const res = await fetchApi(url);
    if (res.success && res.leads) {
      setLeads(res.leads);
    }
  };

  useEffect(() => {
    loadLeads();
  }, [statusFilter, search]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    const res = await fetchApi(`/leads/${id}`, { method: 'DELETE' });
    if (res.success) {
      showToast('Lead Deleted', 'info');
      loadLeads();
    } else {
      showToast('Delete Failed', 'error', res.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold">Inbound Lead Pipeline</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Manage property video requests, agent contact details, and production pipeline status.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-ivory-100 dark:bg-obsidian-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, address..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-zinc-800 text-xs focus:outline-none focus:border-gold-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-zinc-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-ivory-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold"
          >
            <option value="ALL">All Lead Statuses</option>
            <option value="NEW">New</option>
            <option value="CONTACTED">Contacted</option>
            <option value="QUALIFIED">Qualified</option>
            <option value="PROPOSAL_SENT">Proposal Sent</option>
            <option value="WON">Won</option>
            <option value="LOST">Lost</option>
          </select>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase font-semibold bg-ivory-50/50 dark:bg-obsidian-950/50">
              <tr>
                <th className="py-3.5 px-4">Client Name</th>
                <th className="py-3.5 px-4">Property Address</th>
                <th className="py-3.5 px-4">Desired Video Package</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Submitted</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-ivory-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-zinc-900 dark:text-white">{lead.fullName}</p>
                    <p className="text-[10px] text-zinc-500">{lead.email} • {lead.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-700 dark:text-zinc-300">
                    <p className="font-medium">{lead.propertyAddress}</p>
                    <p className="text-[10px] text-zinc-500">{lead.propertyType} • {lead.listingPrice || 'N/A'}</p>
                  </td>
                  <td className="py-3.5 px-4 text-gold-600 dark:text-gold-400 font-semibold">
                    {lead.desiredVideoType}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gold-500/10 text-gold-400 border border-gold-500/20">
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-zinc-500">{formatDate(lead.createdAt)}</td>
                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 text-white hover:bg-gold-500 hover:text-black font-semibold text-[11px]"
                    >
                      Inspect
                    </button>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {leads.length === 0 && (
          <div className="text-center py-12 text-zinc-500">
            No leads match current filter criteria.
          </div>
        )}
      </div>

      <LeadDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onRefresh={loadLeads}
      />
    </div>
  );
};
