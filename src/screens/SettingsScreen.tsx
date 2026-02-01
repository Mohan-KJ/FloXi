import { useState, useRef, useEffect } from 'react';
import {
  User,
  Building2,
  CreditCard,
  Bell,
  Shield,
  ChevronRight,
  LogOut,
  Trash2,
  Smartphone,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useAppStore } from '@/store/appStore';

import { gsap } from 'gsap';

export function SettingsScreen() {
  const [showDisconnectModal, setShowDisconnectModal] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const {
    userName,
    minimumBalance,
    setMinimumBalance,
    pauseThreshold,
    setPauseThreshold,
    notifyThreshold,
    setNotifyThreshold,
    bankAccounts,
    creditCards,
    emailNotifications,
    pushNotifications,
    smsNotifications,
    toggleNotification,
  } = useAppStore();

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-void pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-strong border-b border-white/[0.06] safe-top">
        <div className="px-5 py-4 max-w-lg mx-auto">
          <h1 className="text-xl font-bold text-text-primary">Settings</h1>
          <p className="text-sm text-text-secondary">Manage your preferences</p>
        </div>
      </header>

      <main ref={contentRef} className="px-5 py-6 max-w-lg mx-auto space-y-6">
        {/* Profile Section */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald to-electric flex items-center justify-center">
              <User className="w-8 h-8 text-void" />
            </div>
            <div>
              <p className="text-lg font-semibold text-text-primary">
                {userName || 'FloXi User'}
              </p>
              <p className="text-sm text-text-secondary">Premium Member</p>
            </div>
          </div>
        </div>

        {/* Safety Guardrails */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-4 h-4 text-emerald" />
            <p className="text-sm font-semibold text-text-primary">Safety Guardrails</p>
          </div>

          <div className="glass rounded-2xl p-5 space-y-6">
            {/* Minimum Balance */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-text-secondary">
                  Keep minimum balance
                </label>
                <span className="text-lg font-bold font-mono text-emerald">
                  ₹{minimumBalance.toLocaleString('en-IN')}
                </span>
              </div>
              <Slider
                value={[minimumBalance]}
                onValueChange={(value) => setMinimumBalance(value[0])}
                min={5000}
                max={100000}
                step={5000}
                className="w-full"
              />
              <p className="text-xs text-text-tertiary mt-2">
                FloXi will pause auto-payments if balance drops near this amount
              </p>
            </div>

            <div className="h-px bg-white/[0.06]" />

            {/* Pause Threshold */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-text-secondary">
                  Pause if bills due within
                </label>
                <span className="text-lg font-bold font-mono text-electric">
                  {pauseThreshold} days
                </span>
              </div>
              <Slider
                value={[pauseThreshold]}
                onValueChange={(value) => setPauseThreshold(value[0])}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
            </div>

            <div className="h-px bg-white/[0.06]" />

            {/* Notify Threshold */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-text-secondary">
                  Notify for payments above
                </label>
                <span className="text-lg font-bold font-mono text-amber">
                  ₹{notifyThreshold.toLocaleString('en-IN')}
                </span>
              </div>
              <Slider
                value={[notifyThreshold]}
                onValueChange={(value) => setNotifyThreshold(value[0])}
                min={1000}
                max={50000}
                step={1000}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Connected Accounts */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-4 h-4 text-electric" />
            <p className="text-sm font-semibold text-text-primary">Connected Accounts</p>
          </div>

          <div className="space-y-3">
            {bankAccounts.map((account) => (
              <div
                key={account.id}
                className="glass rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-electric-dim flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-electric" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {account.bank}
                    </p>
                    <p className="text-xs text-text-secondary">
                      •••• {account.lastFour} • {account.type}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-2 h-2 rounded-full bg-emerald" />
                    <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald animate-ping opacity-50" />
                  </div>
                  <span className="text-xs text-emerald">Synced</span>
                </div>
              </div>
            ))}

            {creditCards.map((card) => (
              <div
                key={card.id}
                className="glass rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-dim flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-amber" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {card.bank} {card.name}
                    </p>
                    <p className="text-xs text-text-secondary">•••• {card.lastFour}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-2 h-2 rounded-full bg-emerald" />
                    <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald animate-ping opacity-50" />
                  </div>
                  <span className="text-xs text-emerald">Synced</span>
                </div>
              </div>
            ))}

            <button className="w-full glass rounded-xl p-4 flex items-center justify-center gap-2 text-emerald hover:bg-emerald-dim/30 transition-colors">
              <span className="text-sm font-medium">+ Link New Account</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-amber" />
            <p className="text-sm font-semibold text-text-primary">Notifications</p>
          </div>

          <div className="glass rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center">
                  <Mail className="w-4 h-4 text-text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">Email</p>
                  <p className="text-xs text-text-secondary">Weekly summaries</p>
                </div>
              </div>
              <Switch
                checked={emailNotifications}
                onCheckedChange={() => toggleNotification('email')}
                className="data-[state=checked]:bg-emerald"
              />
            </div>

            <div className="h-px bg-white/[0.06]" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">Push</p>
                  <p className="text-xs text-text-secondary">Real-time alerts</p>
                </div>
              </div>
              <Switch
                checked={pushNotifications}
                onCheckedChange={() => toggleNotification('push')}
                className="data-[state=checked]:bg-emerald"
              />
            </div>

            <div className="h-px bg-white/[0.06]" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">SMS</p>
                  <p className="text-xs text-text-secondary">Critical alerts only</p>
                </div>
              </div>
              <Switch
                checked={smsNotifications}
                onCheckedChange={() => toggleNotification('sms')}
                className="data-[state=checked]:bg-emerald"
              />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <p className="text-sm font-semibold text-coral mb-4">Danger Zone</p>
          <div className="space-y-3">
            <button
              onClick={() => setShowDisconnectModal(true)}
              className="w-full glass rounded-xl p-4 flex items-center justify-between text-coral hover:bg-coral-dim/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Disconnect FloXi</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>

            <button className="w-full glass rounded-xl p-4 flex items-center justify-between text-coral hover:bg-coral-dim/30 transition-colors">
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5" />
                <span className="text-sm font-medium">Delete All Data</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Version */}
        <p className="text-center text-xs text-text-tertiary pt-4">
          FloXi v1.0.0 • Built with ❤️ in India
        </p>
      </main>

      {/* Disconnect Modal */}
      {showDisconnectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/90 backdrop-blur-xl">
          <div className="glass-strong rounded-2xl p-6 max-w-sm w-full">
            <div className="w-12 h-12 rounded-full bg-coral-dim flex items-center justify-center mx-auto mb-4">
              <LogOut className="w-6 h-6 text-coral" />
            </div>
            <h3 className="text-lg font-bold text-text-primary text-center mb-2">
              Disconnect FloXi?
            </h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              This will stop all auto-payments and optimizations. You'll need to 
              manage your bills manually again.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => setShowDisconnectModal(false)}
                className="w-full h-12 bg-emerald text-void font-semibold rounded-xl btn-press"
              >
                Keep FloXi Active
              </button>
              <button
                onClick={() => setShowDisconnectModal(false)}
                className="w-full h-12 border border-coral/30 text-coral font-medium rounded-xl btn-press"
              >
                Yes, Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
