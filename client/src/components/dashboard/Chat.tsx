import { useEffect, useRef, useState } from 'react';
import { format } from 'date-fns';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { Conversation, Message } from '@/types';
import { getConversation } from '@/api/messages';
import { useChat } from '@/hooks/useChat';
import { ArrowLeft, EllipsisIcon, PhoneIcon, SendIcon } from '@/assets/svg';
import { useSocket } from '@/hooks/useSocket';
import { Modal } from '../ui/Modal';
import Loader from '@/pages/Loader';
import { Tooltip } from 'primereact/tooltip';

interface ChatProps {
  closeView: () => void;
  conversation: Conversation;
}

interface MessageBubbleProps {
  message: Partial<Message>;
  isSentByUser: boolean;
}

const MessageBubble = ({ message, isSentByUser }: MessageBubbleProps) => {
  return (
    <div className={`w-fit max-w-[500px] ${isSentByUser ? 'self-end' : 'self-start'}`}>
      <div
        className={`rounded-md p-3 ${
          isSentByUser ? 'bg-primary text-white' : 'bg-white text-primary-foreground'
        } user-select-text`}
        style={{ whiteSpace: 'pre-wrap' }}
      >
        {message.content}
      </div>
      <p
        className={`mt-1 text-xs ${isSentByUser ? 'text-end text-accent' : 'text-accent'}`}
      >
        {format(new Date(message.timestamp!), 'dd-MM-yy hh:mmaa')}
      </p>
    </div>
  );
};

