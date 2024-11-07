import { useState } from 'react';
import { faq } from '@/constants';

const Faq = () => {
  const [faqs, setFaqs] = useState(faq);

  return (
    <section id="faq" className="mt-12 bg-primary py-8 pb-12 md:p-8">
      <header className="grid w-full place-items-center">
        <h3 className="text-center text-3xl font-medium text-white">
          Frequently asked questions
        </h3>
        <p className="max-w-[500px] text-center text-sm text-accent-foreground">
          Have Question? We&apos;re here to help
        </p>
      </header>

      <div className="max-h-full px-4 transition-all duration-500 ease-in-out md:px-8">
        {faqs.map((faq) => {
          const toggleFaq = (id: number) => {
            setFaqs((prev) => {
              return prev.map((f) => (f.id === id ? { ...f, expanded: !f.expanded } : f));
            });
          };

          return (
            <div key={faq.id} className="border-b py-4 text-white">
              <div className="flex flex-row items-center justify-between gap-4">
                <h6 className="font-semibold">{faq.question}</h6>
                {!faq.expanded && (
                  <div className="flex flex-row items-center justify-between gap-4">
                    <svg
                      width="28"
                      height="17"
                      viewBox="0 0 28 17"
                      onClick={() => toggleFaq(faq.id)}
                      className="hidden h-8 w-5 cursor-pointer md:block"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2.12086 2.47876L11.9009 13.0738C13.0559 14.325 14.9459 14.325 16.1009 13.0738L25.8809 2.47876"
                        stroke="white"
                        strokeWidth="4"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="block h-4 w-5 cursor-pointer md:hidden"
                      onClick={() => toggleFaq(faq.id)}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6.99935 12.8333C10.2077 12.8333 12.8327 10.2083 12.8327 6.99996C12.8327 3.79163 10.2077 1.16663 6.99935 1.16663C3.79102 1.16663 1.16602 3.79163 1.16602 6.99996C1.16602 10.2083 3.79102 12.8333 6.99935 12.8333Z"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M4.66602 7H9.33268"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7 9.33329V4.66663"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
                {faq.expanded && (
                  <svg
                    width="14"
                    height="14"
                    className="block h-4 max-w-5 cursor-pointer md:hidden"
                    onClick={() => toggleFaq(faq.id)}
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.95247 12.8334C10.1608 12.8334 12.7858 10.2084 12.7858 7.00002C12.7858 3.79169 10.1608 1.16669 6.95247 1.16669C3.74414 1.16669 1.11914 3.79169 1.11914 7.00002C1.11914 10.2084 3.74414 12.8334 6.95247 12.8334Z"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4.61914 7H9.28581"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>

              <div
                className={`flex flex-row justify-between gap-4 overflow-hidden transition-all duration-500 ease-in-out ${faq.expanded ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="mt-3 text-sm transition-opacity duration-500 ease-in-out">
                  {faq.answer}
                </p>

                <svg
                  width="28"
                  height="17"
                  viewBox="0 0 28 17"
                  onClick={() => toggleFaq(faq.id)}
                  className="hidden h-8 w-[20px] rotate-180 cursor-pointer md:block"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2.12086 2.47876L11.9009 13.0738C13.0559 14.325 14.9459 14.325 16.1009 13.0738L25.8809 2.47876"
                    stroke="white"
                    strokeWidth="4"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faq;
