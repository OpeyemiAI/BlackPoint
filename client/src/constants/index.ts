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

export const adminNavItems: NavItem[] = [
  { icon: OverviewIcon, text: 'Overview', href: '/admin/overview' },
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

export const faq: { id: number; question: string; answer: string; expanded: boolean }[] =
  [
    {
      id: 1,
      question: 'Is there a free plan available?',
      answer:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
      expanded: true,
    },
    {
      id: 2,
      question: 'Is there a free plan available?',
      answer:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
      expanded: false,
    },
    {
      id: 3,

      question: 'Is there a free plan available?',
      answer:
        'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
      expanded: false,
    },
  ];
