import { Download, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { formatCurrency } from '@/hooks/useCountUp';
import type { Bill } from '@/store/appStore';

interface ReceiptModalProps {
  bill: Bill | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ReceiptModal({ bill, isOpen, onClose }: ReceiptModalProps) {
  if (!bill) return null;

  const handleDownload = () => {
    // Simulate PDF download
    const receiptData = {
      biller: bill.name,
      amount: bill.amount,
      date: bill.paidDate,
      utr: bill.utr,
    };
    
    // Create a blob and download
    const blob = new Blob([JSON.stringify(receiptData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FloXi_Receipt_${bill.name.replace(/\s+/g, '_')}_${bill.paidDate}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-strong border-white/[0.08] max-w-sm">
        <DialogHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-emerald-dim flex items-center justify-center mb-4">
            <CheckCircle className="w-8 h-8 text-emerald" />
          </div>
          <DialogTitle className="text-xl font-bold text-text-primary">
            Payment Successful
          </DialogTitle>
          <p className="text-sm text-text-secondary">
            {bill.name} • {bill.paidDate && new Date(bill.paidDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </DialogHeader>

        {/* Receipt Details */}
        <div className="bg-surface rounded-2xl p-5 my-4 space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Amount Paid</span>
            <span className="text-xl font-bold font-mono text-text-primary">
              {formatCurrency(bill.amount)}
            </span>
          </div>

          <div className="h-px bg-white/[0.06]" />

          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Biller</span>
            <span className="text-sm font-medium text-text-primary">{bill.name}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-text-secondary">Payment Date</span>
            <span className="text-sm font-medium text-text-primary">
              {bill.paidDate}
            </span>
          </div>

          <div className="h-px bg-white/[0.06]" />

          <div>
            <span className="text-sm text-text-secondary block mb-2">UTR Number</span>
            <div className="bg-void rounded-xl px-4 py-3 flex items-center justify-between">
              <span className="text-sm font-mono font-medium text-text-primary">
                {bill.utr}
              </span>
              <button
                onClick={() => navigator.clipboard.writeText(bill.utr || '')}
                className="text-xs text-emerald hover:underline"
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            onClick={handleDownload}
            className="w-full h-12 bg-emerald hover:bg-emerald/90 text-void font-semibold rounded-xl btn-press"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Receipt
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            className="w-full h-12 border-white/[0.08] text-text-secondary hover:bg-white/[0.04] rounded-xl btn-press"
          >
            Close
          </Button>
        </div>

        {/* Audit Trail Note */}
        <p className="text-center text-xs text-text-tertiary mt-4">
          This receipt is part of your audit trail.
          <br />
          All transactions are backed by RBI/NPCI compliance records.
        </p>
      </DialogContent>
    </Dialog>
  );
}
