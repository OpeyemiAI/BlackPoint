import { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  phone: string;
  profilePicture: string;
  rating: number;
  isVerified: boolean;
  googleId: string;
  isGoogleUser: boolean;
  status: 'active' | 'blocked' | 'restricted';
  subscription: Schema.Types.ObjectId;
}

export interface ITrade extends Document {
  title: string;
  description: string;
  posted_at: Date;
  status: string;
  rate: string;
  views: number;
  paymentMode: string;
  currency: string;
  postedBy: Partial<IUser>;
}

export interface ISubscription extends Document {
  type: string;
  active: boolean;
  startedAt: string;
  endsAt: string;
}

export interface ICurrency extends Document {
  name: string;
  symbol: string;
  active: boolean;
  rate: number;
}

export interface IReports extends Document {
  title: string;
  description: string;
  proof?: string;
  postedBy: Schema.Types.ObjectId;
}

export interface IPayment extends Document {
  amount: number;
  method: string;
  status: string;
  transaction_id: string;
  user: Schema.Types.ObjectId;
}
