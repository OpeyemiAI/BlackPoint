export interface User {
  id: string;
  name: string;
  email: string;
  profilePicture: string;
  phone: string;
  rating: number;
  subscription: {
    type: string;
    active: boolean;
  };
}

export interface Trade {
  id: string;
  title: string;
  description: string;
  posted_at: string;
  status: string;
  rate: string;
  views: string;
  payment_mode: string;
  currency: string;
  postedBy: Partial<User>;
}
