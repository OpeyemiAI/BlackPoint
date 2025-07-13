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

// interface PrivacyPolicyItem {
//   title: string;
//   content: string;
// }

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
  { text: 'Facebook', href: 'https://www.facebook.com/share/15sxp5Fz2F/' },
  { text: 'About Us', href: '/about' },
  { text: 'Telegram', href: 'https://t.me/blackpointmarket' },
  { text: 'Privacy Policy', href: '/legal' },
  { text: 'Twitter', href: 'https://x.com/BlackpointMarkt?t=5AT8KOc2fVDK3wZkpEd9Uw&s=09' },
  { text: 'Contact Us', href: '/contact' },
  // { text: 'Testimonies', href: '#testimonies' },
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
    title: 'Telegram',
    description: 'Chat us on Telegram',
    href: 'https://t.me/blackpointmarket',
  },
  {
    icon: MessageIcon,
    title: 'Blackpoint@blackpoint.market.',
    description: 'Send us an email for any inquiry',
    href: 'mailto:Blackpoint@blackpoint.market.',
  },
  {
    icon: FacebookIcon,
    title: 'facebook',
    description: 'Follow us on Facebook',
    href: 'https://www.facebook.com/share/15sxp5Fz2F/',
  },
  {
    icon: InstagramIcon,
    title: 'Blackpoint@blackpoint.market.',
    description: 'Follow us on Instagram',
    href: '#',
  },
  {
    icon: MessageIcon,
    title: 'Twitter',
    description: 'Follow us on Twitter',
    href: 'https://x.com/BlackpointMarkt?t=5AT8KOc2fVDK3wZkpEd9Uw&s=09',
  },
];

// export const privacyPolicy: PrivacyPolicyItem[] = [
//   {
//     title: 'Privacy Policy',
//     content:
//       'At Blackpoint, we respect your privacy and are committed to protecting your personal data.\n\nThis privacy policy explains how we collect, use, and protect your information.\n\n(1). Introduction\nBlackpoint is a decentralized peer-to-peer (P2P) marketplace that enables users to buy and sell various assets.\n\nWe are committed to transparency and fairness in our handling of user data., (2) Types of Data We Collect. We collect the following types of data: Registration Data: When you sign up for a Blackpoint account, we collect your email address, full names, phone number, and password. Profile Data: You may choose to provide additional information, such as your location, and profile picture., Transaction Data: We collect data related to your transactions, including the type of asset, amount, and counterparty., Chat Messages: We store chat messages exchanged between you and other users.,  Device and Browser Data: We collect data about your device and browser, including IP address, operating system, and browser type.,  (3) How We Use Your Data,  We use your data to: - Provide and Improve Our Services: We use your data to facilitate transactions, provide customer support, and improve our platform.Enhance Security: We use your data to detect and prevent fraudulent activity. Communicate with You: We use your email address to send you updates, notifications, and promotional materials. (4) Data Protection and Security Data Protection and Security, Encryption: We encrypt sensitive data, such as passwords and chat messages., Access Controls: We restrict access to your data to authorized personnel., Data Backup: We regularly back up your data to prevent loss. (6) Your Rights, You have the following rights:, Access: You may request access to your personal data., Correction: You may request correction of inaccurate personal data., Erasure: You may request erasure of your personal data., Restriction: You may request restriction of our processing of your personal data., (7)Restriction: You may request restriction of our processing of your personal data. (8)Changes to This Policy: We may update this policy from time to time. We will notify you of any significant changes.  By using our platform, you consent to our collection, use, and protection of your data as described in this policy. Last updated: [05-01-2025]  ',
//   },
//   {
//     title: 'Terms and Conditions',
//     content:
//       'Blackpoint is a decentralized peer-to-peer (P2P) marketplace (the "Platform") that allows users to buy and sell fiat currencies, cryptocurrencies, digital assets, virtual goods, and more., These Terms and Conditions ("Terms") govern your use of the Platform, (1). Eligibility, To use the Platform, you must be at least 18 years old and have the capacity to enter into a binding agreement., Account Registration:  3.1 To access the Platform, you must create an account by providing accurate and complete information., (4)User Conduct: 4.1 You agree to use the Platform only for lawful purposes and in accordance with these Terms.  (5). Transactions: 5.1 All transactions are conducted directly between buyers and sellers.5.2 Blackpoint does not act as an intermediary or provide any guarantees.  (6) Payment and Escrow: 6.1 Users can arrange online escrow or in-person meetings for secure transactions., (7).Fees: 7.1 Blackpoint does not charge transaction fees., Intellectual Property: 8.1 All intellectual property rights in the Platform belong to Blackpoint., (9)Disclaimers and Limitations: 9.1 Blackpoint disclaims all warranties and liabilities., (10)Indemnification: 10.1 You agree to indemnify Blackpoint against all claims and damages., (11).Termination: 11.1 Blackpoint may terminate or suspend your account at any time., (12)Governing Law:12.1 These Terms are governed by and construed in accordance with governing law., (13)Changes to Terms:13.1 Blackpoint may update these Terms at any time., (14)Contact Us: 14.1 If you have any questions, please contact us at Blackpoint@blackpoint.market.,     By using the Platform, you acknowledge that you have read, understood, and agree to be bound by these Terms.          ',
//   },
//   // {
//   //   title: 'Consent',
//   //   content:
//   //     'Lorem ipsum dolor sit amet consectetur. Facilisi tortor magna mauris lectus dui pulvinar enim amet. Diam curabitur neque proin sed varius platea. Consectetur at amet facilisi sem rhoncus mi. Turpis non malesuada odio pulvinar et dolor. Gravida aliquet a magna montes risus at. Nisi pharetra condimentum praesent nunc sed. Cursus libero amet amet fames sodales faucibus. Pharetra id sed urna condimentum. Non mi netus venenatis sodales massa cursus tempus metus. Nibh neque viverra quam cursus aliquet. Pharetra at aliquam facilisis sit lectus vitae ullamcorper elit blandit. Sed amet et rutrum nulla aliquet ultricies. Euismod a urna nisl sit magnis vivamus sagittis vitae pretium. Enim amet eget ut eros placerat amet enim tristique. Suspendisse iaculis et orci nunc lorem malesuada tincidunt donec. Faucibus massa et risus amet facilisis tristique. Et accumsan eget at id mi placerat volutpat in tincidunt. Morbi platea cras ac aliquet nibh. Vulputate in vel scelerisque sollicitudin quis cursus phasellus sed donec.',
//   // },
// ];

