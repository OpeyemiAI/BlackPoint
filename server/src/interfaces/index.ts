import { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  isAdmin: boolean;
  phoneNumber: string;
  profilePicture: string;
  rating: number;
  isVerified: boolean;
  googleId?: string;
  isGoogleUser: boolean;
  status: 'active' | 'blocked' | 'restricted';
  subscription: Schema.Types.ObjectId;
  lastSeen: Date;
}

export interface IActivity extends Document {
  type: string;
  title: string;
  description: string;
  user: Schema.Types.ObjectId;
}

export interface IUserModel extends Model<IUser> {
  updateRating(userId: Schema.Types.ObjectId): Promise<void>;
}

export interface ITrade extends Document {
  title: string;
  description: string;
  posted_at: Date;
  status: string;
  minRate: string;
  trade_currency: string;
  maxRate: string;
  views: number;
  likesCount: number;
  paymentMode: string;
  paymentFrom: string;
  currencysell: string;
  currencybuy: string;
  postedBy: Partial<IUser>;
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

export interface ISubscription extends Document {
  user: Schema.Types.ObjectId;
  status: SUBSCRIPTION_STATUS;
  type: SUBSCRIPTION_TYPE;
  startDate: Date;
  endDate: Date;
  payment?: Schema.Types.ObjectId;
}

export interface IOTP extends Document {
  email: string;
  code: string;
  createdAt: Date;
}

export enum PAYMENT_STATUS {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
}

export interface IPayment extends Document {
  user: Schema.Types.ObjectId;
  amount: number;
  reference: string;
  status: PAYMENT_STATUS;
  paymentMethod: string;
  currency: string;
  transactionDate: Date;
  metadata?: any; // Extra metadata from paystack
}

export interface IPlan extends Document {
  name: string;
  amount: number;
  durationInMonths: number;
}

export interface IConversation extends Document {
  participants: Schema.Types.ObjectId[];
  messages: Schema.Types.ObjectId[];
  lastMessage: Schema.Types.ObjectId;
}

export interface IMessage extends Document {
  sender: Schema.Types.ObjectId;
  receiver: Schema.Types.ObjectId;
  content: string;
  timestamp: Date;
}

export interface IReports extends Document {
  reportedUser: Schema.Types.ObjectId;
  title: string;
  description: string;
  status: 'pending' | 'resolved' | 'dismissed';
  proof?: Express.Multer.File;
  postedBy: Schema.Types.ObjectId;
}

export enum NOTIFICATION_TYPE {
  TRADE = 'trade',
  MESSAGE = 'message',
  WARNING = 'warning',
  INFO = 'info',
}
export interface INotification extends Document {
  user: Schema.Types.ObjectId;
  title: string;
  type: NOTIFICATION_TYPE;
  message: string;
  isRead: boolean;
  date: Date;
}

export interface IRefreshToken extends Document {
  user: Schema.Types.ObjectId;
  token: string;
  expiryDate: Date;
}

export interface ICurrency extends Document {
  name: string;
  symbol: string;
  active: boolean;
  rate: number;
}

export interface IRating extends Document {
  user: Schema.Types.ObjectId;
  reviewer: Schema.Types.ObjectId;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface IUserInteraction extends Document {
  user: Schema.Types.ObjectId;
  trade: Schema.Types.ObjectId;
  action: string;
  ip: string;
  timestamp: Date;
}

export interface IBank extends Document {
  name: string;
  code: string;
}
