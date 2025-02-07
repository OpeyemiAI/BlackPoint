import Faq from '@/components/main/Main/Faq';
import HowItWorks from '@/components/main/Main/How-it-works';

const About = () => {
  return (
    <div>
      <header className="mx-auto mb-24 mt-12 flex w-4/5 flex-col items-center justify-center gap-2 md:max-w-[700px]">
        <h1 className="text-center text-4xl font-semibold">
          <span className="text-primary">Blackpoint</span> is an online marketplace that connects individuals and businesses, enabling decentralized peer-to-peer (P2P) exchanges
        </h1>
        <p className="w-4/5 text-center text-sm text-accent-foreground">
        It offers a secure, efficient, and cost-effective platform, revolutionizing P2P trading with a modern approach."{' '}
        </p>
      </header>

      <HowItWorks />

      <Faq />
    </div>
  );
};

export default About;
