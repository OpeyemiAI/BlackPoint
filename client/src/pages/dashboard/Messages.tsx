import Input from '@/components/ui/Input';
import MainLayout from '../main/MainLayout';
import SearchIcon from '@/assets/svg/search.svg';
import user from '@/assets/temp-user.png';
import MessageComponent from '@/components/dashboard/Message';
import MessagesAside from '@/components/dashboard/MessagesAside';

const Messages = () => {
  return (
    <MainLayout>
      <div className="flex flex-row justify-between gap-4">
        <main className="mt-4 h-screen flex-1 overflow-y-auto px-4 pb-24">
          <header>
            <h3 className="mb-3 text-lg font-semibold">All Messages</h3>
            <Input type="text" placeholder="Search messages" icon={SearchIcon} />
          </header>

          <section className="mt-6">
            {/* <p className="mx-auto w-full text-center font-light">Looks empty here...</p> */}
            <MessageComponent
              name="Ademidewa Falodunmi"
              description="Hello can we talk more about the USD/NGN trade, i need............"
              time="1hr"
              profile_picture={user}
            />
          </section>
        </main>
        <MessagesAside />
      </div>
    </MainLayout>
  );
};

export default Messages;
