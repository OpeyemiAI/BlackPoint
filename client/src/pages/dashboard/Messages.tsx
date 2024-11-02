import MessageComponent from '@/components/dashboard/Message';
import UserInfo from '@/components/dashboard/UserInfo';
import Chat from '@/components/dashboard/Chat';
import { useEffect, useState } from 'react';
import SearchInput from '@/components/ui/SearchInput';
import { CandleIcon, SearchIcon } from '@/assets/svg';
import { useAuth } from '@/hooks/useAuth';
import { useChat } from '@/hooks/useChat';
import { getConversations } from '@/api/messages';
import { format } from 'date-fns';
import { useSocket } from '@/hooks/useSocket';

const Messages = () => {
  const { user } = useAuth();
  const { onlineUsers } = useSocket();
  const {
    selectedConversation,
    selectedParticipant,
    conversations,
    setConversations,
    openProfile,
    openChat,
    closeChat,
  } = useChat();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    async function fetchConversations() {
      const response = await getConversations();
      setConversations(response.data);
    }

    fetchConversations();

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setConversations]);

  return (
    <div className="flex h-full flex-row">
      {/* For large screens, show both conversation list and chat/profile */}
      {!isMobile || (!selectedConversation && !selectedParticipant) ? (
        <aside
          className={`min-w-60 flex-1 flex-col overflow-y-auto border-r md:block ${selectedConversation || selectedParticipant ? 'hidden md:flex' : ''}`}
        >
          <header className="p-4">
            <h3 className="mb-2 text-lg font-semibold">All Messages</h3>
            <SearchInput
              leftIcon={SearchIcon}
              placeholder="Search messages"
              rightIcon={CandleIcon}
            />
          </header>
          <section className="mt-2">
            {conversations.length === 0 ? (
              <p className="mx-auto text-center font-light">No conversations yet...</p>
            ) : (
              conversations
                .filter((conversation) => conversation.lastMessage)
                .map((conversation) =>
                  conversation.participants
                    .filter((participant) => participant._id !== user?._id)
                    .map((participant) => (
                      <MessageComponent
                        key={conversation._id}
                        name={participant.firstName}
                        lastMessage={conversation.lastMessage.content}
                        time={format(
                          new Date(conversation.lastMessage.timestamp!),
                          'hh:mm aa'
                        )}
                        profile_picture={participant.profilePicture}
                        // onProfileClick={() => openProfile(participant)}
                        onMessageClick={() => openChat(participant, conversation)}
                        isOnline={onlineUsers[participant._id] || false}
                      />
                    ))
                )
            )}
          </section>
        </aside>
      ) : null}

      {/* Chat/Profile on the right or switch to full screen on mobile */}
      {selectedParticipant && !selectedConversation && (
        <div className={`flex-1 ${isMobile ? 'block' : 'hidden md:flex'}`}>
          <UserInfo userData={selectedParticipant} closeView={closeChat} />
        </div>
      )}
      {selectedConversation && (
        <div className={`flex-1 ${isMobile ? 'block' : 'hidden md:flex'}`}>
          <Chat conversation={selectedConversation} closeView={closeChat} />
        </div>
      )}
    </div>
  );
};

export default Messages;
