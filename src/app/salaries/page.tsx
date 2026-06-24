import { prisma } from '@/lib/prisma';
import SalaryDashboard from '@/components/SalaryDashboard';
import Link from 'next/link';
import { Sparkles, ArrowLeft } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function SalariesPage() {
  const submissions = await prisma.salarySubmission.findMany({
    include: { company: true, level: true },
    orderBy: { totalComp: 'desc' },
  });

  const formattedData = submissions.map((sub) => ({
    id: sub.id,
    companyId: sub.company.id,
    companyName: sub.company.displayName,
    title: sub.title,
    levelTier: sub.level.standardizedTier,
    location: sub.location,
    yoeTotal: sub.yoeTotal,
    totalComp: sub.totalComp,
    baseSalary: sub.baseSalary,
    stockSalary: sub.stockSalary,
    bonusSalary: sub.bonusSalary,
  }));

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 relative overflow-hidden" style={{ fontFamily: 'var(--font-sans)' }}>
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-10 w-[600px] h-[600px] bg-red-500/12 rounded-full blur-[140px] glowing-bg" />
        <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] bg-white/6 rounded-full blur-[100px] glowing-bg" style={{ animationDelay: '5s' }} />
      </div>

      {/* Dot grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Sticky mini header */}
      <header className="border-b border-white/10 bg-[#050505]/85 backdrop-blur-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-linear-to-tr from-red-700 to-black flex items-center justify-center shadow-md shadow-red-500/20">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-extrabold text-sm tracking-tight bg-linear-to-r from-white to-red-200 bg-clip-text text-transparent">
              CompIntel India
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
        </div>
      </header>

      {/* Dashboard */}
      <div className="relative z-10">
        <SalaryDashboard data={formattedData} />
      </div>
    </div>

  );
}
