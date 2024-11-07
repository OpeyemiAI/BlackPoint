import {
  Notification,
  SUBSCRIPTION_STATUS,
  SUBSCRIPTION_TYPE,
  User,
  NOTIFICATION_TYPE,
  Subscription,
} from '@/types';

export const trader: User = {
  _id: '1',
  firstName: 'Julius',
  lastName: 'Adedamola',
  email: 'jadedamola@gmail.com',
  phoneNumber: '08131234567',
  isVerified: true,
  profilePicture: 'https://randomuser.me/api/portraits/men/77.jpg',
  rating: 4,
  phone: '',
  subscription: {} as Subscription,
  status: 'active',
  isGoogleUser: false,
  createdAt: '',
  updatedAt: '',
  isAdmin: false,
  lastSeen: '',
};

const mockSubscription = {
  _id: '1',
  user: trader,
  type: SUBSCRIPTION_TYPE.TRIAL,
  status: SUBSCRIPTION_STATUS.ACTIVE,
  startDate: new Date(),
  endDate: new Date(),
};

export const user: User = {
  _id: '2',
  firstName: 'Julius',
  lastName: 'Adedamola',
  email: 'jadedamola@gmail.com',
  phoneNumber: '08131234567',
  isVerified: true,
  profilePicture: 'https://randomuser.me/api/portraits/men/77.jpg',
  rating: 4,
  phone: '',
  subscription: mockSubscription,
  status: 'active',
  isGoogleUser: false,
  createdAt: '',
  updatedAt: '',
  isAdmin: false,
  lastSeen: '',
};

export const trades = [
  {
    _id: '1',
    title: 'USD/NGN',
    posted_at: '2023-10-12T16:51:57.257Z',
    description:
      'Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus. Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus.',
    rate: 'NGN 3,000/$',
    currency: 'USD/NGN',
    status: 'ongoing',
    views: '200',
    paymentMode: 'All payment mode',
    postedBy: user,
  },
  {
    _id: '2',
    title: 'USD/NGN',
    posted_at: '2024-10-12T16:41:57.257Z',
    description: 'Trade 3 description',
    rate: 'NGN 1,760/$',
    currency: 'USD/NGN',
    status: 'ongoing',
    views: '200',
    paymentMode: 'Transfer mode',
    postedBy: trader,
  },
  {
    _id: '3',
    title: 'USD/NGN',
    posted_at: '2024-10-12T16:21:57.257Z',
    description: 'Trade 3 description',
    rate: 'NGN 3,000/$',
    currency: 'USD/NGN',
    status: 'ongoing',
    views: '200',
    paymentMode: 'All payment mode',
    postedBy: user,
  },
];

export const notifications: Notification[] = [
  {
    _id: '1',
    title: 'Restriction',
    message:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tristique ex vel neque bibendum, id ultricies neque finibus.',
    date: 'Sep 21, 2024 | 12:34',
    isRead: false,
    type: NOTIFICATION_TYPE.INFO,
  },
];
