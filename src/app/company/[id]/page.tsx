import { prisma } from '@/lib/prisma';
import CompanyChart from '@/components/CompanyChart';
import Link from 'next/link';
import {
  ArrowLeft, Building2, TrendingUp, Landmark, Award,
  Sparkles, IndianRupee, Users, Layers
} from 'lucide-react';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

const inrFmt = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const inrShort = (val: number) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000)   return `₹${(val / 100000).toFixed(1)} L`;
  return inrFmt.format(val);
};

const TIER_COLORS: Record<string, string> = {
  'L2': 'bg-slate-500/10 text-slate-400 border-slate-500/25',
  'L3': 'bg-red-500/10 text-red-300 border-red-500/25',
  'L4': 'bg-white/10 text-white border-white/20',
  'L5': 'bg-zinc-500/10 text-zinc-200 border-zinc-500/25',
  'L6': 'bg-red-900/20 text-red-200 border-red-700/30',
};
const getTierColor = (tier: string) =>
  TIER_COLORS[tier] || 'bg-slate-500/10 text-slate-400 border-slate-500/25';

export default async function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const companyId = resolvedParams.id;

  const company = await prisma.company.findUnique({
    where: { id: companyId },
    include: {
      submissions: {
        include: { level: true },
      },
    },
  });

  if (!company) notFound();

  /* ── Aggregation ──────────────────────────────────────── */
  const tierAgg: Record<string, { base: number; stock: number; bonus: number; count: number }> = {};
  let totalCompSum = 0;
  let maxComp = 0;
  let baseSum = 0;
  let stockSum = 0;
  let bonusSum = 0;

  company.submissions.forEach((sub) => {
    const tier = sub.level.standardizedTier;
    if (!tierAgg[tier]) tierAgg[tier] = { base: 0, stock: 0, bonus: 0, count: 0 };
    tierAgg[tier].base  += sub.baseSalary;
    tierAgg[tier].stock += sub.stockSalary;
    tierAgg[tier].bonus += sub.bonusSalary;
    tierAgg[tier].count += 1;
    totalCompSum += sub.totalComp;
    baseSum      += sub.baseSalary;
    stockSum     += sub.stockSalary;
    bonusSum     += sub.bonusSalary;
    if (sub.totalComp > maxComp) maxComp = sub.totalComp;
  });

  const n = company.submissions.length || 1;
  const avgTotal = Math.round(totalCompSum / n);
  const avgBase  = Math.round(baseSum  / n);
  const avgStock = Math.round(stockSum / n);
  const avgBonus = Math.round(bonusSum / n);

  const chartData = Object.entries(tierAgg)
    .map(([tier, agg]) => ({
      tier,
      Base:  Math.round(agg.base  / agg.count),
      Stock: Math.round(agg.stock / agg.count),
      Bonus: Math.round(agg.bonus / agg.count),
      Total: Math.round((agg.base + agg.stock + agg.bonus) / agg.count),
      Count: agg.count,
    }))
    .sort((a, b) => a.Total - b.Total);

  const basePct  = totalCompSum ? Math.round((baseSum  / totalCompSum) * 100) : 0;
  const stockPct = totalCompSum ? Math.round((stockSum / totalCompSum) * 100) : 0;
  const bonusPct = totalCompSum ? Math.round((bonusSum / totalCompSum) * 100) : 0;

  return (
    <main
      className="min-h-screen bg-[#050505] text-slate-100 relative overflow-hidden"
      style={{ fontFamily: 'var(--font-sans)' }}
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-150 h-150 bg-red-500/12 rounded-full blur-[130px] glowing-bg" />
        <div className="absolute bottom-10 -left-20 w-100 h-100 bg-white/6 rounded-full blur-[100px] glowing-bg" style={{ animationDelay: '4s' }} />
        <div className="absolute top-1/2 right-1/4 w-75 h-75 bg-red-900/12 rounded-full blur-[80px] glowing-bg" style={{ animationDelay: '8s' }} />
      </div>

      {/* Dot overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ─── Back Link ──────────────────────────────── */}
        <Link
          href="/salaries"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-white transition-colors mb-10 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Compensation Explorer
        </Link>

        {/* ─── Company Header ─────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12 pb-10 border-b border-white/5">
          <div className="flex items-center gap-6">
            {/* Logo block */}
            <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-red-700/20 to-black border border-red-500/20 flex items-center justify-center shadow-xl shadow-red-500/10 shrink-0">
              <Building2 className="w-10 h-10 text-red-300" />
            </div>
            <div>
              <span className="text-xs font-bold text-red-300 uppercase tracking-[0.18em]">
                Company Profile
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mt-1 leading-tight">
                {company.displayName}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 border border-red-500/20 text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  Active Dataset
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-500/10 border border-slate-500/20 text-slate-400">
                  <Users className="w-3 h-3" />
                  {company.submissions.length} Submission{company.submissions.length !== 1 ? 's' : ''}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-white">
                  <Layers className="w-3 h-3" />
                  {chartData.length} Band{chartData.length !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── KPI Cards ──────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {[
            {
              label: 'Avg Total Compensation',
              value: inrShort(avgTotal),
              sub: `${basePct}% Base · ${stockPct}% Stock · ${bonusPct}% Bonus`,
              icon: TrendingUp,
              color: 'text-red-200',
              iconClass: 'bg-red-500/10 border-red-500/20 text-red-300',
              glow: 'card-glow-cyan',
            },
            {
              label: 'Highest Submission',
              value: inrShort(maxComp),
              sub: 'Peak total comp on record',
              icon: Landmark,
              color: 'text-white',
              iconClass: 'bg-white/10 border-white/20 text-white',
              glow: 'card-glow-emerald',
            },
            {
              label: 'Avg Annual Base',
              value: inrShort(avgBase),
              sub: 'Fixed, excluding equity & bonus',
              icon: IndianRupee,
              color: 'text-zinc-200',
              iconClass: 'bg-zinc-500/10 border-zinc-500/20 text-zinc-200',
              glow: 'card-glow-sky',
            },
            {
              label: 'Avg Stock / ESOP',
              value: inrShort(avgStock),
              sub: `Avg bonus: ${inrShort(avgBonus)}`,
              icon: Award,
              color: 'text-red-300',
              iconClass: 'bg-red-900/20 border-red-700/30 text-red-200',
              glow: 'card-glow-amber',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className={`glass-panel ${card.glow} p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300 cursor-default`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 leading-snug max-w-30">
                    {card.label}
                  </span>
                  <div className={`w-9 h-9 rounded-xl ${card.iconClass} border flex items-center justify-center shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <div className={`text-2xl font-black ${card.color} mb-1`}>{card.value}</div>
                <div className="text-[11px] text-slate-600 leading-relaxed">{card.sub}</div>
              </div>
            );
          })}
        </div>

        {/* ─── Charts + Sidebar Grid ──────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Chart — 2/3 width */}
          <div className="lg:col-span-2">
            <CompanyChart data={chartData} />
          </div>

          {/* Tier Breakdown Sidebar — 1/3 */}
          <div>
            <div className="glass-panel border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/6 rounded-full blur-2xl pointer-events-none" />

              <div className="mb-5 pb-4 border-b border-white/10 relative z-10">
                <p className="text-[10px] font-bold text-red-300 uppercase tracking-[0.18em] mb-0.5">
                  Band Analysis
                </p>
                <h3 className="text-base font-extrabold text-slate-200">
                  Tier Breakdown
                </h3>
              </div>

              <ul className="space-y-4 relative z-10">
                {chartData.length === 0 && (
                  <p className="text-slate-600 text-sm">No tier data yet.</p>
                )}
                {chartData.map((item) => (
                  <li key={item.tier}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getTierColor(item.tier)}`}
                        >
                          {item.tier}
                        </span>
                        <span className="text-slate-600 text-xs">
                          {item.Count} pt{item.Count !== 1 ? 's' : ''}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-black text-white">
                          {inrShort(item.Total)}
                        </div>
                      </div>
                    </div>

                    {/* Stacked progress bar */}
                    <div className="h-1.5 bg-white/4 rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-linear-to-r from-red-600 to-black transition-all duration-700"
                        style={{ width: `${(item.Base / item.Total) * 100}%` }}
                      />
                      <div
                        className="h-full bg-linear-to-r from-zinc-200 to-white transition-all duration-700"
                        style={{ width: `${(item.Stock / item.Total) * 100}%` }}
                      />
                      <div
                        className="h-full bg-linear-to-r from-red-800 to-red-500 transition-all duration-700"
                        style={{ width: `${(item.Bonus / item.Total) * 100}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                      <span>{inrShort(item.Base)} base</span>
                      <span>{inrShort(item.Stock)} stock</span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Legend */}
              {chartData.length > 0 && (
                <div className="mt-6 pt-5 border-t border-white/5 flex gap-4 text-[10px] text-slate-600 font-semibold relative z-10">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-red-500 opacity-80" /> Base
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-white opacity-80" /> Stock
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded bg-zinc-300 opacity-80" /> Bonus
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
