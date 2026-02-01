import { useState, useEffect } from 'react';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { HomeScreen } from './screens/HomeScreen';
import { BillsScreen } from './screens/BillsScreen';
import { CreditScreen } from './screens/CreditScreen';
import { InsightsScreen } from './screens/InsightsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { BottomNav, type Tab } from './components/BottomNav';
import { useAppStore } from './store/appStore';
import { Toaster } from '@/components/ui/sonner';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isLoading, setIsLoading] = useState(true);

  const { hasCompletedOnboarding, setHasCompletedOnboarding } = useAppStore();

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleOnboardingComplete = () => {
    setHasCompletedOnboarding(true);
  };

  const handleNavigate = (tab: string) => {
    if (tab === 'bills') setActiveTab('bills');
    if (tab === 'credit') setActiveTab('credit');
    if (tab === 'insights') setActiveTab('insights');
  };

  const renderScreen = () => {
    if (!hasCompletedOnboarding) {
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;
    }

    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'bills':
        return <BillsScreen />;
      case 'credit':
        return <CreditScreen />;
      case 'insights':
        return <InsightsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  // Loading Screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-void flex flex-col items-center justify-center">
        {/* Animated Logo */}
        <div className="relative">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald to-emerald/50 flex items-center justify-center animate-pulse">
            <svg
              className="w-12 h-12 text-void"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div className="absolute inset-0 w-24 h-24 rounded-2xl bg-emerald/30 blur-xl -z-10 animate-pulse" />
        </div>

        <h1 className="mt-8 text-2xl font-bold text-text-primary">FloXi</h1>
        <p className="mt-2 text-sm text-text-secondary">Your Personal Treasury Agent</p>

        {/* Loading Bar */}
        <div className="mt-8 w-48 h-1 bg-white/[0.06] rounded-full overflow-hidden">
          <div className="h-full bg-emerald rounded-full animate-[loading_1.5s_ease-in-out_infinite]" />
        </div>

        <style>{`
          @keyframes loading {
            0% { width: 0%; margin-left: 0%; }
            50% { width: 100%; margin-left: 0%; }
            100% { width: 0%; margin-left: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void">
      {/* Main Content */}
      <main className="transition-opacity duration-300">
        {renderScreen()}
      </main>

      {/* Bottom Navigation (only show after onboarding) */}
      {hasCompletedOnboarding && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}

      {/* Toast Notifications */}
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#1A1D24',
            border: '1px solid rgba(255,255,255,0.06)',
            color: '#FFFFFF',
          },
        }}
      />
    </div>
  );
}

export default App;
