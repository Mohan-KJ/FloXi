import { useState, useEffect, useRef } from 'react';
import { Shield, Lock, CheckCircle, ChevronRight, Building2, CreditCard, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/appStore';
import { gsap } from 'gsap';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const steps = [
  {
    id: 'welcome',
    title: 'Your Personal Treasury Agent',
    subtitle: 'Automatically optimize cashflow, eliminate interest, and never miss a payment.',
  },
  {
    id: 'connect',
    title: 'Connect Your Accounts',
    subtitle: 'Link your bank and credit cards securely. FloXi only needs read access.',
  },
  {
    id: 'guardrails',
    title: 'Set Your Guardrails',
    subtitle: 'Define safety limits. FloXi will never go below your minimum balance.',
  },
  {
    id: 'ready',
    title: 'You\'re All Set!',
    subtitle: 'FloXi is now monitoring your cashflow and will optimize automatically.',
  },
];

const trustBadges = [
  { icon: Lock, text: 'Bank-grade encryption' },
  { icon: CheckCircle, text: 'RBI compliant' },
  { icon: Shield, text: 'Read-only access' },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectedBanks, setConnectedBanks] = useState<string[]>([]);
  const [minimumBalance, setMinimumBalance] = useState(20000);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const { setHasCompletedOnboarding, setProtectionEnabled, setUserName, setMinimumBalance: setStoreMinimumBalance } = useAppStore();

  useEffect(() => {
    // Logo pulse animation
    const ctx = gsap.context(() => {
      gsap.to(logoRef.current, {
        scale: 1.05,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Content transition animation
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [currentStep]);

  const handleConnectBank = () => {
    setIsConnecting(true);
    // Simulate bank connection
    setTimeout(() => {
      setConnectedBanks(['HDFC Bank']);
      setIsConnecting(false);
    }, 2000);
  };

  const handleConnectCard = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setConnectedBanks((prev) => [...prev, 'ICICI Credit Card']);
      setIsConnecting(false);
    }, 1500);
  };

  const handleComplete = () => {
    setStoreMinimumBalance(minimumBalance);
    setProtectionEnabled(true);
    setHasCompletedOnboarding(true);
    setUserName('User');
    onComplete();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-8">
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-3">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/[0.04] border border-white/[0.06]"
                >
                  <badge.icon className="w-4 h-4 text-emerald" />
                  <span className="text-xs text-text-secondary">{badge.text}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => setCurrentStep(1)}
              className="w-full h-14 bg-emerald hover:bg-emerald/90 text-void font-semibold rounded-xl btn-press text-base"
            >
              Link Your First Account
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        );

      case 1:
        return (
          <div className="space-y-4">
            {/* Bank Connection Options */}
            <div className="space-y-3">
              <button
                onClick={handleConnectBank}
                disabled={isConnecting || connectedBanks.includes('HDFC Bank')}
                className="w-full glass rounded-2xl p-4 flex items-center gap-4 hover:bg-white/[0.04] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-12 h-12 rounded-xl bg-electric-dim flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-electric" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-text-primary">HDFC Bank</p>
                  <p className="text-sm text-text-secondary">Savings Account</p>
                </div>
                {connectedBanks.includes('HDFC Bank') ? (
                  <CheckCircle className="w-6 h-6 text-emerald" />
                ) : isConnecting ? (
                  <Loader2 className="w-6 h-6 text-emerald animate-spin" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-text-secondary" />
                )}
              </button>

              <button
                onClick={handleConnectCard}
                disabled={isConnecting || connectedBanks.includes('ICICI Credit Card')}
                className="w-full glass rounded-2xl p-4 flex items-center gap-4 hover:bg-white/[0.04] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-dim flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-amber" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-text-primary">ICICI Credit Card</p>
                  <p className="text-sm text-text-secondary">Amazon Pay Card</p>
                </div>
                {connectedBanks.includes('ICICI Credit Card') ? (
                  <CheckCircle className="w-6 h-6 text-emerald" />
                ) : isConnecting ? (
                  <Loader2 className="w-6 h-6 text-emerald animate-spin" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-text-secondary" />
                )}
              </button>
            </div>

            {connectedBanks.length > 0 && (
              <Button
                onClick={() => setCurrentStep(2)}
                className="w-full h-14 bg-emerald hover:bg-emerald/90 text-void font-semibold rounded-xl btn-press text-base mt-4"
              >
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            {/* Minimum Balance Slider */}
            <div className="glass rounded-2xl p-5">
              <label className="block text-sm text-text-secondary mb-4">
                Keep minimum balance of
              </label>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-2xl font-medium text-text-secondary">₹</span>
                <span className="text-5xl font-bold font-mono text-text-primary">
                  {minimumBalance.toLocaleString('en-IN')}
                </span>
              </div>

              <input
                type="range"
                min="5000"
                max="100000"
                step="5000"
                value={minimumBalance}
                onChange={(e) => setMinimumBalance(Number(e.target.value))}
                className="w-full h-2 bg-white/[0.08] rounded-full appearance-none cursor-pointer accent-emerald"
              />
              <div className="flex justify-between mt-2 text-xs text-text-tertiary">
                <span>₹5,000</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-emerald-dim/50 rounded-xl p-4 border border-emerald/20">
              <p className="text-sm text-emerald leading-relaxed">
                <strong>Safety First:</strong> FloXi will pause all auto-payments 
                if your balance drops near ₹{minimumBalance.toLocaleString('en-IN')}. 
                You'll get a notification to review and approve.
              </p>
            </div>

            <Button
              onClick={() => setCurrentStep(3)}
              className="w-full h-14 bg-emerald hover:bg-emerald/90 text-void font-semibold rounded-xl btn-press text-base"
            >
              Set Guardrail
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            {/* Success Animation */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-emerald-dim flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-emerald" />
                </div>
                <div className="absolute inset-0 w-24 h-24 rounded-full bg-emerald/20 animate-ping" />
              </div>
            </div>

            {/* Summary */}
            <div className="glass rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Connected Accounts</span>
                <span className="text-sm font-semibold text-text-primary">
                  {connectedBanks.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Safety Guardrail</span>
                <span className="text-sm font-semibold text-text-primary">
                  ₹{minimumBalance.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">Protection Status</span>
                <span className="text-sm font-semibold text-emerald">Active</span>
              </div>
            </div>

            <Button
              onClick={handleComplete}
              className="w-full h-14 bg-emerald hover:bg-emerald/90 text-void font-semibold rounded-xl btn-press text-base"
            >
              Enter FloXi
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-void flex flex-col items-center justify-center px-6 py-12"
    >
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald/5 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-electric/5 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      {/* Logo */}
      <div ref={logoRef} className="mb-8 relative">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald to-emerald/50 flex items-center justify-center shadow-glow">
          <Shield className="w-10 h-10 text-void" />
        </div>
        <div className="absolute inset-0 w-20 h-20 rounded-2xl bg-emerald/30 blur-xl -z-10" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="w-full max-w-md relative z-10"
      >
        {/* Step Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-text-primary mb-2">
            {steps[currentStep].title}
          </h1>
          <p className="text-text-secondary">
            {steps[currentStep].subtitle}
          </p>
        </div>

        {/* Step Content */}
        {renderStepContent()}

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'w-6 bg-emerald'
                  : index < currentStep
                  ? 'bg-emerald/50'
                  : 'bg-white/[0.1]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
