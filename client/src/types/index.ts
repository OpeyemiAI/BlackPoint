export interface User {
  _id: string;
  firstName: string;
  lastName: string;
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
