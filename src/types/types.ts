export interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: number;
  type: 'expense' | 'income';
  category: string;
  avatar: string;
}

export interface Bill {
  id: string;
  name: string;
  dueDate: string;
  daysLeft: number;
  amount: number;
  cardNumber: string;
  color: string;
}

export interface ChartData {
  name: string;
  value: number;
  fill: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isTyping?: boolean;
}
