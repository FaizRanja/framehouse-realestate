import React, { useEffect, useState } from 'react';
import { StatCard } from '../../components/admin/StatCard';
import { Users, Film, DollarSign, TrendingUp, Sparkles, Eye, Clock } from 'lucide-react';
import { fetchApi } from '../../lib/api';
import { DashboardStats, DashboardCharts, Lead } from '../../types';
import { LeadDrawer } from '../../components/admin/LeadDrawer';
import { formatDate } from '../../lib/utils';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [charts, setCharts] = useState<DashboardCharts | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const loadData = async () => {
    const [statsRes, leadsRes] = await Promise.all([
      fetchApi('/stats'),
      fetchApi('/leads'),
    ]);

    if (statsRes.success) {
      setStats(statsRes.stats);
      setCharts(statsRes.charts);
    }
    if (leadsRes.success && leadsRes.leads) {
      setLeads(leadsRes.leads);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="font-serif text-3xl font-bold">Executive Dashboard</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Real-time analytics for FRAMEHOUSE real estate video production pipeline.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 text-gold-500 text-xs font-semibold border border-gold-500/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Live Agency Database</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads"
          value={stats?.totalLeads ?? 5}
          change="18.5%"
          icon={Users}
        />
        <StatCard
          title="New Unprocessed"
          value={stats?.newLeads ?? 1}
          icon={Clock}
        />
        <StatCard
          title="Portfolio Projects"
          value={stats?.publishedProjects ?? 6}
          icon={Film}
        />
        <StatCard
          title="Est. Revenue Won"
          value={stats?.estimatedRevenue ?? '$2,500'}
          change="24.0%"
          icon={DollarSign}
        />
      </div>

      {/* Analytics Charts Row */}
      {charts && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Chart 1: Leads Growth Over Time */}
          <div className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-white">
                Lead Acquisition Volume
              </h3>
              <span className="text-xs text-zinc-500">2026 YTD</span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={charts.leadsOverTime}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d4af37" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#d4af37" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="month" stroke="#888" fontSize={11} />
                  <YAxis stroke="#888" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181f',
                      borderColor: '#333',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="leads"
                    stroke="#d4af37"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorLeads)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Project Categories Distribution */}
          <div className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-base text-zinc-900 dark:text-white">
                Portfolio Category Distribution
              </h3>
              <span className="text-xs text-zinc-500">Active Works</span>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts.categoryDistribution}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="category" stroke="#888" fontSize={11} />
                  <YAxis stroke="#888" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181f',
                      borderColor: '#333',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" fill="#d4af37" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Recent Leads Table */}
      <div className="bg-ivory-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">
            Recent Video Requests & Leads
          </h3>
          <span className="text-xs text-gold-500 font-semibold">{leads.length} Total Intake Leads</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-400 uppercase font-semibold">
              <tr>
                <th className="py-3 px-4">Agent / Client</th>
                <th className="py-3 px-4">Property Address</th>
                <th className="py-3 px-4">Desired Package</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Submitted</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/60">
              {leads.slice(0, 5).map((lead) => (
                <tr key={lead.id} className="hover:bg-ivory-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3 px-4">
                    <p className="font-bold text-zinc-900 dark:text-white">{lead.fullName}</p>
                    <p className="text-[10px] text-zinc-500">{lead.company || lead.email}</p>
                  </td>
                  <td className="py-3 px-4 max-w-xs truncate text-zinc-700 dark:text-zinc-300">
                    {lead.propertyAddress}
                  </td>
                  <td className="py-3 px-4 text-gold-600 dark:text-gold-400 font-semibold">
                    {lead.desiredVideoType}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-gold-500/10 text-gold-400 border border-gold-500/20">
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-zinc-500">{formatDate(lead.createdAt)}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 text-white hover:bg-gold-500 hover:text-black font-semibold text-[11px] transition-colors"
                    >
                      View Lead
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <LeadDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onRefresh={loadData}
      />
    </div>
  );
};
