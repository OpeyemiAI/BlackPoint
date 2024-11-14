import { useState } from 'react';
import { faqs } from '@/constants';
import { ChevronIcon } from '@/assets/svg';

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

      <div className="max-h-full px-4 transition-all duration-500 ease-in-out md:px-8">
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

            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${expandedId === faq.id ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="mt-3 text-sm">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
