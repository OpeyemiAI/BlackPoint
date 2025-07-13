import { motion } from 'framer-motion';
import StoryOne from '@/assets/svg/landing-page/story_one.svg';
import StoryTwo from '@/assets/svg/landing-page/story_two.svg';
import StoryThree from '@/assets/svg/landing-page/story_three.svg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      duration: 0.6,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const HowItWorks = () => {
  return (
    <motion.section
      className="mt-12 px-4 py-8"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      <header className="grid w-full place-items-center">
        <motion.h3
          className="text-3xl font-medium text-primary-foreground"
          variants={itemVariants}
        >
          How it works
        </motion.h3>
        <motion.p
          className="max-w-[500px] text-center text-sm text-accent-foreground"
          variants={itemVariants}
        >
          Blackpoint operates as a secure and user-friendly marketplace for currencies, cryptocurrencies, digital assets & virtual goods trading.
        </motion.p>
      </header>

      <motion.div
        className="mt-8 flex flex-row flex-wrap items-center justify-evenly gap-y-12 px-1 lg:px-12"
        variants={containerVariants}
      >
        {[ 
          { img: StoryOne, title: "Sign up and set up account", desc: "Create an account on Blackpoint and set up your trader profile to start making and managing trades with ease." },
          { img: StoryTwo, title: "Search for preferred currency", desc: "Once your account is set up, you can easily post ads or search for currencies to trade, buy, or sell at competitive rates." },
          { img: StoryThree, title: "Set a meeting with vendor", desc: "Once you’ve selected your preferred trade, you can exchange chat messages with the counterparty to negotiate the deal. Users have the flexibility to arrange online escrow for secure transactions or, if feasible, even schedule an in-person meeting with the vendor to finalize the purchase." }
        ].map((story, index) => (
          <motion.div
            key={index}
            className="w-[400px] duration-300 hover:drop-shadow-lg"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            <img src={story.img} className="mx-auto h-[250px]" />
            <div className="mt-6 px-8">
              <h6 className="w-full text-center font-medium">{story.title}</h6>
              <p className="mt-2 w-full px-8 text-center text-sm">{story.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default HowItWorks;

