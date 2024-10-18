import { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  phoneNumber: string;
  profilePicture: string;
  rating: number;
  isVerified: boolean;
  googleId: string;
  isGoogleUser: boolean;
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

export interface IOTP extends Document {
  email: string;
  code: string;
  createdAt: Date;
}