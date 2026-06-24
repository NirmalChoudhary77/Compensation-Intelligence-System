"use client";

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type TierData = {
  tier: string;
  Base: number;
  Stock: number;
  Bonus: number;
  Total: number;
  Count: number;
};

const inrShort = (val: number) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)}Cr`;
  if (val >= 100000)   return `₹${(val / 100000).toFixed(1)}L`;
  return `₹${val.toLocaleString('en-IN')}`;
};

/* ── Custom Tooltip ──────────────────────────────────────── */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;

  const total = payload.reduce((s: number, p: any) => s + (Number(p.value) || 0), 0);
  const colorMap: Record<string, string> = {
    Base:  '#ef4444', // red-500
    Stock: '#f5f5f5', // neutral-100
    Bonus: '#a1a1aa', // zinc-400
  };

  return (
    <div
      style={{
        background: 'rgba(8, 8, 8, 0.97)',
        border: '1px solid rgba(239, 68, 68, 0.16)',
        borderRadius: '14px',
        padding: '14px 16px',
        boxShadow: '0 20px 40px -12px rgba(0,0,0,0.8), 0 0 20px -5px rgba(239,68,68,0.18)',
        minWidth: '210px',
      }}
    >
      <p
        style={{
          fontSize: '11px',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          color: '#f5f5f5',
          marginBottom: '10px',
        }}
      >
        {label}
      </p>
      {payload.map((p: any) => (
        <div
          key={p.dataKey}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '6px',
            gap: '20px',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#9ca3af' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '2px',
                background: colorMap[p.dataKey] || p.color,
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            {p.dataKey}
          </span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#f1f5f9' }}>
            {inrShort(Number(p.value))}
          </span>
        </div>
      ))}
      <div
        style={{
          marginTop: '10px',
          paddingTop: '10px',
          borderTop: '1px solid rgba(239,68,68,0.12)',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#6b7280' }}>
          Total CTC
        </span>
        <span style={{ fontSize: '14px', fontWeight: 900, color: '#10b981' }}>
          {inrShort(total)}
        </span>
      </div>
    </div>
  );
};

/* ── Custom Legend ───────────────────────────────────────── */
const CustomLegend = ({ payload }: any) => {
  const labels: Record<string, string> = {
    Base:  'Base Salary',
    Stock: 'Stock / ESOP',
    Bonus: 'Performance Bonus',
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '12px' }}>
      {payload?.map((entry: any) => (
        <div key={entry.value} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '3px',
              background: entry.color,
              display: 'inline-block',
            }}
          />
          <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: 600 }}>
            {labels[entry.value] || entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

/* ── Main Chart Component ────────────────────────────────── */
export default function CompanyChart({ data }: { data: TierData[] }) {
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-80 flex flex-col items-center justify-center glass-panel border border-white/10 rounded-2xl gap-3">
        <div className="text-5xl">📊</div>
        <p className="text-slate-400 font-semibold text-sm">Not enough data to generate chart</p>
        <p className="text-slate-600 text-xs">Awaiting more salary submissions</p>
      </div>
    );
  }

  const maxTotal = Math.max(...data.map((d) => d.Total));

  return (
    <div className="w-full glass-panel p-6 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/6 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/4 rounded-full blur-xl pointer-events-none" />

      {/* Chart header */}
      <div className="flex items-start justify-between mb-6 relative z-10">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-red-300 mb-1">
            Pay Breakdown
          </p>
          <h3 className="text-lg font-extrabold text-slate-100 tracking-tight">
            Average Compensation by Band
          </h3>
          <p className="text-slate-500 text-[12px] mt-0.5">Base · Stock · Bonus · All in INR</p>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">Peak Band</div>
          <div className="text-base font-black text-white mt-0.5">{inrShort(maxTotal)}</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data}
          margin={{ top: 4, right: 4, left: -8, bottom: 0 }}
          barSize={28}
          barCategoryGap="28%"
        >
          <defs>
            {/* Base: Red gradient */}
            <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#f87171" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#7f1d1d" stopOpacity={0.55} />
            </linearGradient>
            {/* Stock: White gradient */}
            <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#ffffff" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#d4d4d8" stopOpacity={0.55} />
            </linearGradient>
            {/* Bonus: Zinc gradient */}
            <linearGradient id="bonusGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#d4d4d8" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#52525b" stopOpacity={0.55} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(255,255,255,0.04)"
            vertical={false}
          />

          <XAxis
            dataKey="tier"
            stroke="transparent"
            tick={{ fill: '#9ca3af', fontSize: 11, fontWeight: 600 }}
            tickLine={false}
            axisLine={false}
            dy={6}
          />

          <YAxis
            tickFormatter={inrShort}
            stroke="transparent"
            tick={{ fill: '#6b7280', fontSize: 10, fontWeight: 500 }}
            tickLine={false}
            axisLine={false}
            width={70}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: 'rgba(168, 85, 247, 0.05)', radius: 6 } as any}
          />

          <Legend content={<CustomLegend />} />

          <Bar dataKey="Base"  stackId="a" fill="url(#baseGrad)"  radius={[0, 0, 5, 5]} />
          <Bar dataKey="Stock" stackId="a" fill="url(#stockGrad)" radius={[0, 0, 0, 0]} />
          <Bar dataKey="Bonus" stackId="a" fill="url(#bonusGrad)" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
