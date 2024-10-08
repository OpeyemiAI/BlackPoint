import Faq from '@/components/main/Main/Faq';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

const Contact = () => {
  return (
    <div className="mt-12">
      <header className="mx-auto grid w-4/5 place-items-center">
        <h1 className="text-center text-3xl font-semibold text-primary-foreground md:text-5xl">
          Contact Our Team
        </h1>
        <p className="text-center text-xs sm:text-sm md:w-2/3">
          Got any questions about the product or scaling on our platform? We’re here to
          help. Chat to our friendly team 24/7 and get onboard in less than 5 minutes
        </p>
      </header>

      <main className="mx-auto mt-12 w-full max-w-[600px] px-4 md:px-0">
        <div className="flex flex-col gap-2">
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Fullname</h6>
            <Input type="text" placeholder="Omitoyin Dav" />
          </article>
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Email</h6>
            <Input type="email" placeholder="Omitoyinayomide20@gmail.com" />
          </article>
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Phone Number</h6>
            <Input type="number" placeholder="+2349012888129" />
          </article>
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Message</h6>
            <textarea
              className="w-full rounded-md border bg-inherit p-4 outline-primary focus-within:border-primary"
              rows={8}
              placeholder="Leave a message"
            ></textarea>
          </article>
        </div>

        <Button variant="primary" className="mt-12 w-full px-8">
          Send message
        </Button>
      </main>

      <Faq />
    </div>
  );
};

export default Contact;
