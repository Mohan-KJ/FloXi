import { useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, Sparkles } from 'lucide-react';
import { CreditCardItem } from '@/components/CreditCardItem';
import { useAppStore } from '@/store/appStore';
import { useCountUp } from '@/hooks/useCountUp';
import { gsap } from 'gsap';

export function CreditScreen() {
  const scoreRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const { creditCards, creditScore, creditScoreChange } = useAppStore();

  const animatedScore = useCountUp({
    end: creditScore,
    duration: 2000,
    delay: 300,
    enabled: true,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        scoreRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out', delay: 0.2 }
      );

      gsap.fromTo(
        '.credit-card-item',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out', delay: 0.4 }
      );
    });

    return () => ctx.revert();
  }, []);

  const totalCreditLimit = creditCards.reduce((sum, card) => sum + card.limit, 0);
  const totalBalance = creditCards.reduce((sum, card) => sum + card.balance, 0);
  const overallUtilization = (totalBalance / totalCreditLimit) * 100;

  const getScoreRating = (score: number) => {
    if (score >= 750) return { label: 'Excellent', color: 'text-emerald' };
    if (score >= 650) return { label: 'Good', color: 'text-electric' };
    if (score >= 550) return { label: 'Fair', color: 'text-amber' };
    return { label: 'Poor', color: 'text-coral' };
  };

  const scoreRating = getScoreRating(creditScore);

  return (
    <div className="min-h-screen bg-void pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-strong border-b border-white/[0.06] safe-top">
        <div className="px-5 py-4 max-w-lg mx-auto">
          <h1 className="text-xl font-bold text-text-primary">Credit</h1>
          <p className="text-sm text-text-secondary">
            {creditCards.length} cards • {overallUtilization.toFixed(0)}% utilized
          </p>
        </div>
      </header>

      <main className="px-5 py-6 max-w-lg mx-auto space-y-6">
        {/* Credit Score Card */}
        <div
          ref={scoreRef}
          className="glass rounded-2xl p-6 relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-emerald/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm text-text-secondary mb-1">Credit Score</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold font-mono text-text-primary tracking-tight">
                    {animatedScore}
                  </span>
                  <span className={`text-sm font-medium ${scoreRating.color}`}>
                    {scoreRating.label}
                  </span>
                </div>
              </div>
              <div
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${
                  creditScoreChange >= 0 ? 'bg-emerald-dim' : 'bg-coral-dim'
                }`}
              >
                {creditScoreChange >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-emerald" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-coral" />
                )}
                <span
                  className={`text-sm font-medium ${
                    creditScoreChange >= 0 ? 'text-emerald' : 'text-coral'
                  }`}
                >
                  {creditScoreChange >= 0 ? '+' : ''}
                  {creditScoreChange} this month
                </span>
              </div>
            </div>

            {/* Score Bar */}
            <div className="relative h-3 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber via-electric to-emerald rounded-full transition-all duration-1000"
                style={{ width: `${(creditScore / 900) * 100}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-text-tertiary">
              <span>300</span>
              <span>600</span>
              <span>900</span>
            </div>
          </div>
        </div>

        {/* Overall Utilization */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-text-secondary">Overall Utilization</p>
            <span
              className={`text-lg font-bold font-mono ${
                overallUtilization > 70
                  ? 'text-amber'
                  : overallUtilization > 30
                  ? 'text-electric'
                  : 'text-emerald'
              }`}
            >
              {overallUtilization.toFixed(0)}%
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div>
              <p className="text-text-tertiary text-xs mb-0.5">Total Balance</p>
              <p className="font-mono font-semibold text-text-primary">
                ₹{totalBalance.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-text-tertiary text-xs mb-0.5">Total Limit</p>
              <p className="font-mono font-semibold text-text-secondary">
                ₹{totalCreditLimit.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        {/* Optimization Tip */}
        {overallUtilization > 50 && (
          <div className="bg-amber-dim/50 rounded-2xl p-4 border border-amber/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-dim flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-amber" />
              </div>
              <div>
                <p className="text-sm font-semibold text-amber mb-1">
                  Optimization Available
                </p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Your utilization is at {overallUtilization.toFixed(0)}%. FloXi can help 
                  you optimize payment timing to improve your credit score.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Interest Risk Warning */}
        {creditCards.some((card) => card.balance > 0) && (
          <div className="bg-coral-dim/50 rounded-2xl p-4 border border-coral/20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-coral-dim flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-coral" />
              </div>
              <div>
                <p className="text-sm font-semibold text-coral mb-1">
                  Interest Risk Detected
                </p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  You have outstanding balances. 42% APR will apply if not paid 
                  by due dates. FloXi is scheduling optimal payments.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Credit Cards List */}
        <div ref={cardsRef}>
          <p className="text-sm text-text-secondary mb-4">Your Cards</p>
          <div className="space-y-4">
            {creditCards.map((card) => (
              <div key={card.id} className="credit-card-item">
                <CreditCardItem card={card} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
