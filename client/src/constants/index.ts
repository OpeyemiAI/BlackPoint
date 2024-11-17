import {
  CallIcon,
  FacebookIcon,
  InstagramIcon,
  MessageIcon,
  AddIcon,
  ChatIcon,
  HomeIcon,
  ProfileIcon,
  TradeIcon,
  OverviewIcon,
  UsersIcon,
  TradesIcon,
  CurrenciesIcon,
  PaymentIcon,
} from '@/assets/svg';

interface NavItem {
  icon?: React.ElementType;
  text: string;
  href: string;
}

interface HelpItem {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
}

interface PrivacyPolicyItem {
  title: string;
  content: string;
}

export const navItems: NavItem[] = [
  { icon: HomeIcon, text: 'Home', href: '/home' },
  { icon: TradeIcon, text: 'My Trades', href: '/dashboard' },
  { icon: AddIcon, text: 'Post', href: '/trades' },
  { icon: ChatIcon, text: 'Chats', href: '/chats' },
  { icon: ProfileIcon, text: 'Profile', href: '/profile' },
];

export const homeNavItems: NavItem[] = [
  { text: 'Home', href: '/' },
  { text: 'Marketplace', href: '/marketplace' },
  { text: 'About Us', href: '/about' },
  { text: 'Contact Us', href: '/contact' },
];

export const footerLinks = [
  { text: 'Home', href: '/' },
  { text: 'FAQ', href: '#faq' },
  { text: 'Join Us', href: '' },
  { text: 'About Us', href: '/about' },
  { text: 'Privacy Policy', href: '/legal' },
  { text: 'How it works', href: '#how-it-works' },
  { text: 'Contact Us', href: '/contact' },
  { text: 'Testimonies', href: '#testimonies' },
]

export const adminNavItems: NavItem[] = [
  { icon: OverviewIcon, text: 'Overview', href: '/admin' },
  { icon: UsersIcon, text: 'Users', href: '/admin/users' },
  { icon: TradesIcon, text: 'Trades', href: '/admin/trades' },
  { icon: CurrenciesIcon, text: 'Currencies', href: '/admin/currencies' },
  { icon: PaymentIcon, text: 'Payment History', href: '/admin/payments' },
  { icon: PaymentIcon, text: 'Reports', href: '/admin/reports' },
];

export const helpOptions: HelpItem[] = [
  {
    icon: CallIcon,
    title: '070022552528',
    description: 'Our call center is open to you 24/7',
    href: 'tel:+23470022552528',
  },
  {
    icon: MessageIcon,
    title: 'help@blackpoint.ng',
    description: 'Send us an email for any inquiry',
    href: 'mailto:help@blackpoint.ng',
  },
  {
    icon: FacebookIcon,
    title: 'blackpoint.ng',
    description: 'Follow us on Facebook',
    href: '#',
  },
  {
    icon: InstagramIcon,
    title: 'blackpoint.ng',
    description: 'Follow us on Instagram',
    href: '#',
  },
  {
    icon: MessageIcon,
    title: 'blackpoint.ng',
    description: 'Follow us on Twitter',
    href: '#',
  },
];

