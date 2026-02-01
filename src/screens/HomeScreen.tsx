import { useEffect, useRef } from 'react';
import { Bell, Plus, TrendingUp, Receipt, CreditCard, Wallet } from 'lucide-react';
import { ProtectionToggle } from '@/components/ProtectionToggle';
import { StatCard } from '@/components/StatCard';
import { useAppStore } from '@/store/appStore';
import { formatCurrency } from '@/hooks/useCountUp';
import { gsap } from 'gsap';

interface HomeScreenProps {
  onNavigate: (tab: string) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const activityRef = useRef<HTMLDivElement>(null);

  const {
    protectionEnabled,
    setProtectionEnabled,
    totalSaved,
    bills,
    creditScore,
    creditScoreChange,
    bankAccounts,
  } = useAppStore();

  const upcomingBills = bills.filter((b) => b.status === 'upcoming' || b.status === 'scheduled');
  const totalBalance = bankAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        headerRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );

      tl.fromTo(
        statusRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      );

      tl.fromTo(
        '.stat-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
        '-=0.2'
      );

      tl.fromTo(
        activityRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
        '-=0.2'
      );
    });

    return () => ctx.revert();
  }, []);

  const recentActivities = [
    { icon: Receipt, text: 'HDFC Home Loan scheduled', time: '2 hours ago', type: 'success' },
    { icon: TrendingUp, text: 'Credit score improved by +12', time: '1 day ago', type: 'info' },
    { icon: Wallet, text: '₹3,240 saved this month', time: '3 days ago', type: 'success' },
  ];

  return (
    <div className="min-h-screen bg-void pb-24">
      {/* Header */}
      <header
        ref={headerRef}
        className="sticky top-0 z-40 glass-strong border-b border-white/[0.06] safe-top"
      >
        <div className="flex items-center justify-between px-5 py-4 max-w-lg mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald to-emerald/60 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-void" />
            </div>
            <div>
              <p className="text-xs text-text-secondary">Total Balance</p>
              <p className="text-lg font-bold font-mono text-text-primary">
                {formatCurrency(totalBalance)}
              </p>
            </div>
          </div>
          <button className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.08] transition-colors btn-press">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-5 py-6 max-w-lg mx-auto space-y-6">
        {/* Protection Status */}
        <div ref={statusRef}>
          <ProtectionToggle
            enabled={protectionEnabled}
            onToggle={setProtectionEnabled}
          />
        </div>

        {/* Quick Stats */}
        <div ref={statsRef} className="grid grid-cols-3 gap-3">
          <div className="stat-card">
            <StatCard
              title="Saved"
              value={totalSaved}
              format="currency"
              prefix="₹"
              variant="emerald"
              delay={300}
              animate={true}
            />
          </div>
          <div className="stat-card">
            <StatCard
              title="Upcoming"
              value={upcomingBills.length}
              suffix="bills"
              variant="electric"
              delay={400}
              animate={true}
            />
          </div>
          <div className="stat-card">
            <StatCard
              title="Credit"
              value={creditScore}
              change={creditScoreChange}
              changeLabel="pts"
              variant="default"
              delay={500}
              animate={true}
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-2xl p-4">
          <p className="text-sm text-text-secondary mb-4">Quick Actions</p>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => onNavigate('bills')}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-colors btn-press"
            >
              <div className="w-10 h-10 rounded-lg bg-electric-dim flex items-center justify-center">
                <Receipt className="w-5 h-5 text-electric" />
              </div>
              <span className="text-xs font-medium text-text-primary">Pay Bills</span>
            </button>
            <button
              onClick={() => onNavigate('credit')}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-colors btn-press"
            >
              <div className="w-10 h-10 rounded-lg bg-amber-dim flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-amber" />
              </div>
              <span className="text-xs font-medium text-text-primary">Credit</span>
            </button>
            <button
              onClick={() => onNavigate('insights')}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] transition-colors btn-press"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-dim flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald" />
              </div>
              <span className="text-xs font-medium text-text-primary">Insights</span>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div ref={activityRef}>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-text-secondary">Recent Activity</p>
            <button className="text-xs text-emerald hover:underline">View All</button>
          </div>

          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="glass rounded-xl p-4 flex items-center gap-4 card-hover"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'success'
                      ? 'bg-emerald-dim'
                      : activity.type === 'info'
                      ? 'bg-electric-dim'
                      : 'bg-amber-dim'
                  }`}
                >
                  <activity.icon
                    className={`w-5 h-5 ${
                      activity.type === 'success'
                        ? 'text-emerald'
                        : activity.type === 'info'
                        ? 'text-electric'
                        : 'text-amber'
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {activity.text}
                  </p>
                  <p className="text-xs text-text-tertiary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-5 w-14 h-14 rounded-full bg-emerald text-void flex items-center justify-center shadow-glow-strong btn-press hover:brightness-110 transition-all z-40">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