const Chat = ({ conversation, closeView }: ChatProps) => {
  const { user } = useAuth();
  const { socket, joinChat, leaveChat, sendMessage, onMessageReceived, isConnected } =
    useSocket();
  const {
    selectedParticipant: receiver,
    conversations,
    setConversations,
    openProfile,
  } = useChat();
  const [messageText, setMessageText] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    async function fetchMessages() {
      if (conversation) {
        try {
          const response = await getConversation(conversation._id);
          setMessages(response.messages);
        } catch (err) {
          console.error('Failed to fetch messages:', err);
        } finally {
          setLoading(false);
        }
      }
    }

    if (conversation) {
      // alert('Loading...');
      // setLoading(true);
      fetchMessages();
      joinChat(conversation._id);
    }

    return () => {
      leaveChat(conversation._id);
    };
  }, []);
  // }, [conversation, joinChat, leaveChat]);

  useEffect(() => {
    const handleMessageReceive = (newMessage: Message) => {
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setConversations(
        conversations.map((conv) =>
          conv._id === conversation._id ? { ...conv, lastMessage: newMessage } : conv
        )
      );
    };

    onMessageReceived(handleMessageReceive);

    return () => {
      socket?.off('receive_message', handleMessageReceive);
    };
  }, [setConversations, conversations, conversation._id, onMessageReceived, socket]);

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.focus();
    }
    inputRef.current?.focus();
  }, [messages]);

  const handleSendMessage = () => {
    if (!messageText.trim() || !receiver) return;

    const newMessage = {
      _id: new Date().toISOString(),
      sender: user!._id,
      receiver: receiver?._id,
      content: messageText,
      timestamp: new Date().toISOString(),
    } as Message;

    sendMessage(conversation._id, newMessage);

    setMessages((prevMessages) => [...prevMessages, newMessage]);

    setConversations(
      conversations.map((conv) =>
        conv._id === conversation._id ? { ...conv, lastMessage: newMessage } : conv
      )
    );

    setMessageText('');
  };

  return (
    <aside className="h-full w-full flex-1 border-l border-transparent sm:pb-16 md:border-accent-foreground">
      <header className="sticky -top-2 flex flex-row gap-1 border-b bg-background px-4 py-4 shadow-md">
        <ArrowLeft className="h-6 cursor-pointer" onClick={closeView} />
        <span className="font-semibold">Chats</span>
      </header>
      {loading ? (
        <div className="flex h-full items-center justify-center">
          <Loader />
          <p>Loading chat...</p>
        </div>
      ) : (
        <div className="h-full sm:relative">
          <section className="flex w-full flex-row items-center justify-between border-l bg-[#E2E2E2] p-4 md:border-none">
            <div className="flex flex-row items-center gap-1">
              <img
                src={receiver?.profilePicture}
                alt="User's profile picture"
                className="h-8 w-8 cursor-pointer rounded-full border-2 border-accent object-cover hover:border-secondary-foreground"
                onClick={() => openProfile(receiver!)}
              />
              <div className="flex flex-col">
                <h3 className="font-medium text-primary-foreground">
                  {receiver?.firstName + ' ' + receiver?.lastName}
                </h3>
                <span className="text-xs text-accent">{receiver?.email}</span>
              </div>
            </div>

            <div className="relative flex flex-row items-center gap-4">
              <a onClick={() => setIsOpen(true)}>
                <PhoneIcon className="h-6" />
              </a>
              <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title={'Call Vendor'}
                titleCenter
              >
                <div className="my-8 space-y-3">
                  {receiver?.phoneNumber && (
                    <div className="relative">
                      <Input
                        type={'text'}
                        value={receiver.phoneNumber}
                        className="peer w-full rounded-md bg-inherit pt-2 focus:outline-none"
                      />
                      <label
                        className={`absolute left-4 top-1 transform text-xs uppercase text-accent`}
                        htmlFor={'Phone Number'}
                      >
                        Phone Number
                      </label>
                    </div>
                  )}
                  {!receiver?.phoneNumber && (
                    <p className="mx-auto w-full text-center text-red-400">
                      User does not have a phone number.
                    </p>
                  )}
                </div>
                <div className="flex-between mt-5 gap-[10%]">
                  <Button
                    variant="secondary"
                    onClick={() => setIsOpen(false)}
                    loading={loading}
                    className="w-full"
                  >
                    Close
                  </Button>
                  {receiver?.phoneNumber && (
                    <Button className="w-full" loading={loading}>
                      <a href={`tel:${receiver.phoneNumber}`}>Call</a>
                    </Button>
                  )}
                </div>
              </Modal>
              <Tooltip target=".ellipsisIcon" />
              <EllipsisIcon
                className="ellipsisIcon h-6 cursor-pointer"
                onClick={() => setShowTooltip(!showTooltip)}
              />
              {showTooltip && receiver?.phoneNumber && (
                <div className="absolute -top-8 right-0 z-10 w-max rounded-md bg-gray-800 p-2 text-xs text-white shadow-md">
                  {receiver.phoneNumber}
                </div>
              )}
            </div>
          </section>
          <section className="flex max-h-[80dvh] flex-col gap-4 overflow-y-scroll border-l p-4 pb-12 md:border-none">
            {messages.length === 0 ? (
              <p className="text-center text-accent">No messages yet...</p>
            ) : (
              messages.map((message) => (
                <MessageBubble
                  key={message._id}
                  message={message}
                  isSentByUser={message.receiver !== user?._id}
                />
              ))
            )}
            <div ref={lastMessageRef} tabIndex={-1} />
          </section>

          <section className="absolute -bottom-0 left-0 right-0 z-10 flex h-fit flex-row gap-4 border-t bg-background px-2 pt-1.5 max-sm:pb-3 sm:-bottom-20 md:-bottom-10">
            <Input
              ref={inputRef}
              placeholder="Type here"
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyUp={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button className="flex-center">
              <SendIcon className="h-6" onClick={() => handleSendMessage()} />
              Send
            </Button>
          </section>

          {!isConnected && (
            <div className="fixed bottom-2 left-2 w-fit rounded-sm bg-red-600 px-4 py-2 text-xs text-white">
              Chat Not Connected,{' '}
              <span
                className="cursor-pointer underline"
                onClick={() => window.location.reload()}
              >
                please reload
              </span>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};

export default Chat;
