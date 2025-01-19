import Faq from '@/components/main/Main/Faq';
import HowItWorks from '@/components/main/Main/How-it-works';

const About = () => {
  return (
    <div>
      <header className="mx-auto mb-24 mt-12 flex w-4/5 flex-col items-center justify-center gap-2 md:max-w-[700px]">
        <h1 className="text-center text-4xl font-semibold">
          <span className="text-primary">Blackpoint</span> is the best place to trade
          currencies with verified vendors
        </h1>
        <p className="w-4/5 text-center text-sm text-accent-foreground">
          Elevate your Trading Experience with Blackpoint Elevate your Trading Experience
          with Blackpoint Elevate your Trading Experience with Blackpoint{' '}
        </p>
      </header>

      <HowItWorks />

      <Faq />
    </div>
  );
};

export default About;
