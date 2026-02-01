import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type BillStatus = 'upcoming' | 'scheduled' | 'paid' | 'overdue';
export type ProtectionStatus = 'active' | 'paused' | 'action-required';

export interface Bill {
  id: string;
  name: string;
  category: string;
  amount: number;
  dueDate: string;
  status: BillStatus;
  autoPay: boolean;
  utr?: string;
  paidDate?: string;
}

export interface CreditCard {
  id: string;
  name: string;
  bank: string;
  lastFour: string;
  limit: number;
  balance: number;
  dueDate: string;
  interestRate: number;
}

export interface BankAccount {
  id: string;
  name: string;
  bank: string;
  lastFour: string;
  balance: number;
  type: 'savings' | 'current';
}

export interface SavingsBreakdown {
  interestAvoided: number;
  lateFeesPrevented: number;
  cashYield: number;
  optimizationBonus: number;
}

interface AppState {
  // Onboarding
  hasCompletedOnboarding: boolean;
  
  // Protection
  protectionStatus: ProtectionStatus;
  protectionEnabled: boolean;
  
  // User
  userName: string;
  userEmail: string;
  
  // Accounts
  bankAccounts: BankAccount[];
  creditCards: CreditCard[];
  
  // Bills
  bills: Bill[];
  
  // Guardrails
  minimumBalance: number;
  pauseThreshold: number;
  notifyThreshold: number;
  
  // Insights
  totalSaved: number;
  savingsBreakdown: SavingsBreakdown;
  streakMonths: number;
  creditScore: number;
  creditScoreChange: number;
  
  // Notifications
  notificationsEnabled: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  
  // Actions
  setHasCompletedOnboarding: (value: boolean) => void;
  setProtectionEnabled: (enabled: boolean) => void;
  setProtectionStatus: (status: ProtectionStatus) => void;
  setUserName: (name: string) => void;
  setUserEmail: (email: string) => void;
  addBankAccount: (account: BankAccount) => void;
  addCreditCard: (card: CreditCard) => void;
  addBill: (bill: Bill) => void;
  updateBillStatus: (id: string, status: BillStatus) => void;
  setMinimumBalance: (amount: number) => void;
  setPauseThreshold: (amount: number) => void;
  setNotifyThreshold: (amount: number) => void;
  updateTotalSaved: (amount: number) => void;
  updateSavingsBreakdown: (breakdown: Partial<SavingsBreakdown>) => void;
  incrementStreak: () => void;
  updateCreditScore: (score: number) => void;
  toggleNotification: (type: 'email' | 'push' | 'sms') => void;
  markBillAsPaid: (id: string, utr: string) => void;
}

const initialBills: Bill[] = [
  {
    id: '1',
    name: 'HDFC Home Loan',
    category: 'loan',
    amount: 24500,
    dueDate: '2025-02-15',
    status: 'scheduled',
    autoPay: true,
  },
  {
    id: '2',
    name: 'Airtel Postpaid',
    category: 'utility',
    amount: 1299,
    dueDate: '2025-02-12',
    status: 'scheduled',
    autoPay: true,
  },
  {
    id: '3',
    name: 'Amazon Prime',
    category: 'subscription',
    amount: 1499,
    dueDate: '2025-02-18',
    status: 'upcoming',
    autoPay: false,
  },
  {
    id: '4',
    name: 'Netflix',
    category: 'subscription',
    amount: 649,
    dueDate: '2025-02-20',
    status: 'upcoming',
    autoPay: true,
  },
  {
    id: '5',
    name: 'ICICI Credit Card',
    category: 'credit',
    amount: 18750,
    dueDate: '2025-01-28',
    status: 'paid',
    autoPay: true,
    utr: 'UTRIB789456123',
    paidDate: '2025-01-25',
  },
  {
    id: '6',
    name: 'Electricity Bill',
    category: 'utility',
    amount: 2340,
    dueDate: '2025-01-15',
    status: 'paid',
    autoPay: true,
    utr: 'UTRWB123789456',
    paidDate: '2025-01-12',
  },
];

