import { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  phone: string;
  profilePicture: string;
  rating: number;
  isVerified: boolean;
  googleId: string;
  isGoogleUser: boolean;
  subscription: Schema;
}

export interface ITrade extends Document {
  title: string;
  description: string;
  posted_at: string;
  status: string;
  rate: string;
  views: string;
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
