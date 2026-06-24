import Link from 'next/link';
import {
  ArrowRight, BarChart3, ShieldCheck, Layers, Sparkles,
  Compass, IndianRupee, TrendingUp, Users, Zap, Lock, Globe
} from 'lucide-react';

const MARQUEE_COMPANIES = [
  'Flipkart', 'Google India', 'Microsoft India', 'Zomato', 'Swiggy',
  'TCS', 'Infosys', 'Wipro', 'Razorpay', 'Paytm', 'BYJU\'S', 'Meesho',
  'Ola', 'Nykaa', 'Dream11', 'PhonePe', 'Groww', 'CRED', 'Juspay', 'Dunzo',
  'Flipkart', 'Google India', 'Microsoft India', 'Zomato', 'Swiggy',
  'TCS', 'Infosys', 'Wipro', 'Razorpay', 'Paytm', 'BYJU\'S', 'Meesho',
];

const STATS = [
  { value: '100%', label: 'Verified Data',       color: 'from-white to-red-200' },
  { value: '₹1.3Cr+', label: 'Max Compensation', color: 'from-red-200 to-white' },
  { value: 'L2–L6', label: 'Career Bands',       color: 'from-white to-zinc-300' },
  { value: '9 Companies', label: 'Indian Giants', color: 'from-red-300 to-white' },
];

