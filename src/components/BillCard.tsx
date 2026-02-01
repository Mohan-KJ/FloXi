import { Check, Clock, AlertCircle, Calendar, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatCurrency, formatDate } from '@/hooks/useCountUp';
import type { Bill } from '@/store/appStore';

interface BillCardProps {
  bill: Bill;
  onViewReceipt?: (bill: Bill) => void;
  onPayNow?: (bill: Bill) => void;
}

const categoryIcons: Record<string, string> = {
  loan: '🏠',
  utility: '⚡',
  subscription: '📺',
  credit: '💳',
  insurance: '🛡️',
  other: '📄',
};

const statusConfig = {
  upcoming: {
    icon: Calendar,
    label: 'Upcoming',
    className: 'bg-amber-dim text-amber',
  },
  scheduled: {
    icon: Clock,
    label: 'Auto-scheduled',
    className: 'bg-emerald-dim text-emerald',
  },
  paid: {
    icon: Check,
    label: 'Paid',
    className: 'bg-electric-dim text-electric',
  },
  overdue: {
    icon: AlertCircle,
    label: 'Overdue',
    className: 'bg-coral-dim text-coral',
  },
};

export function BillCard({ bill, onViewReceipt, onPayNow }: BillCardProps) {
  const status = statusConfig[bill.status];
  const StatusIcon = status.icon;

  return (
    <div className="glass rounded-2xl p-4 card-hover group">
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center text-2xl flex-shrink-0">
          {categoryIcons[bill.category] || categoryIcons.other}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-base font-semibold text-text-primary truncate">
              {bill.name}
            </h3>
            <span
              className={cn(
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium flex-shrink-0',
                status.className
              )}
            >
              <StatusIcon className="w-3 h-3" />
              {status.label}
            </span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <span className="font-mono font-semibold text-text-primary">
              {formatCurrency(bill.amount)}
            </span>
            <span className="text-text-tertiary">•</span>
            <span className="text-text-secondary">
              {bill.status === 'paid' && bill.paidDate
                ? `Paid ${formatDate(bill.paidDate)}`
                : `Due ${formatDate(bill.dueDate)}`}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {bill.status === 'paid' && bill.utr && (
            <button
              onClick={() => onViewReceipt?.(bill)}
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-text-secondary hover:text-text-primary transition-colors btn-press"
              title="View Receipt"
            >
              <FileText className="w-4 h-4" />
            </button>
          )}

          {(bill.status === 'upcoming' || bill.status === 'overdue') && (
            <button
              onClick={() => onPayNow?.(bill)}
              className="px-4 py-2 rounded-xl bg-emerald text-void font-semibold text-sm btn-press hover:brightness-110 transition-all"
            >
              Pay Now
            </button>
          )}
        </div>
      </div>

      {/* Auto-pay indicator */}
      {bill.autoPay && bill.status !== 'paid' && (
        <div className="mt-3 pt-3 border-t border-white/[0.04] flex items-center gap-2">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-emerald" />
            <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald animate-ping opacity-50" />
          </div>
          <span className="text-xs text-emerald">
            Auto-pay enabled • FloXi will pay 3 days before due date
          </span>
        </div>
      )}
    </div>
  );
}