export const faqs: { id: number; question: string; answer: string; expanded: boolean }[] =
  [
    {
      id: 1,
      question: 'What is Black Point',
      answer:
        'Blackpoint is a decentralized peer-to-peer (P2P) marketplace for buying and selling fiat currencies, cryptocurrencies, digital assets, virtual goods, and more.',
      expanded: false,
    },
    {
      id: 2,
      question: 'How does Blackpoint work?',
      answer:
        'Blackpoint connects buyers and sellers directly, eliminating intermediaries. Users can sign up, search for currencies, post ads, and trade at competitive rates.',
      expanded: false,
    },
    {
      id: 3,

      question: 'Is Blackpoint secure?',
      answer:
        'Yes, Blackpoint prioritizes security. We use encryption, access controls, and data backup to protect user data.',
      expanded: false,
    },
    {
      id: 4,

      question: 'How do I create an account?',
      answer:
        'Sign up on our website with your full name, phone number, email address and password.',
      expanded: false,
    },

    {
      id: 5,

      question: 'I forgot my password. What do I do?',
      answer:
        'Click "Forgot Password" and follow the instructions to reset your password.',
      expanded: false,
    },
    // {
    //   id: 6,

    //   question: 'How do I find a seller/buyer?',
    //   answer:
    //     'Search for your preferred currency on our platform and browse available ads.',
    //   expanded: false,
    // },

    // {
    //   id: 8,

    //   question: 'How do I negotiate a trade?',
    //   answer:
    //     'Exchange chat messages with the counterparty to agree on terms.',
    //   expanded: false,
    // },
    // {
    //   id: 9,

    //   question: 'Are there any transaction fees?',
    //   answer:
    //     'No, Blackpoint does not charge transaction fees.',
    //   expanded: false,
    // },

    // {
    //   id: 10,

    //   question: 'How do I ensure a secure transaction?',
    //   answer:
    //     'Use our online escrow service or schedule an in-person meeting with the vendor.',
    //   expanded: false,
    // },

    // {
    //   id: 11,

    //   question: 'How do I contact support?',
    //   answer:
    //     'Email us at Blackpoint@blackpoint.market.',
    //   expanded: false,
    // },
    {
      id: 12,

      question: 'What are the support hours?',
      answer:
        'Our support team is available 24h/7.',
      expanded: false,
    },
    // {
    //   id: 13,

    //   question: 'Is Blackpoint available worldwide?',
    //   answer:
    //     'Yes, Blackpoint is accessible globally',
    //   expanded: false,
    // },
    // {
    //   id: 14,

    //   question: 'Why choose Blackpoint over other marketplaces?',
    //   answer:
    //     'Decentralized, Flexible, Secure, User-Friendly ',
    //   expanded: false,
    // },
    // {
    //   id: 15,

    //   question: 'Do I need a middleman to trade on Blackpoint?',
    //   answer:
    //     'No, Blackpoint is a decentralized platform. Transactions occur directly between buyers and sellers, eliminating the need for intermediaries',
    //   expanded: false,
    // },
    // {
    //   id: 16,

    //   question: 'What can I trade on Blackpoint?',
    //   answer:
    //     'Fiat currencies (e.g., USD, EUR, GBP), Cryptocurrencies (e.g., Bitcoin, Ethereum), Digital assets, Virtual goods, And more! ',
    //   expanded: false,
    // },
    // {
    //   id: 17,

    //   question: 'Who can use Blackpoint?',
    //   answer:
    //     'Blackpoint is open to anyone looking to buy or sell fiat currencies, cryptocurrencies, digital assets, or virtual goods in a secure and decentralized environment.',
    //   expanded: false,
    // },
  ];
