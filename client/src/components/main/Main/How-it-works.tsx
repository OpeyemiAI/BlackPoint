import StoryOne from '@/assets/svg/landing-page/story_one.svg';
import StoryTwo from '@/assets/svg/landing-page/story_two.svg';
import StoryThree from '@/assets/svg/landing-page/story_three.svg';

const HowItWorks = () => {
  return (
    <section className="mt-12 px-4 py-8">
      <header className="grid w-full place-items-center">
        <h3 className="text-3xl font-medium text-primary-foreground">How it works</h3>
        <p className="max-w-[500px] text-center text-sm text-accent-foreground">
        Blackpoint operates as a secure and user-friendly marketplace for currencies, cryptocurrencies, digital assets & virtual goods trading.
        </p>
      </header>
      <div className="mt-8 flex flex-row flex-wrap items-center justify-evenly gap-y-12 px-1 lg:px-12">
        <div className="w-[400px] duration-300 hover:drop-shadow-lg">
          <img src={StoryOne} className="mx-auto h-[250px]" />
          <div className="mt-6 px-8">
            <h6 className="w-full text-center font-medium">Sign up and set up account</h6>
            <p className="mt-2 w-full px-8 text-center text-sm">
              Create an account on Blackpoint and set up your trader profile to start
              making and managing trades with ease.
            </p>
          </div>
        </div>

        <div className="w-[400px] duration-300 hover:drop-shadow-lg">
          <img src={StoryTwo} className="mx-auto h-[250px]" />
          <div className="mt-6 px-8">
            <h6 className="w-full text-center font-medium">
              Search for preferred currency
            </h6>
            <p className="mt-2 w-full px-8 text-center text-sm">
            Once your account is set up, you can easily post ads or search for currencies to trade, buy, or sell at competitive rates.
            </p>
          </div>
        </div>

        <div className="w-[400px] duration-300 hover:drop-shadow-lg">
          <img src={StoryThree} className="mx-auto h-[250px]" />
          <div className="mt-6 px-8">
            <h6 className="w-full text-center font-medium">Set a meeting with vendor</h6>
            <p className="mt-2 w-full px-8 text-center text-sm">
            Once you’ve selected your preferred trade, you can exchange chat messages with the counterparty to negotiate the deal. Users have the flexibility to arrange online escrow for secure transactions or, if feasible, even schedule an in-person meeting with the vendor to finalize the purchase.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
