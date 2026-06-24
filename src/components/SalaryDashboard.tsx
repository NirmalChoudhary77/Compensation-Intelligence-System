"use client";

import React, { useState, useMemo } from 'react';
import {
  Search, ArrowUpDown, Building, MapPin, Briefcase,
  IndianRupee, TrendingUp, Users, Award, Filter, ChevronDown, X
} from 'lucide-react';
import Link from 'next/link';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrShort = (val: number) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)}Cr`;
  if (val >= 100000)   return `₹${(val / 100000).toFixed(1)}L`;
  return inrFormatter.format(val);
};

type SalaryEntry = {
  id: string;
  companyId: string;
  companyName: string;
  title: string;
  levelTier: string;
  location: string;
  yoeTotal: number;
  totalComp: number;
  baseSalary: number;
  stockSalary: number;
  bonusSalary: number;
};

const TIER_COLORS: Record<string, string> = {
  'L2': 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  'L3': 'bg-red-500/10 text-red-300 border-red-500/20',
  'L4': 'bg-white/10 text-white border-white/20',
  'L5': 'bg-zinc-500/10 text-zinc-200 border-zinc-500/20',
  'L6': 'bg-red-900/20 text-red-200 border-red-700/30',
};

const getTierColor = (tier: string) =>
  TIER_COLORS[tier] || 'bg-slate-500/10 text-slate-400 border-slate-500/20';

const getCompColor = (val: number, max: number) => {
  const pct = val / max;
  if (pct > 0.8) return 'text-red-300';
  if (pct > 0.5) return 'text-white';
  if (pct > 0.25) return 'text-zinc-300';
  return 'text-red-200';
};

export default function SalaryDashboard({ data }: { data: SalaryEntry[] }) {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  const tiers = ['All', ...Array.from(new Set(data.map((d) => d.levelTier))).sort()];

  const maxComp = useMemo(() => Math.max(...data.map((d) => d.totalComp)), [data]);
  const avgComp  = useMemo(() => Math.round(data.reduce((s, d) => s + d.totalComp, 0) / (data.length || 1)), [data]);
  const uniqueCompanies = useMemo(() => new Set(data.map((d) => d.companyId)).size, [data]);

  const filteredData = useMemo(() => {
    return data
      .filter((item) => {
        const q = search.toLowerCase();
        const matchesSearch =
          item.companyName.toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q);
        const matchesTier = tierFilter === 'All' || item.levelTier === tierFilter;
        return matchesSearch && matchesTier;
      })
      .sort((a, b) =>
        sortOrder === 'desc' ? b.totalComp - a.totalComp : a.totalComp - b.totalComp
      );
  }, [data, search, tierFilter, sortOrder]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" style={{ fontFamily: 'var(--font-sans)' }}>

      {/* ─── Page Header ───────────────────────────────────── */}
      <div className="mb-10">
          <p className="text-red-300 text-xs font-bold uppercase tracking-[0.18em] mb-2">
          Indian Tech Ecosystem
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
          Compensation Explorer
        </h1>
        <p className="text-slate-400 text-base max-w-2xl">
          Filter and compare real engineering compensation across India's top tech employers.
          All numbers in <span className="text-white font-semibold">Indian Rupees (₹)</span>.
        </p>
      </div>

      {/* ─── KPI Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          {
            label: 'Total Records',
            value: data.length.toString(),
            icon: Users,
            color: 'text-red-200',
            iconClass: 'bg-red-500/10 border-red-500/20 text-red-300',
            glow: 'card-glow-cyan',
          },
          {
            label: 'Companies Listed',
            value: uniqueCompanies.toString(),
            icon: Building,
            color: 'text-white',
            iconClass: 'bg-white/10 border-white/20 text-white',
            glow: 'card-glow-sky',
            sub: 'Indian tech giants',
          },
          {
            label: 'Average Total Comp',
            value: inrShort(avgComp),
            icon: TrendingUp,
            color: 'text-zinc-200',
            iconClass: 'bg-zinc-500/10 border-zinc-500/20 text-zinc-200',
            glow: 'card-glow-emerald',
            sub: 'Across all bands',
          },
          {
            label: 'Highest Comp',
            value: inrShort(maxComp),
            icon: Award,
            color: 'text-red-300',
            iconClass: 'bg-red-900/20 border-red-700/30 text-red-200',
            glow: 'card-glow-amber',
            sub: 'Top submission',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`glass-panel ${card.glow} p-5 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 cursor-default`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  {card.label}
                </span>
                <div className={`w-8 h-8 rounded-lg ${card.iconClass} border flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className={`text-2xl font-black ${card.color} mb-1`}>
                {card.value}
              </div>
              <div className="text-[11px] text-slate-600 font-medium">{card.sub ?? `${filteredData.length} shown`}</div>
            </div>
          );
        })}
      </div>

      {/* ─── Filter Bar ────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input
            id="salary-search"
            type="text"
            placeholder="Search by company, title, or city…"
            className="w-full pl-10 pr-4 py-3 bg-[#111111] border border-white/10 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-500/30 text-sm transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="relative">
          <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <select
            id="tier-filter"
            className="pl-10 pr-8 py-3 bg-[#111111] border border-white/10 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/40 focus:border-red-500/30 text-sm appearance-none cursor-pointer transition-all min-w-[140px]"
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
          >
            {tiers.map((t) => (
                <option key={t} value={t} className="bg-[#111111]">
                {t === 'All' ? 'All Tiers' : t}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 pointer-events-none" />
        </div>
      </div>

      {/* ─── Results Meta ──────────────────────────────────── */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">
          Showing <span className="text-slate-300 font-semibold">{filteredData.length}</span> of{' '}
          <span className="text-slate-300 font-semibold">{data.length}</span> results
        </p>
        <div className="flex gap-2">
          {tierFilter !== 'All' && (
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${getTierColor(tierFilter)}`}>
              {tierFilter}
              <button onClick={() => setTierFilter('All')} className="hover:opacity-70 ml-0.5">×</button>
            </span>
          )}
        </div>
      </div>

      {/* ─── Table ─────────────────────────────────────────── */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-white/[0.04] shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b border-white/[0.05] bg-white/[0.02]">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  <Building className="w-3.5 h-3.5 inline mr-1.5 opacity-60" />Company
                </th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  <Briefcase className="w-3.5 h-3.5 inline mr-1.5 opacity-60" />Role
                </th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 inline mr-1.5 opacity-60" />Location
                </th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">YOE</th>
                <th
                  className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 cursor-pointer hover:text-slate-300 transition-colors select-none"
                  onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                >
                  <IndianRupee className="w-3.5 h-3.5 inline mr-1" />
                  Total Comp
                  <ArrowUpDown className="w-3 h-3 inline ml-1 opacity-60" />
                </th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 text-right">
                  View
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredData.map((row, i) => (
                <tr key={row.id} className="table-row-hover group">
                  {/* Company */}
                  <td className="px-6 py-4">
                    <Link
                      href={`/company/${row.companyId}`}
                      className="font-bold text-red-300 hover:text-white transition-colors"
                    >
                      {row.companyName}
                    </Link>
                  </td>

                  {/* Role + Level */}
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-200 text-[13px]">{row.title}</div>
                    <span className={`inline-flex items-center mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border ${getTierColor(row.levelTier)}`}>
                      {row.levelTier}
                    </span>
                  </td>

                  {/* Location */}
                  <td className="px-6 py-4 text-slate-400 text-[13px]">{row.location}</td>

                  {/* YOE */}
                  <td className="px-6 py-4">
                    <span className="text-slate-300 font-medium text-[13px]">{row.yoeTotal}</span>
                    <span className="text-slate-600 text-xs ml-1">yrs</span>
                  </td>

                  {/* Total Comp */}
                  <td className="px-6 py-4">
                    <div className={`font-black text-[15px] ${getCompColor(row.totalComp, maxComp)}`}>
                      {inrShort(row.totalComp)}
                    </div>
                    <div className="flex gap-2 mt-1.5">
                      <div className="h-1 rounded-full bg-white/5 flex-1 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-linear-to-r from-red-700 to-black transition-all duration-700"
                          style={{ width: `${(row.baseSalary / row.totalComp) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-[10px] text-slate-600 mt-0.5">
                      {(row.baseSalary / 100000).toFixed(1)}L base · {(row.stockSalary / 100000).toFixed(1)}L stock
                    </div>
                  </td>

                  {/* View */}
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/company/${row.companyId}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 border border-red-500/20 text-red-300 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all opacity-0 group-hover:opacity-100"
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center">
                    <div className="text-slate-600 text-5xl mb-4">🔍</div>
                    <p className="text-slate-400 font-semibold">No results found</p>
                    <p className="text-slate-600 text-sm mt-1">Try adjusting your search or tier filter</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-center text-slate-700 text-xs mt-6">
        All data is community-sourced and anonymized · Displayed in Indian Rupees (INR ₹)
      </p>
    </div>
  );
}
