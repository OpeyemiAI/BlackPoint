import { createContext, useState, ReactNode } from 'react';
import { Conversation, User } from '@/types'; // Import your types
import { getConversation } from '@/api/messages';

interface ChatContextProps {
  selectedConversation: Conversation | null;
  selectedParticipant: User | null;
  openProfile: (participant: User) => void;
  openChat: (participant: User, conversation: Conversation) => void;
  closeChat: () => void;
}

export const ChatContext = createContext<ChatContextProps | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    null
  );
  const [selectedParticipant, setSelectedParticipant] = useState<User | null>(null);

  const openChat = async (participant: User, conversation: Conversation) => {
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
        openProfile,
        openChat,
        closeChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
