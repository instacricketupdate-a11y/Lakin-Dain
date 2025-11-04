
export enum TransactionType {
  ONLINE = 'Online',
  OFFLINE = 'Offline',
  PURCHASE = 'Purchase',
  SALE = 'Sale',
}

export enum TransactionStatus {
  PENDING = 'Pending',
  SETTLED = 'Settled',
}

export enum TransactionDirection {
  SENT = 'Sent', // I sent money to a friend
  RECEIVED = 'Received', // I received money from a friend
}

export interface Proof {
  url: string;
  transactionDate: string;
  amount: number;
}

export interface Transaction {
  id: string;
  friendId: string;
  amount: number;
  date: string;
  type: TransactionType;
  direction: TransactionDirection;
  description: string;
  proofUrls: string[];
  status: TransactionStatus;
}

export interface Friend {
  id: string;
  name: string;
  avatarUrl: string;
  phone: string;
  totalSentToFriend: number;
  totalReceivedFromFriend: number;
  outstandingBalance: number; // Positive if they owe me, negative if I owe them
}
