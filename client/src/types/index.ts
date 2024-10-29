export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  profilePicture: string;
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

export interface Payment {
  _id: string;
}

export interface Report {
  _id: string;
  title: string;
  description: string;
  proof: string;
  postedBy: {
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
  createdAt: string;
  updatedAt: string;
}
