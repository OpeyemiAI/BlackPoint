import user from '@/assets/temp-user.png';
import PhoneIcon from '@/assets/svg/chat-icons/phone_call.svg';
import EllipsisIcon from '@/assets/svg/chat-icons/ellipsis.svg';
import SendIcon from '@/assets/svg/chat-icons/send.svg';
import Input from '../ui/Input';
import Button from '../ui/Button';

const Message = ({ content, time }: MessageProps) => {
  return (
    <div className="w-fit max-w-[500px] self-start">
      <p className="rounded-md bg-white p-4 text-primary-foreground">{content}</p>
      <span className="text-accent">{time}</span>
    </div>
  );
};

const Reply = ({ content, time }: MessageProps) => {
  return (
    <div className="w-fit max-w-[500px] self-end">
      <p className="rounded-md bg-primary p-4 text-white">{content}</p>
      <p className="w-full text-end text-accent">{time}</p>
    </div>
  );
};

const Chat = ({ onProfileClick }: ChatProps) => {
  return (
    <aside className="relative h-screen w-2/3 border-l pb-16">
      <header className="flex w-full flex-row items-center justify-between bg-accent-foreground p-4">
        <div className="flex flex-row items-center gap-1">
          <img
            src={user}
            alt="User's profile picture"
            className="h-8 w-8 cursor-pointer rounded-full border-2 border-accent object-cover hover:border-secondary-foreground"
            onClick={onProfileClick}
          />
          <div className="flex flex-col">
            <h3 className="font-medium text-primary-foreground">Ajala Matthew</h3>
            <span className="text-xs text-accent">ajala@matthiew</span>
          </div>
        </div>

        <div className="flex flex-row gap-4">
          <img className="h-6" src={PhoneIcon} alt="Call {user}" />
          <img className="h-6" src={EllipsisIcon} alt="More info" />
        </div>
      </header>

      <section className="flex h-full flex-col gap-4 overflow-y-scroll p-4 pb-24">
        <Message
          content="Hello, i saw your post about the USD/NGN trade are you available for it right now?"
          time="11:23AM"
        />
        <Reply
          content="Yes, I'd be happy to help! Please confirm my availability."
          time="11:22AM"
        />
        <Reply
          content="Yes, I'd be happy to help! Please confirm my availability."
          time="11:22AM"
        />{' '}
        <Reply
          content="Yes, I'd be happy to help! Please confirm my availability."
          time="11:22AM"
        />{' '}
        <Reply
          content="Yes, I'd be happy to help! Please confirm my availability."
          time="11:22AM"
        />{' '}
        <Reply
          content="Yes, I'd be happy to help! Please confirm my availability."
          time="11:22AM"
        />{' '}
        <Message
          content="Hello, i saw your post about the USD/NGN trade are you available for it right now?"
          time="11:23AM"
        />
      </section>

      <section className="absolute bottom-0 left-0 right-0 z-10 flex h-fit flex-row gap-12 bg-background px-4 pb-3">
        <Input placeholder="Type here" type="text" />
        <Button className="flex flex-row items-center py-0 pl-8 pr-12">
          <img src={SendIcon} className="h-8" alt="Send Message" />
          Send
        </Button>
      </section>
    </aside>
  );
};

export default Chat;

interface MessageProps {
  content: string;
  time: string;
}

interface ChatProps {
  onProfileClick: () => void;
}
