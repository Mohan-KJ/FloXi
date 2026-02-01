import { useState, useEffect, useRef } from 'react';
import { Search, Filter, Calendar } from 'lucide-react';
import { BillCard } from '@/components/BillCard';
import { ReceiptModal } from '@/components/ReceiptModal';
import { useAppStore, type Bill } from '@/store/appStore';
import { cn } from '@/lib/utils';
import { gsap } from 'gsap';

type TabType = 'upcoming' | 'paid' | 'all';

const tabs = [
  { id: 'upcoming' as TabType, label: 'Upcoming' },
  { id: 'paid' as TabType, label: 'Paid' },
  { id: 'all' as TabType, label: 'All' },
];

export function BillsScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const tabsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const { bills, markBillAsPaid } = useAppStore();

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }
      );
    }
  }, [activeTab]);

  const filteredBills = bills.filter((bill) => {
    // Filter by tab
    if (activeTab === 'upcoming') {
      return bill.status === 'upcoming' || bill.status === 'scheduled';
    } else if (activeTab === 'paid') {
      return bill.status === 'paid';
    }
    // 'all' shows everything

    // Filter by search
    if (searchQuery) {
      return bill.name.toLowerCase().includes(searchQuery.toLowerCase());
    }

    return true;
  });

  const handleViewReceipt = (bill: Bill) => {
    setSelectedBill(bill);
    setIsReceiptOpen(true);
  };

  const handlePayNow = (bill: Bill) => {
    // Simulate payment
    markBillAsPaid(bill.id, `UTR${Date.now()}`);
  };

  const upcomingAmount = bills
    .filter((b) => b.status === 'upcoming' || b.status === 'scheduled')
    .reduce((sum, b) => sum + b.amount, 0);

  const paidAmount = bills
    .filter((b) => b.status === 'paid')
    .reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="min-h-screen bg-void pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 glass-strong border-b border-white/[0.06] safe-top">
        <div className="px-5 py-4 max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-text-primary">Bills</h1>
              <p className="text-sm text-text-secondary">
                {activeTab === 'upcoming' && `₹${upcomingAmount.toLocaleString('en-IN')} due`}
                {activeTab === 'paid' && `₹${paidAmount.toLocaleString('en-IN')} paid`}
                {activeTab === 'all' && `${bills.length} total bills`}
              </p>
            </div>
            <button className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.08] transition-colors btn-press">
              <Filter className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
            <input
              type="text"
              placeholder="Search bills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-white/[0.04] border border-white/[0.06] rounded-xl text-text-primary placeholder:text-text-tertiary focus:border-emerald focus:ring-2 focus:ring-emerald/20 transition-all"
            />
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div ref={tabsRef} className="sticky top-[88px] z-30 bg-void/95 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="flex px-5 max-w-lg mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex-1 py-4 text-sm font-medium transition-colors relative',
                activeTab === tab.id ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="px-5 py-6 max-w-lg mx-auto">
        <div ref={contentRef} className="space-y-4">
          {filteredBills.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-text-tertiary" />
              </div>
              <p className="text-text-secondary mb-1">No bills found</p>
              <p className="text-sm text-text-tertiary">
                {searchQuery ? 'Try a different search' : 'You have no bills in this category'}
              </p>
            </div>
          ) : (
            filteredBills.map((bill) => (
              <BillCard
                key={bill.id}
                bill={bill}
                onViewReceipt={handleViewReceipt}
                onPayNow={handlePayNow}
              />
            ))
          )}
        </div>
      </main>

      {/* Receipt Modal */}
      <ReceiptModal
        bill={selectedBill}
        isOpen={isReceiptOpen}
        onClose={() => {
          setIsReceiptOpen(false);
          setSelectedBill(null);
        }}
      />
    </div>
  );
}
