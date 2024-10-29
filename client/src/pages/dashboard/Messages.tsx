import user from '@/assets/temp-user.png';
import MessageComponent from '@/components/dashboard/Message';
import UserInfo from '@/components/dashboard/UserInfo';
import Chat from '@/components/dashboard/Chat';
import { useState } from 'react';
import SearchInput from '@/components/ui/SearchInput';
import { CandleIcon, SearchIcon } from '@/assets/svg';

const Messages = () => {
  const [view, setView] = useState<'PROFILE' | 'MESSAGE' | undefined>(undefined);

  return (
    <div className="flex flex-row justify-between gap-4 overflow-hidden">
      <main
        className={`mt-4 h-screen min-w-64 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-24 ${view != undefined && 'hidden md:block'}`}
      >
        <header>
          <h3 className="mb-3 text-lg font-semibold">All Messages</h3>

          <SearchInput
            leftIcon={SearchIcon}
            placeholder="Search messages"
            rightIcon={CandleIcon}
          />
        </header>

        <section className="mt-6">
          {/* <p className="mx-auto w-full text-center font-light">Looks empty here...</p> */}
          <MessageComponent
            name="Ademidewa Falodunmi"
            description="Hello can we talk more about the USD/NGN trade, i need............"
            time="1hr"
            profile_picture={user}
            onProfileClick={() => setView('PROFILE')}
            onMessageClick={() => setView('MESSAGE')}
          />
        </section>
      </main>
      {view === 'PROFILE' && <UserInfo closeView={() => setView(undefined)} />}
      {view === 'MESSAGE' && (
        <Chat
          closeView={() => setView(undefined)}
          onProfileClick={() => setView('PROFILE')}
        />
      )}
    </div>
  );
};

export default Messages;
