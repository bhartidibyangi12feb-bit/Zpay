
export type Screen = 'home' | 'scan' | 'pay' | 'success' | 'history' | 'profile';

export interface Transaction {
  id: string;
  type: 'send' | 'receive';
  name: string;
  amount: number;
  date: string;
  status: 'success' | 'pending' | 'failed';
  avatar?: string;
}

export interface UserProfile {
  name: string;
  upiId: string;
  balance: number;
  phone: string;
}
