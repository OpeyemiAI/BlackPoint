import { User } from '@/types';

export const user: User = {
  id: '1',
  name: 'Julius Adedamola',
  email: 'jadedamola@gmail.com',
  phone: '08131234567',
  profilePicture: 'https://randomuser.me/api/portraits/men/77.jpg',
  rating: 4,
  subscription: {
    type: 'monthly',
    active: true,
  },
};

const trader: User = {
  id: '1',
  name: 'Suniala John',
  email: 'johndoe@mail.com',
  phone: '08131234568',
  profilePicture: 'https://randomuser.me/api/portraits/men/26.jpg',
  rating: 3.5,
  subscription: {
    type: 'free trial',
    active: false,
  },
};

export const trades = [
  {
    id: '1',
    title: 'USD/NGN',
    posted_at: '20 mins ago',
    description:
      'Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus. Dolor sed rhoncus risus odio leo quis lobortis lacus. Nulla neque aliquam facilisis et eget mauris. Nunc egestas sagittis tempor purus nisl. Pharetra gravida risus.',
    rate: 'NGN 3,000/$',
    currency: 'USD/NGN',
    status: 'ongoing',
    views: '200',
    payment_mode: 'All payment mode',
    postedBy: user,
  },
  {
    id: '2',
    title: 'USD/NGN',
    posted_at: '38 mins ago',
    description: 'Trade 3 description',
    rate: 'NGN 1,760/$',
    currency: 'USD/NGN',
    status: 'ongoing',
    views: '200',
    payment_mode: 'Transfer mode',
    postedBy: trader,
  },
  {
    id: '3',
    title: 'USD/NGN',
    posted_at: '20 mins ago',
    description: 'Trade 3 description',
    rate: 'NGN 3,000/$',
    currency: 'USD/NGN',
    status: 'ongoing',
    views: '200',
    payment_mode: 'All payment mode',
    postedBy: user,
  },
];
