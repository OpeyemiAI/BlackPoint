import { createContext, useState, ReactNode, useEffect } from 'react';
import { Conversation, Message, User } from '@/types'; // Import your types
import { getConversation, getConversations } from '@/api/messages';
import { socket } from '@/utils/socket';

interface ChatContextProps {
  selectedConversation: Conversation | null;
  selectedParticipant: User | null;
  conversations: Conversation[];
  setConversations: (conversations: Conversation[]) => void;
  openProfile: (participant: User) => void;
  openChat: (participant: User, conversation: Conversation) => void;
  closeChat: () => void;

  unreadMessages: { [chatId: string]: number };
}

export const ChatContext = createContext<ChatContextProps | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    null
  );
  const [selectedParticipant, setSelectedParticipant] = useState<User | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [unreadMessages, setUnreadMessages] = useState<{ [chatId: string]: number }>({});

  useEffect(() => {
    async function fetchConversations() {
      const response = await getConversations();
      setConversations(response.data || []);
    }

    fetchConversations();
  }, []);

  // WebSocket event listener to update conversations in real-time
  useEffect(() => {
    // Listen for new messages from the server
    socket.on('receive_message', (newMessage: Message) => {
      console.log('Received new message:', newMessage);
      setConversations((prevConversations) =>
        prevConversations.map((conversation) =>
          conversation._id === newMessage.receiver ||
          conversation._id === newMessage.sender
            ? {
                ...conversation,
                lastMessage: newMessage,
                messages: [...conversation.messages, newMessage],
              }
            : conversation
        )
      );

      if (selectedConversation?._id !== newMessage._id) {
        setUnreadMessages((prev) => ({
          ...prev,
          [newMessage._id]: (prev[newMessage._id] || 0) + 1,
        }));
      }
    });

    // Clean up WebSocket listeners when the component unmounts
    return () => {
      socket.off('receive_message');
    };
  }, [selectedConversation?._id]);

  const openChat = async (participant: User, conversation: Conversation) => {
    closeChat();
    setUnreadMessages((prev) => ({ ...prev, [conversation._id]: 0 }));
    const updatedConversation = await getConversation(conversation._id);
    setSelectedConversation(updatedConversation);
    setSelectedParticipant(participant);
  };

  const openProfile = (participant: User) => {
    setSelectedParticipant(participant);
    setSelectedConversation(null);
  };

  const closeChat = () => {
    setSelectedParticipant(null);
    setSelectedConversation(null);
  };

  return (
    <ChatContext.Provider
      value={{
        selectedConversation,
        selectedParticipant,
        conversations,
        setConversations,
        openProfile,
        openChat,
        closeChat,
        unreadMessages,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
