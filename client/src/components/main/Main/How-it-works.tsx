import StoryOne from '@/assets/svg/landing-page/story_one.svg';
import StoryTwo from '@/assets/svg/landing-page/story_two.svg';
import StoryThree from '@/assets/svg/landing-page/story_three.svg';

const HowItWorks = () => {
  return (
    <section className="mt-12 px-4 py-8">
      <header className="grid w-full place-items-center">
        <h3 className="text-3xl font-medium text-primary-foreground">How it works</h3>
        <p className="max-w-[500px] text-center text-sm text-accent-foreground">
          Elevate your Trading Experience with Blackpoint Elevate your Trading Experience
          with Blackpoint Elevate your Trading Experience with Blackpoint
        </p>
      </header>
      <div className="mt-8 flex flex-row flex-wrap items-center justify-evenly gap-y-12 px-1 lg:px-12">
        <div className="w-[400px]">
          <img src={StoryOne} className="mx-auto h-[250px]" />
          <div className="mt-6 px-8">
            <h6 className="w-full text-center font-medium">Sign up and set up account</h6>
            <p className="mt-2 w-full px-8 text-center text-sm">
              Create account on Blackpoint and set up the trader account to be able to
              create trade or make trade
            </p>
          </div>
        </div>

        <div className="w-[400px]">
          <img src={StoryTwo} className="mx-auto h-[250px]" />
          <div className="mt-6 px-8">
            <h6 className="w-full text-center font-medium">
              Search for preferred currency
            </h6>
            <p className="mt-2 w-full px-8 text-center text-sm">
              After setting up account, user can search for currency to trade with or buy
              and sell
            </p>
          </div>
        </div>

        <div className="w-[400px]">
          <img src={StoryThree} className="mx-auto h-[250px]" />
          <div className="mt-6 px-8">
            <h6 className="w-full text-center font-medium">Set a meeting with vendor</h6>
            <p className="mt-2 w-full px-8 text-center text-sm">
              After finding the preferred currency, users can set up a meeting with the
              vendor to buy the currency
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
