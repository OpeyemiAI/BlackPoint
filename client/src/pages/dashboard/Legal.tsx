import Faq from '@/components/main/Main/Faq';

const Legal = () => {
  const data = [
    {
      title: 'Privacy Policy',
      content:
        'At Blackpoint, we respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, and protect your information. (1). Introduction Blackpoint is a decentralized peer-to-peer (P2P) marketplace that enables users to buy and sell various assets. We are committed to transparency and fairness in our handling of user data., (2) Types of Data We Collect. We collect the following types of data: Registration Data: When you sign up for a Blackpoint account, we collect your email address, full names, phone number, and password. Profile Data: You may choose to provide additional information, such as your location, and profile picture., Transaction Data: We collect data related to your transactions, including the type of asset, amount, and counterparty., Chat Messages: We store chat messages exchanged between you and other users., Device and Browser Data: We collect data about your device and browser, including IP address, operating system, and browser type., (3) How We Use Your Data, We use your data to: - Provide and Improve Our Services: We use your data to facilitate transactions, provide customer support, and improve our platform.Enhance Security: We use your data to detect and prevent fraudulent activity. Communicate with You: We use your email address to send you updates, notifications, and promotional materials. (4) Data Protection and Security Data Protection and Security, Encryption: We encrypt sensitive data, such as passwords and chat messages., Access Controls: We restrict access to your data to authorized personnel., Data Backup: We regularly back up your data to prevent loss. (6) Your Rights, You have the following rights:, Access: You may request access to your personal data., Correction: You may request correction of inaccurate personal data., Erasure: You may request erasure of your personal data., Restriction: You may request restriction of our processing of your personal data., (7)Restriction: You may request restriction of our processing of your personal data. (8)Changes to This Policy: We may update this policy from time to time. We will notify you of any significant changes. By using our platform, you consent to our collection, use, and protection of your data as described in this policy. Last updated: [05-01-2025]',
    },
    {
      title: 'Terms and Conditions',
      content:
        'Blackpoint is a decentralized peer-to-peer (P2P) marketplace (the "Platform") that allows users to buy and sell fiat currencies, cryptocurrencies, digital assets, virtual goods, and more., These Terms and Conditions ("Terms") govern your use of the Platform, (1). Eligibility, To use the Platform, you must be at least 18 years old and have the capacity to enter into a binding agreement., Account Registration: 3.1 To access the Platform, you must create an account by providing accurate and complete information., (4)User Conduct: 4.1 You agree to use the Platform only for lawful purposes and in accordance with these Terms. (5). Transactions: 5.1 All transactions are conducted directly between buyers and sellers.5.2 Blackpoint does not act as an intermediary or provide any guarantees. (6) Payment and Escrow: 6.1 Users can arrange online escrow or in-person meetings for secure transactions., (7).Fees: 7.1 Blackpoint does not charge transaction fees., Intellectual Property: 8.1 All intellectual property rights in the Platform belong to Blackpoint., (9)Disclaimers and Limitations: 9.1 Blackpoint disclaims all warranties and liabilities., (10)Indemnification: 10.1 You agree to indemnify Blackpoint against all claims and damages., (11).Termination: 11.1 Blackpoint may terminate or suspend your account at any time., (12)Governing Law:12.1 These Terms are governed by and construed in accordance with governing law., (13)Changes to Terms:13.1 Blackpoint may update these Terms at any time., (14)Contact Us: 14.1 If you have any questions, please contact us at Blackpoint@blackpoint.market., By using the Platform, you acknowledge that you have read, understood, and agree to be bound by these Terms.',
    },
    // {
    //   title: 'Consent',
    //   content:
    //     '  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum dignissimos             autem accusantium maxime consequuntur odio inventore dolore vero atque. Quam perferendis ullam blanditiis illo animi, incidunt voluptate sunt similique explicabo nemo officiis aspernatur modi repudiandae vitae dolores perspiciatis cum exercitationem atque vel delectus quia ipsum? Beatae modi ullam perspiciatis suscipit?',
    // },
  ];
  return (
    <div className="mt-12">
      <h1 className="text-center text-3xl font-semibold text-primary-foreground md:text-5xl">
        Legal and Privacy Policy
      </h1>

      <section className="mx-auto mt-12 flex flex-col gap-3 px-4 sm:w-2/3 md:px-0">
        {data.map((item) => (
          <div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-4 text-sm text-accent">{item.content}</p>
          </div>
        ))}
      </section>

      <Faq />
    </div>
  );
};

export default Legal;
