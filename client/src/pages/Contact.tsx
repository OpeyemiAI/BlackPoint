import { contactUs } from '@/api/user';
import Faq from '@/components/main/Main/Faq';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useState, useRef } from 'react';
import { Toast } from 'primereact/toast';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [fullname, setFullname] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const toast = useRef<Toast>(null);

  const resetFields = () => {
    setEmail('');
    setFullname('');
    setPhoneNumber('');
    setMessage('');
  };

  const SendMessage = async () => {
    setLoading(true);
    try {
      await contactUs(email, fullname, phoneNumber, message);
      resetFields();
      toast.current?.show({
        severity: 'success',
        summary: 'Success',
        detail: 'Successfully sent the message.',
      });
    } catch (err) {
      toast.current?.show({
        severity: 'error',
        summary: 'Error',
        detail: (err as Error).message,
      });
    } finally {
      setLoading(false);
    }
  };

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
            <Input
              type="text"
              placeholder="Omitoyin Dav"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
          </article>
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Email</h6>
            <Input
              type="email"
              placeholder="Omitoyinayomide20@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </article>
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Phone Number</h6>
            <Input
              type="text"
              placeholder="+2349012888129"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </article>
          <article className="flex flex-col items-start">
            <h6 className="text-sm font-medium">Message</h6>
            <textarea
              className="w-full rounded-md border bg-inherit p-4 outline-primary focus-within:border-primary"
              rows={8}
              placeholder="Leave a message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </article>
        </div>

        <Button
          variant="primary"
          className="mt-12 w-full px-8"
          onClick={SendMessage}
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send message'}
        </Button>
      </main>

      <Faq />

      <Toast ref={toast} />
    </div>
  );
};

export default Contact;
