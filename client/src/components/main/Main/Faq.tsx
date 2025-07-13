import { useState } from 'react';
import { faqs } from '@/constants';
import { ChevronIcon } from '@/assets/svg';
import { motion, AnimatePresence } from 'framer-motion';

const Faq = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="faq" className="mt-12 bg-primary py-8 pb-12 md:p-8">
      <header className="grid w-full place-items-center">
        <h3 className="mb-2 text-center text-3xl font-medium text-white">
          Frequently Asked Questions
        </h3>
        <p className="max-w-[500px] text-center text-sm text-accent-foreground">
          Have Question? We&apos;re here to help
        </p>
      </header>

      <div className="max-h-full px-4 md:px-8">
        {faqs.map((faq) => (
          <div key={faq.id} className="border-b py-4 text-white">
            <button
              onClick={() => toggleFaq(faq.id)}
              className="flex w-full items-center justify-between text-white transition-colors hover:text-accent-foreground"
              aria-expanded={expandedId === faq.id}
              aria-controls={`faq-answer-${faq.id}`}
            >
              <h6 className="font-semibold">{faq.question}</h6>

              <ChevronIcon
                className={`h-6 w-6 transition-transform duration-300 ease-in-out ${
                  expandedId === faq.id ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expandedId === faq.id && (
                <motion.div
                  key="content"
                  initial="collapsed"
                  animate="open"
                  exit="collapsed"
                  variants={{
                    open: { height: 'auto', opacity: 1 },
                    collapsed: { height: 0, opacity: 0 },
                  }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <motion.p
                    variants={{
                      collapsed: { opacity: 0 },
                      open: { opacity: 1 },
                    }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 text-sm"
                  >
                    {faq.answer}
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;

