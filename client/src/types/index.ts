export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profilePicture: string;
  phoneNumber: string;
  country: string;
  isAdmin: boolean;
  isVerified: boolean;
  rating: number;
  subscription: Subscription;
  status: 'active' | 'blocked' | 'restricted';
  isGoogleUser: boolean;
  lastSeen: string;
  createdAt: string;
  updatedAt: string;
}

export interface Trade {
  _id: string;
  title: string;
  description: string;
  posted_at: string;
  createdAt: string;
  trade_currency: string;
  status: string;
  minRate: string;
  maxRate: string;
  views: string;
  paymentMode: string[] | string;
  paymentFrom: string[] | string;
  currencysell: string;
  currencybuy: string;
  postedBy: User;
}

export interface Subscription {
  _id: string;
  user: User;
  status: SUBSCRIPTION_STATUS;
  type: SUBSCRIPTION_TYPE;
  startDate: Date;
  endDate: Date;
  payment?: [];
}

export enum SUBSCRIPTION_TYPE {
  TRIAL = 'trial',
  PAID = 'paid',
}

export enum SUBSCRIPTION_STATUS {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  CANCELLED = 'cancelled',
}

export interface Message {
  _id: string;
  sender: string;
  receiver: string;
  content: string;
  timestamp: string;
}

export interface Conversation {
  _id: string;
  participants: User[];
  messages: Message[];
  lastMessage: Message;
}

export interface Currency {
  _id: string;
  name: string;
  symbol: string;
  active: boolean;
}

export enum NOTIFICATION_TYPE {
  TRADE = 'trade',
  MESSAGE = 'message',
  WARNING = 'warning',
  INFO = 'info',
}

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: NOTIFICATION_TYPE;
  isRead: boolean;
  date: string;
}

export interface Plan {
  _id: string;
  name: string;
  amount: number;
  durationInMonths: number;
}
export interface Payment {
  _id: string;
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    profilePicture: string;
    rating: number;
    isVerified: boolean;
    status: 'active' | 'blocked' | 'restricted';
    isGoogleUser: boolean;
    createdAt: string;
    updatedAt: string;
  };
  status: string;
  paymentMethod: string;
  currency: string;
  transactionDate: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata: any;
  reference: string;
  amount: number;
}

export interface Report {
  _id: string;
  title: string;
  description: string;
  proof: string[];
  status: 'pending' | 'resolved' | 'dismissed';
  postedBy: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    profilePicture: string;
    phoneNumber: string;
    rating: number;
    isVerified: boolean;
    status: 'active' | 'blocked' | 'restricted';
    isGoogleUser: boolean;
    createdAt: string;
    updatedAt: string;
  };
  reportedUser: User;
  createdAt: string;
  updatedAt: string;
}
