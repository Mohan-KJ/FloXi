import { useState } from 'react';
import { Shield, ShieldOff, AlertTriangle } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProtectionToggleProps {
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  showRiskDialog?: boolean;
}

export function ProtectionToggle({ enabled, onToggle, showRiskDialog = true }: ProtectionToggleProps) {
  const [showDialog, setShowDialog] = useState(false);

  const handleToggle = (checked: boolean) => {
    if (!checked && showRiskDialog) {
      setShowDialog(true);
    } else {
      onToggle(checked);
    }
  };

  const confirmDisable = () => {
    onToggle(false);
    setShowDialog(false);
  };

  return (
    <>
      <div
        className={cn(
          'glass rounded-2xl p-5 transition-all duration-300',
          enabled && 'glow-emerald border-emerald/30'
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300',
                enabled
                  ? 'bg-emerald-dim'
                  : 'bg-surface'
              )}
            >
              {enabled ? (
                <Shield className="w-6 h-6 text-emerald" />
              ) : (
                <ShieldOff className="w-6 h-6 text-text-secondary" />
              )}
            </div>
            <div>
              <p
                className={cn(
                  'text-base font-semibold transition-colors duration-300',
                  enabled ? 'text-emerald' : 'text-text-primary'
                )}
              >
                {enabled ? 'Protection Active' : 'Protection Paused'}
              </p>
              <p className="text-sm text-text-secondary">
                {enabled
                  ? 'FloXi is monitoring your cashflow'
                  : 'Enable to start auto-optimization'}
              </p>
            </div>
          </div>

          <Switch
            checked={enabled}
            onCheckedChange={handleToggle}
            className="data-[state=checked]:bg-emerald scale-110"
          />
        </div>

        {enabled && (
          <div className="mt-4 pt-4 border-t border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald" />
                <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-emerald animate-ping opacity-75" />
              </div>
              <span className="text-sm text-emerald">
                3 bills auto-scheduled • ₹42,500 protected
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Risk Disclosure Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="glass-strong border-white/[0.08] max-w-sm">
          <DialogHeader className="text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-coral-dim flex items-center justify-center mb-4">
              <AlertTriangle className="w-8 h-8 text-coral" />
            </div>
            <DialogTitle className="text-xl font-bold text-text-primary">
              Turn off protection?
            </DialogTitle>
            <DialogDescription className="text-text-secondary">
              Turning this off will expose you to a{' '}
              <span className="text-coral font-semibold">42% APR</span> interest rate
              on late payments. Your credit score may be impacted.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-coral-dim rounded-xl p-4 my-4">
            <p className="text-sm text-coral leading-relaxed">
              <strong>Risk Disclosure:</strong> Without FloXi protection, you are
              solely responsible for tracking due dates and making timely payments.
              Late fees and penalty interest rates may apply.
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => setShowDialog(false)}
              className="w-full h-12 bg-emerald hover:bg-emerald/90 text-void font-semibold rounded-xl btn-press"
            >
              Keep Protection On
            </Button>
            <Button
              onClick={confirmDisable}
              variant="outline"
              className="w-full h-12 border-coral/30 text-coral hover:bg-coral-dim rounded-xl btn-press"
            >
              Yes, Turn Off Protection
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
