import { Home, Receipt, CreditCard, TrendingUp, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Tab = 'home' | 'bills' | 'credit' | 'insights' | 'settings';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs = [
  { id: 'home' as Tab, label: 'Home', icon: Home },
  { id: 'bills' as Tab, label: 'Bills', icon: Receipt },
  { id: 'credit' as Tab, label: 'Credit', icon: CreditCard },
  { id: 'insights' as Tab, label: 'Insights', icon: TrendingUp },
  { id: 'settings' as Tab, label: 'Settings', icon: Settings },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div className="glass-strong border-t border-white/[0.06]">
        <div className="flex items-center justify-around px-2 py-2 max-w-lg mx-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 btn-press',
                  isActive
                    ? 'text-emerald'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                <div
                  className={cn(
                    'relative p-2 rounded-xl transition-all duration-200',
                    isActive && 'bg-emerald-dim'
                  )}
                >
                  <Icon
                    className={cn(
                      'w-5 h-5 transition-all duration-200',
                      isActive && 'stroke-[2.5px]'
                    )}
                  />
                  {isActive && (
                    <div className="absolute inset-0 rounded-xl bg-emerald/20 animate-pulse-glow" />
                  )}
                </div>
                <span
                  className={cn(
                    'text-[10px] font-medium transition-colors duration-200',
                    isActive ? 'text-emerald' : 'text-text-secondary'
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