const FEATURES = [
  {
    icon: Layers,
    title: 'Standardized Tiers',
    desc: 'We map engineering roles from TCS, Flipkart, Zomato, Google India, and Microsoft India into structured benchmark levels — compare apples to apples.',
    bgGlow: 'bg-red-500/5 group-hover:bg-red-500/10',
    iconBg: 'bg-red-500/10 border-red-500/25 text-red-300',
  },
  {
    icon: BarChart3,
    title: 'Interactive Visuals',
    desc: 'High-fidelity stacked bar charts break down annual base, equity, and performance bonuses across every Indian engineering band.',
    bgGlow: 'bg-zinc-500/5 group-hover:bg-zinc-500/10',
    iconBg: 'bg-zinc-500/10 border-zinc-500/25 text-white',
  },
  {
    icon: ShieldCheck,
    title: 'Ingestion Integrity',
    desc: 'Our pipeline normalizes legal suffixes, defaults missing values, and hashes submissions cryptographically to guard against duplicates.',
    bgGlow: 'bg-red-500/5 group-hover:bg-red-500/10',
    iconBg: 'bg-red-500/10 border-red-500/25 text-red-300',
  },
  {
    icon: TrendingUp,
    title: 'Compensation Trends',
    desc: 'Track how pay scales across L2–L6 have evolved in the Indian tech market. Know your worth before your next negotiation.',
    bgGlow: 'bg-white/5 group-hover:bg-white/10',
    iconBg: 'bg-white/10 border-white/20 text-white',
  },
  {
    icon: Users,
    title: 'Peer Comparison',
    desc: 'Find out how your total compensation stacks up against engineers with similar YOE across Bangalore, Hyderabad, and Pune.',
    bgGlow: 'bg-red-500/5 group-hover:bg-red-500/10',
    iconBg: 'bg-red-500/10 border-red-500/25 text-red-300',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    desc: 'All submissions are anonymized. We store no PII. Your career data helps the community without ever revealing who you are.',
    bgGlow: 'bg-zinc-500/5 group-hover:bg-zinc-500/10',
    iconBg: 'bg-zinc-500/10 border-zinc-500/25 text-zinc-200',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-slate-100 relative overflow-hidden" style={{ fontFamily: 'var(--font-sans)' }}>

      {/* ─── Ambient Background ───────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-175 h-175 bg-red-500/14 rounded-full blur-[140px] glowing-bg" />
        <div className="absolute top-1/2 -left-60 w-125 h-125 bg-white/8 rounded-full blur-[120px] glowing-bg" style={{ animationDelay: '3s' }} />
        <div className="absolute bottom-0 right-1/3 w-100 h-100 bg-red-500/8 rounded-full blur-[100px] glowing-bg" style={{ animationDelay: '6s' }} />
      </div>

      {/* ─── Dot Grid Overlay ─────────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0"
          style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* ─── Sticky Header ───────────────────────────────────── */}
      <header className="border-b border-white/10 bg-[#050505]/85 backdrop-blur-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-red-600 to-black flex items-center justify-center shadow-lg shadow-red-500/20 border border-red-400/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="leading-none">
                <span className="font-extrabold text-[17px] tracking-tight bg-linear-to-r from-white via-zinc-200 to-red-200 bg-clip-text text-transparent">
                CompIntel
              </span>
                <span className="text-[9px] text-red-300/70 font-bold uppercase tracking-[0.2em] block">
                India
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden sm:flex items-center gap-8">
            <Link href="/salaries" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">
              Explore Salaries
            </Link>
            <Link href="/salaries" className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200">
              Companies
            </Link>
          </nav>

          <Link
            href="/salaries"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-linear-to-r from-red-700 to-black hover:from-red-600 hover:to-zinc-950 rounded-xl shadow-lg shadow-red-500/25 hover:shadow-red-500/35 hover:-translate-y-0.5 transition-all duration-200 border border-red-500/30"
          >
            Launch Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      <main className="grow relative z-10">

        {/* ─── Hero ──────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-500/20 bg-red-500/10 text-white text-xs font-semibold mb-10 backdrop-blur-md fade-in-up">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            India's Premier Tech Compensation Database
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-[1.05] fade-in-up stagger-1">
            <span className="bg-linear-to-b from-white via-zinc-200 to-red-200 bg-clip-text text-transparent">
              Demystifying
            </span>
            <br />
            <span className="shimmer-text">
              Tech Pay in India.
            </span>
          </h1>

          {/* Sub headline */}
          <p className="text-base sm:text-xl text-slate-400 leading-relaxed mb-12 max-w-2xl mx-auto fade-in-up stagger-2">
            Stop wondering. Start knowing. Compare real base, bonus, and stock splits
            across <span className="text-white font-semibold">L2–L6 bands</span> at
            India's most competitive engineering orgs.
          </p>

          {/* CTA Row */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20 fade-in-up stagger-3">
            <Link
              href="/salaries"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-linear-to-r from-red-700 to-black hover:from-red-600 hover:to-zinc-950 font-bold text-white shadow-xl shadow-red-500/25 hover:shadow-red-500/40 hover:-translate-y-1 transition-all duration-250 group border border-red-500/30 text-base"
            >
              <IndianRupee className="w-5 h-5" />
              Explore in Rupees
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/salaries"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl border border-white/10 hover:border-red-500/20 bg-white/5 hover:bg-red-500/8 font-semibold text-slate-300 hover:text-white transition-all text-base"
            >
              <Compass className="w-5 h-5 text-red-300" />
              View Companies
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10 shadow-2xl max-w-4xl mx-auto fade-in-up stagger-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="bg-[#111111] hover:bg-[#181818] transition-colors duration-300 p-6 text-center group"
              >
                <div className={`text-2xl sm:text-3xl font-black bg-linear-to-r ${s.color} bg-clip-text text-transparent mb-1 group-hover:scale-105 transition-transform duration-300`}>
                  {s.value}
                </div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.15em]">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── Marquee Ticker ────────────────────────────────── */}
        <section className="relative py-8 border-y border-white/10 bg-red-500/5 overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-16 bg-linear-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-16 bg-linear-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
          <div className="flex whitespace-nowrap marquee-track select-none">
            {MARQUEE_COMPANIES.map((co, i) => (
              <span key={i} className="inline-flex items-center gap-3 px-6 text-slate-500 font-semibold text-sm">
                <span className="w-1 h-1 rounded-full bg-red-400/80" />
                {co}
              </span>
            ))}
          </div>
        </section>

        {/* ─── Feature Grid ──────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <p className="text-red-300 text-xs font-bold uppercase tracking-[0.2em] mb-3">Why CompIntel</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Everything you need to{' '}
                <span className="bg-linear-to-r from-white to-red-300 bg-clip-text text-transparent">
                negotiate smarter
              </span>
            </h2>
            <p className="text-slate-400 mt-5 max-w-xl mx-auto text-base">
              Built for Indian engineers who are tired of vague salary ranges and one-sided negotiations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="glass-panel glass-panel-hover p-7 rounded-2xl relative overflow-hidden group cursor-default"
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <div className={`absolute top-0 right-0 w-40 h-40 ${f.bgGlow} rounded-full blur-2xl transition-colors duration-500 pointer-events-none`} />
                  <div className={`w-11 h-11 rounded-xl ${f.iconBg} border flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[15px] font-bold mb-2.5 text-slate-100 tracking-tight">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─── CTA Banner ────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="relative glass-panel rounded-3xl p-12 sm:p-16 text-center border-pulse overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-r from-red-500/10 via-white/5 to-black/30 rounded-3xl" />
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-500/12 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/6 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-white text-xs font-bold uppercase tracking-widest mb-6">
                <Zap className="w-3 h-3" /> Open Access
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-5 tracking-tight">
                Know your market value.
                <br />
                <span className="bg-linear-to-r from-white via-zinc-200 to-red-300 bg-clip-text text-transparent">
                  Negotiate from strength.
                </span>
              </h2>
              <p className="text-slate-400 max-w-lg mx-auto mb-10 text-base leading-relaxed">
                Completely free to explore. No login required. All compensation data is community-sourced and verified.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/salaries"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-linear-to-r from-red-700 to-black hover:from-red-600 hover:to-zinc-950 font-bold text-white shadow-xl shadow-red-500/25 hover:-translate-y-1 transition-all duration-200 text-base border border-red-500/30"
                >
                  Start Exploring <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ────────────────────────────────────────── */}
      <footer className="border-t border-white/10 bg-black/40 backdrop-blur-xl py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-linear-to-tr from-red-700 to-black flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-slate-400 text-sm">CompIntel India</span>
          </div>
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} CompIntel India · Built with Next.js, Prisma & Supabase
          </p>
          <div className="flex items-center gap-1 text-xs text-slate-600">
            <Globe className="w-3 h-3" />
            <span>Indian Engineering Ecosystem</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
