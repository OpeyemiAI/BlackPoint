export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  profilePicture: string;
  isVerified: boolean;
  phoneNumber: string;
  rating: number;
  isVerified: boolean;
  status: 'active' | 'blocked' | 'restricted';
  isGoogleUser: boolean;
  createdAt: string;
  updatedAt: string;
  subscription: {
    _id: string;
    type: string;
    active: true;
    startedAt: string;
    endsAt: string;
    createdAt: string;
    updatedAt: string;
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

export interface Currency {
  _id: string;
  name: string;
  symbol: string;
  active: boolean;
  rate: number;
}
