import { useState } from 'react';
import MinusIcon from '@/assets/svg/landing-page/minus.svg';
import AddIcon from '@/assets/svg/landing-page/add.svg';
import ArrowDownIcon from '@/assets/svg/landing-page/arrow_down.svg';

const faq: { id: number; question: string; answer: string; expanded: boolean }[] = [
  {
    id: 1,
    question: 'Is there a free plan available?',
    answer:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
    expanded: true,
  },
  {
    id: 2,
    question: 'Is there a free plan available?',
    answer:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
    expanded: false,
  },
  {
    id: 3,

    question: 'Is there a free plan available?',
    answer:
      'Lorem ipsum, dolor sit amet consectetur adipisicing elit. A inventore, labore aliquam consequuntur facilis tenetur odio sapiente voluptatem quibusdam et quaerat, doloribus fuga at vel tempore reprehenderit provident quasi! Blanditiis fuga cum ipsam distinctio cumque rerum illo voluptate iure sint voluptatem, consequuntur ea modi exercitationem molestiae, rem provident omnis at?',
    expanded: false,
  },
];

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

      <div className="px-4 md:px-8">
        {faqs.map((faq) => {
          const toggleFaq = (id: number) => {
            setFaqs((prev) => {
              console.log(prev);
              return prev.map((f) => (f.id === id ? { ...f, expanded: !f.expanded } : f));
            });
          };

          return (
            <div className="border-b py-4 text-white">
              <div className="flex flex-row items-center justify-between gap-4">
                <h6 className="font-semibold">{faq.question}</h6>
                {!faq.expanded && (
                  <div>
                    <img
                      className="hidden h-8 cursor-pointer md:block"
                      onClick={() => toggleFaq(faq.id)}
                      src={ArrowDownIcon}
                    />
                    <img
                      className="block h-4 cursor-pointer md:hidden"
                      onClick={() => toggleFaq(faq.id)}
                      src={AddIcon}
                    />
                  </div>
                )}
                {faq.expanded && (
                  <img
                    className="block h-4 cursor-pointer md:hidden"
                    onClick={() => toggleFaq(faq.id)}
                    src={MinusIcon}
                  />
                )}
              </div>

              {faq.expanded && (
                // <div className="flex flex-row gap-4">
                <div className="flex flex-row items-center justify-between gap-4">
                  <p className="mt-1 text-sm">{faq.answer}</p>

                  <img
                    className="hidden h-8 rotate-180 cursor-pointer md:block"
                    onClick={() => toggleFaq(faq.id)}
                    src={ArrowDownIcon}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faq;