const initialBankAccounts: BankAccount[] = [
  {
    id: '1',
    name: 'Primary Account',
    bank: 'HDFC Bank',
    lastFour: '4521',
    balance: 125000,
    type: 'savings',
  },
];

const initialCreditCards: CreditCard[] = [
  {
    id: '1',
    name: 'Millennia Card',
    bank: 'HDFC',
    lastFour: '8847',
    limit: 150000,
    balance: 45000,
    dueDate: '2025-02-18',
    interestRate: 42,
  },
  {
    id: '2',
    name: 'Amazon Pay',
    bank: 'ICICI',
    lastFour: '2234',
    limit: 80000,
    balance: 12400,
    dueDate: '2025-02-22',
    interestRate: 42,
  },
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Initial state
      hasCompletedOnboarding: false,
      protectionStatus: 'paused',
      protectionEnabled: false,
      userName: '',
      userEmail: '',
      bankAccounts: initialBankAccounts,
      creditCards: initialCreditCards,
      bills: initialBills,
      minimumBalance: 20000,
      pauseThreshold: 3,
      notifyThreshold: 10000,
      totalSaved: 14580,
      savingsBreakdown: {
        interestAvoided: 8240,
        lateFeesPrevented: 3000,
        cashYield: 2340,
        optimizationBonus: 1000,
      },
      streakMonths: 6,
      creditScore: 782,
      creditScoreChange: 12,
      notificationsEnabled: true,
      emailNotifications: true,
      pushNotifications: true,
      smsNotifications: false,

      // Actions
      setHasCompletedOnboarding: (value) => set({ hasCompletedOnboarding: value }),
      
      setProtectionEnabled: (enabled) => set({ 
        protectionEnabled: enabled,
        protectionStatus: enabled ? 'active' : 'paused'
      }),
      
      setProtectionStatus: (status) => set({ protectionStatus: status }),
      
      setUserName: (name) => set({ userName: name }),
      
      setUserEmail: (email) => set({ userEmail: email }),
      
      addBankAccount: (account) => set((state) => ({
        bankAccounts: [...state.bankAccounts, account]
      })),
      
      addCreditCard: (card) => set((state) => ({
        creditCards: [...state.creditCards, card]
      })),
      
      addBill: (bill) => set((state) => ({
        bills: [...state.bills, bill]
      })),
      
      updateBillStatus: (id, status) => set((state) => ({
        bills: state.bills.map((bill) =>
          bill.id === id ? { ...bill, status } : bill
        )
      })),
      
      setMinimumBalance: (amount) => set({ minimumBalance: amount }),
      
      setPauseThreshold: (amount) => set({ pauseThreshold: amount }),
      
      setNotifyThreshold: (amount) => set({ notifyThreshold: amount }),
      
      updateTotalSaved: (amount) => set({ totalSaved: amount }),
      
      updateSavingsBreakdown: (breakdown) => set((state) => ({
        savingsBreakdown: { ...state.savingsBreakdown, ...breakdown }
      })),
      
      incrementStreak: () => set((state) => ({
        streakMonths: state.streakMonths + 1
      })),
      
      updateCreditScore: (score) => set((state) => ({
        creditScore: score,
        creditScoreChange: score - state.creditScore
      })),
      
      toggleNotification: (type) => set((state) => {
        if (type === 'email') {
          return { emailNotifications: !state.emailNotifications };
        } else if (type === 'push') {
          return { pushNotifications: !state.pushNotifications };
        } else {
          return { smsNotifications: !state.smsNotifications };
        }
      }),
      
      markBillAsPaid: (id, utr) => set((state) => ({
        bills: state.bills.map((bill) =>
          bill.id === id
            ? { ...bill, status: 'paid', utr, paidDate: new Date().toISOString().split('T')[0] }
            : bill
        )
      })),
    }),
    {
      name: 'floxi-storage',
    }
  )
);
