export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePicture: string;
  isVerified: boolean;
  phoneNumber: string;
  rating: number;
  subscription: {
    type: string;
    active: boolean;
  };
}

export interface Trade {
  _id: string;
  title: string;
  description: string;
  posted_at: string;
  status: string;
  rate: string;
  views: string;
  paymentMode: string;
  currency: string;
  postedBy: Partial<User>;
}

export enum SUBSCRIPTION_TYPE {
  TRIAL = 'trial',
  PAID = 'paid',
}