export const privacyPolicy: PrivacyPolicyItem[] = [
  {
    title: 'Privacy Policy',
    content:
      'Lorem ipsum dolor sit amet consectetur. Facilisi tortor magna mauris lectus dui pulvinar enim amet. Diam curabitur neque proin sed varius platea. Consectetur at amet facilisi sem rhoncus mi. Turpis non malesuada odio pulvinar et dolor. Gravida aliquet a magna montes risus at. Nisi pharetra condimentum praesent nunc sed. Cursus libero amet amet fames sodales faucibus. Pharetra id sed urna condimentum. Non mi netus venenatis sodales massa cursus tempus metus. Nibh neque viverra quam cursus aliquet. Pharetra at aliquam facilisis sit lectus vitae ullamcorper elit blandit. Sed amet et rutrum nulla aliquet ultricies. Euismod a urna nisl sit magnis vivamus sagittis vitae pretium. Enim amet eget ut eros placerat amet enim tristique. Suspendisse iaculis et orci nunc lorem malesuada tincidunt donec. Faucibus massa et risus amet facilisis tristique. Et accumsan eget at id mi placerat volutpat in tincidunt. Morbi platea cras ac aliquet nibh. Vulputate in vel scelerisque sollicitudin quis cursus phasellus sed donec.',
  },
  {
    title: 'Legal Duty',
    content:
      'Lorem ipsum dolor sit amet consectetur. Facilisi tortor magna mauris lectus dui pulvinar enim amet. Diam curabitur neque proin sed varius platea. Consectetur at amet facilisi sem rhoncus mi. Turpis non malesuada odio pulvinar et dolor. Gravida aliquet a magna montes risus at. Nisi pharetra condimentum praesent nunc sed. Cursus libero amet amet fames sodales faucibus. Pharetra id sed urna condimentum. Non mi netus venenatis sodales massa cursus tempus metus. Nibh neque viverra quam cursus aliquet. Pharetra at aliquam facilisis sit lectus vitae ullamcorper elit blandit. Sed amet et rutrum nulla aliquet ultricies. Euismod a urna nisl sit magnis vivamus sagittis vitae pretium. Enim amet eget ut eros placerat amet enim tristique. Suspendisse iaculis et orci nunc lorem malesuada tincidunt donec. Faucibus massa et risus amet facilisis tristique. Et accumsan eget at id mi placerat volutpat in tincidunt. Morbi platea cras ac aliquet nibh. Vulputate in vel scelerisque sollicitudin quis cursus phasellus sed donec.',
  },
  {
    title: 'Consent',
    content:
      'Lorem ipsum dolor sit amet consectetur. Facilisi tortor magna mauris lectus dui pulvinar enim amet. Diam curabitur neque proin sed varius platea. Consectetur at amet facilisi sem rhoncus mi. Turpis non malesuada odio pulvinar et dolor. Gravida aliquet a magna montes risus at. Nisi pharetra condimentum praesent nunc sed. Cursus libero amet amet fames sodales faucibus. Pharetra id sed urna condimentum. Non mi netus venenatis sodales massa cursus tempus metus. Nibh neque viverra quam cursus aliquet. Pharetra at aliquam facilisis sit lectus vitae ullamcorper elit blandit. Sed amet et rutrum nulla aliquet ultricies. Euismod a urna nisl sit magnis vivamus sagittis vitae pretium. Enim amet eget ut eros placerat amet enim tristique. Suspendisse iaculis et orci nunc lorem malesuada tincidunt donec. Faucibus massa et risus amet facilisis tristique. Et accumsan eget at id mi placerat volutpat in tincidunt. Morbi platea cras ac aliquet nibh. Vulputate in vel scelerisque sollicitudin quis cursus phasellus sed donec.',
  },
];

export const faqs: { id: number; question: string; answer: string; expanded: boolean }[] =
  [
    {
      id: 1,
      question: 'What is Black Point, and how does it work?',
      answer:
        'Black Point is a secure marketplace for buying and selling currency. It connects users who want to exchange currencies at competitive rates. Simply create an account, browse available offers, and start trading',
      expanded: false,
    },
    {
      id: 2,
      question: 'Is it safe to trade currency on Black Point?',
      answer:
        'Yes, Black Point prioritizes the security of all transactions. We use robust encryption and secure payment methods to protect user information and ensure a safe trading environment.',
      expanded: false,
    },
    {
      id: 3,

      question: 'Are there any fees for trading on Black Point?',
      answer:
        'Black Point applies monthly subscription fee, which helps maintain platform security and user support. You are required to pay a subscription fee before posting Ads after using your fee plan',
      expanded: false,
    },
    {
      id: 4,

      question: 'How do I get started with Black Point?',
      answer:
        'Getting started is easy! Create a free account, verify your email, and explore current buy/sell offers. Once verified, you can start trading on our marketplace instantly.',
      expanded: false,
    },
  ];
