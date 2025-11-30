import { Transaction, Bill, ChartData } from '../types/types';

export const TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    name: 'Madelyn Franci',
    date: '22 Sep 2025',
    amount: 100.00,
    type: 'expense',
    category: 'Transfer',
    avatar: 'https://picsum.photos/seed/madelyn/100/100',
  },
  {
    id: '2',
    name: 'Mia Park',
    date: '08 Nov 2025',
    amount: 120.00,
    type: 'income',
    category: 'Transfer In',
    avatar: 'https://picsum.photos/seed/mia/100/100',
  },
  {
    id: '3',
    name: 'Netflix',
    date: '06 Nov 2025',
    amount: 13.99,
    type: 'expense',
    category: 'Subscription',
    avatar: 'https://picsum.photos/seed/netflix/100/100',
  },
  {
    id: '4',
    name: 'Amir Khan',
    date: '05 Nov 2025',
    amount: 50.00,
    type: 'expense',
    category: 'Food',
    avatar: 'https://picsum.photos/seed/amir/100/100',
  },
    {
    id: '5',
    name: 'Spotify',
    date: '01 Nov 2025',
    amount: 9.99,
    type: 'expense',
    category: 'Subscription',
    avatar: 'https://picsum.photos/seed/spotify/100/100',
  },
];

export const BILLS: Bill[] = [
  {
    id: 'b1',
    name: 'Phone Bill',
    dueDate: 'Sep 25',
    daysLeft: 3,
    amount: 2050.00,
    cardNumber: '2149',
    color: 'from-orange-200 to-rose-200',
  },
  {
    id: 'b2',
    name: 'Electric Bill',
    dueDate: 'Sep 30',
    daysLeft: 8,
    amount: 145.50,
    cardNumber: '8832',
    color: 'from-blue-200 to-cyan-200',
  }
];

export const STATS_DATA: ChartData[] = [
  { name: 'Income', value: 680, fill: '#10b981' }, // Emerald 500
  { name: 'Expense', value: 1120, fill: '#f43f5e' }, // Rose 500
];

export const EXPENSE_BREAKDOWN: ChartData[] = [
    { name: 'Shopping', value: 400, fill: '#818cf8' },
    { name: 'Food', value: 300, fill: '#fb7185' },
    { name: 'Bills', value: 300, fill: '#34d399' },
    { name: 'Transport', value: 120, fill: '#fbbf24' },
];
