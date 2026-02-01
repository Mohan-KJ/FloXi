import { useEffect, useRef } from 'react';
import { Award, Flame } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useCountUp, formatCurrency } from '@/hooks/useCountUp';
import { gsap } from 'gsap';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#00D084', '#00A3FF', '#FFB800', '#FF4757'];

const milestones = [
  { id: 1, title: 'First Month Interest-Free', description: 'No interest paid for 30 days', unlocked: true },
  { id: 2, title: '10 Bills Automated', description: 'FloXi paid 10 bills for you', unlocked: true },
  { id: 3, title: 'Credit Score Improved', description: '+50 points since joining', unlocked: true },
  { id: 4, title: '₹10,000 Saved', description: 'Total savings milestone', unlocked: true },
  { id: 5, title: '6 Month Streak', description: 'Zero late fees for 6 months', unlocked: true },
  { id: 6, title: 'Power User', description: 'Connected 5+ accounts', unlocked: false },
];

export function InsightsScreen() {
  const heroRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const milestonesRef = useRef<HTMLDivElement>(null);

  const { totalSaved, savingsBreakdown, streakMonths, creditScore } = useAppStore();

  const animatedTotal = useCountUp({
    end: totalSaved,
    duration: 2000,
    delay: 300,
    enabled: true,
  });

  const chartData = [
    { name: 'Interest Avoided', value: savingsBreakdown.interestAvoided },
    { name: 'Late Fees Prevented', value: savingsBreakdown.lateFeesPrevented },
    { name: 'Cash Yield', value: savingsBreakdown.cashYield },
    { name: 'Optimization Bonus', value: savingsBreakdown.optimizationBonus },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.2 }
      );

      gsap.fromTo(
        chartRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.4 }
      );

      gsap.fromTo(
        '.milestone-card',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', delay: 0.6 }
      );
    });

    return () => ctx.revert();
  }, []);

  const healthScore = Math.min(
    100,
    Math.round(
      (creditScore / 900) * 40 +
        (streakMonths / 12) * 30 +
        (totalSaved / 50000) * 30
    )
  );

  const getHealthRating = (score: number) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-emerald' };
    if (score >= 60) return { label: 'Good', color: 'text-electric' };
    if (score >= 40) return { label: 'Fair', color: 'text-amber' };
    return { label: 'Needs Work', color: 'text-coral' };
  };

  const healthRating = getHealthRating(healthScore);

  return (
    <div className="min-h-screen bg-void pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-strong border-b border-white/[0.06] safe-top">
        <div className="px-5 py-4 max-w-lg mx-auto">
          <h1 className="text-xl font-bold text-text-primary">Insights</h1>
          <p className="text-sm text-text-secondary">Your financial journey with FloXi</p>
        </div>
      </header>

      <main className="px-5 py-6 max-w-lg mx-auto space-y-6">
        {/* Savings Hero */}
        <div
          ref={heroRef}
          className="glass rounded-2xl p-6 relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-60 h-60 bg-emerald/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4" />

          <div className="relative z-10 text-center">
            <p className="text-sm text-text-secondary mb-2">Total Saved This Year</p>
            <div className="flex items-baseline justify-center gap-1 mb-4">
              <span className="text-2xl font-medium text-text-secondary">₹</span>
              <span className="text-6xl font-bold font-mono text-text-primary tracking-tight">
                {animatedTotal.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Streak Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-dim border border-amber/20">
              <Flame className="w-5 h-5 text-amber" />
              <span className="text-sm font-semibold text-amber">
                {streakMonths} month streak
              </span>
              <span className="text-xs text-text-secondary">• Zero late fees</span>
            </div>
          </div>
        </div>

        {/* Savings Breakdown Chart */}
        <div ref={chartRef} className="glass rounded-2xl p-5">
          <p className="text-sm text-text-secondary mb-4">Savings Breakdown</p>

          <div className="h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {chartData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#1A1D24',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px',
                    color: '#FFFFFF',
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-3">
            {chartData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-secondary truncate">{item.name}</p>
                  <p className="text-sm font-mono font-medium text-text-primary">
                    {formatCurrency(item.value).replace('₹', '₹')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Health Score */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-text-secondary">Financial Health Score</p>
            <span className={`text-sm font-semibold ${healthRating.color}`}>
              {healthRating.label}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="8"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke={healthScore >= 80 ? '#00D084' : healthScore >= 60 ? '#00A3FF' : '#FFB800'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 32}
                  strokeDashoffset={2 * Math.PI * 32 * (1 - healthScore / 100)}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold font-mono text-text-primary">
                  {healthScore}
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Credit Health</span>
                <span className="font-medium text-emerald">A</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Payment Streak</span>
                <span className="font-medium text-electric">A-</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Savings Rate</span>
                <span className="font-medium text-amber">B+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div ref={milestonesRef}>
          <p className="text-sm text-text-secondary mb-4">Milestones</p>
          <div className="grid grid-cols-2 gap-3">
            {milestones.map((milestone) => (
              <div
                key={milestone.id}
                className={`milestone-card glass rounded-xl p-4 ${
                  milestone.unlocked
                    ? 'border-emerald/20'
                    : 'opacity-50 border-white/[0.04]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                    milestone.unlocked ? 'bg-emerald-dim' : 'bg-white/[0.04]'
                  }`}
                >
                  {milestone.unlocked ? (
                    <Award className="w-5 h-5 text-emerald" />
                  ) : (
                    <Award className="w-5 h-5 text-text-tertiary" />
                  )}
                </div>
                <p
                  className={`text-sm font-semibold mb-1 ${
                    milestone.unlocked ? 'text-text-primary' : 'text-text-tertiary'
                  }`}
                >
                  {milestone.title}
                </p>
                <p className="text-xs text-text-secondary">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
