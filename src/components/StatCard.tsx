
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCountUp, formatCurrency, formatCompactNumber } from '@/hooks/useCountUp';

interface StatCardProps {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  change?: number;
  changeLabel?: string;
  format?: 'currency' | 'number' | 'percent' | 'compact';
  icon?: React.ReactNode;
  variant?: 'default' | 'emerald' | 'electric' | 'amber';
  animate?: boolean;
  delay?: number;
}

export function StatCard({
  title,
  value,
  prefix = '',
  suffix = '',
  change,
  changeLabel = 'vs last month',
  format = 'number',
  icon,
  variant = 'default',
  animate = true,
  delay = 0,
}: StatCardProps) {
  const animatedValue = useCountUp({
    end: value,
    duration: 1500,
    delay,
    decimals: format === 'percent' ? 1 : 0,
    enabled: animate,
  });

  const formatValue = (val: number): string => {
    switch (format) {
      case 'currency':
        return formatCurrency(val).replace('₹', '');
      case 'compact':
        return formatCompactNumber(val);
      case 'percent':
        return val.toFixed(1);
      default:
        return val.toLocaleString('en-IN');
    }
  };

  const variantStyles = {
    default: 'border-white/[0.06]',
    emerald: 'border-emerald/20 bg-emerald-dim/30',
    electric: 'border-electric/20 bg-electric-dim/30',
    amber: 'border-amber/20 bg-amber-dim/30',
  };

  return (
    <div
      className={cn(
        'glass rounded-2xl p-5 card-hover',
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-text-secondary">{title}</p>
        {icon && (
          <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-1">
        {prefix && (
          <span className="text-lg font-medium text-text-secondary">{prefix}</span>
        )}
        <span className="text-2xl font-bold font-mono text-text-primary tracking-tight">
          {formatValue(animate ? animatedValue : value)}
        </span>
        {suffix && (
          <span className="text-lg font-medium text-text-secondary">{suffix}</span>
        )}
      </div>

      {change !== undefined && (
        <div className="flex items-center gap-1.5 mt-2">
          {change > 0 ? (
            <TrendingUp className="w-3.5 h-3.5 text-emerald" />
          ) : change < 0 ? (
            <TrendingDown className="w-3.5 h-3.5 text-coral" />
          ) : (
            <Minus className="w-3.5 h-3.5 text-text-tertiary" />
          )}
          <span
            className={cn(
              'text-xs font-medium',
              change > 0 && 'text-emerald',
              change < 0 && 'text-coral',
              change === 0 && 'text-text-tertiary'
            )}
          >
            {change > 0 ? '+' : ''}
            {change}
          </span>
          <span className="text-xs text-text-tertiary">{changeLabel}</span>
        </div>
      )}
    </div>
  );
}
