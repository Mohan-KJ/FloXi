
import { AlertTriangle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/hooks/useCountUp';
import type { CreditCard as CreditCardType } from '@/store/appStore';

interface CreditCardItemProps {
  card: CreditCardType;
  onOptimize?: (card: CreditCardType) => void;
}

export function CreditCardItem({ card, onOptimize }: CreditCardItemProps) {
  const utilizationPercent = (card.balance / card.limit) * 100;
  const isHighUtilization = utilizationPercent > 70;
  const isOptimal = utilizationPercent >= 10 && utilizationPercent <= 30;

  // Calculate stroke dash offset for circular progress
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference - (utilizationPercent / 100) * circumference;

  return (
    <div className="glass rounded-2xl p-5 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-text-primary">
              {card.bank} {card.name}
            </h3>
            {isOptimal && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-dim text-emerald">
                <Check className="w-3 h-3" />
                Optimal
              </span>
            )}
            {isHighUtilization && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-dim text-amber">
                <AlertTriangle className="w-3 h-3" />
                High Usage
              </span>
            )}
          </div>
          <p className="text-sm text-text-secondary">
            •••• {card.lastFour} • Due {new Date(card.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </p>
        </div>

        {/* Circular Utilization Indicator */}
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
            {/* Background circle */}
            <circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="6"
            />
            {/* Progress circle */}
            <circle
              cx="40"
              cy="40"
              r="36"
              fill="none"
              stroke={isHighUtilization ? '#FFB800' : isOptimal ? '#00D084' : '#00A3FF'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold font-mono text-text-primary">
              {Math.round(utilizationPercent)}%
            </span>
            <span className="text-[10px] text-text-tertiary">used</span>
          </div>
        </div>
      </div>

      {/* Balance Info */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-text-secondary mb-0.5">Current Balance</p>
          <p className="text-xl font-bold font-mono text-text-primary">
            {formatCurrency(card.balance)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-text-secondary mb-0.5">Credit Limit</p>
          <p className="text-sm font-mono text-text-secondary">
            {formatCurrency(card.limit)}
          </p>
        </div>
      </div>

      {/* Interest Rate Warning */}
      {card.balance > 0 && (
        <div className="bg-coral-dim rounded-xl p-3 mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-coral flex-shrink-0" />
            <p className="text-xs text-coral">
              <strong>{card.interestRate}% APR</strong> will apply if not paid by due date
            </p>
          </div>
        </div>
      )}

      {/* Action Button */}
      {card.balance > 0 && (
        <button
          onClick={() => onOptimize?.(card)}
          className={cn(
            'w-full py-3 rounded-xl font-semibold text-sm btn-press transition-all',
            isHighUtilization
              ? 'bg-amber text-void hover:brightness-110'
              : 'bg-emerald text-void hover:brightness-110'
          )}
        >
          {isHighUtilization ? 'Optimize Payment Now' : 'Schedule Optimization'}
        </button>
      )}
    </div>
  );
}
