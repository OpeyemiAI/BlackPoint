import Input from '../ui/Input';
import Button from '../ui/Button';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/context/useAuth';
import { Conversation, Message } from '@/types';
import { getConversation } from '@/api/messages';
import { useChat } from '@/context/useChat';
import { ArrowLeft, EllipsisIcon, PhoneIcon, SendIcon } from '@/assets/svg';
import { socket } from '@/utils/socket';
import { format } from 'date-fns';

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
        {format(new Date(message.timestamp!), 'dd-MM-yy HH:mmaa')}
      </p>
    </div>
  );
};

const Chat = ({ conversation, closeView }: ChatProps) => {
  // const socket = useSocket();
  const { user } = useAuth();
  const { selectedParticipant: receiver, conversations, setConversations } = useChat();
  const [messageText, setMessageText] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isConnected, setIsConnected] = useState(socket.connected);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // LocalStorage Key for the message queue
  const messageQueueKey = `messageQueue_${conversation._id}`;

  // Load queued messages from localStorage
  useEffect(() => {
    const savedQueue = localStorage.getItem(messageQueueKey);
    if (savedQueue) {
      const queuedMessages = JSON.parse(savedQueue);
      queuedMessages.forEach((message: Message) => {
        setMessages((prevMessages) => [...prevMessages, message]);
      });
    }
  }, [conversation._id, messageQueueKey]);

  useEffect(() => {
    // Connect the socket if not already connected
    if (!socket.connected) {
      socket.connect();
    }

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
      setLoading(true);
      fetchMessages();
      socket.emit('join_chat', conversation._id);
    }

    return () => {
      socket.disconnect();
    };
  }, [conversation]);

  // Listen for incoming messages and disconnections/reconnections
  useEffect(() => {
    socket.on('connect', () => {
      setIsConnected(true);
      console.log('Socket connected');

      // Send queued messages after reconnect
      const savedQueue = localStorage.getItem(messageQueueKey);
      if (savedQueue) {
        const queuedMessages = JSON.parse(savedQueue);
        queuedMessages.forEach((message: Message) => {
          socket.emit('send_message', { chatId: conversation._id, ...message });
        });
        // Clear the queue after sending
        localStorage.removeItem(messageQueueKey);
      }
    });

    socket.on('receive_message', (newMessage) => {
      setMessages((prevMessages) => [...prevMessages, newMessage]);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Listen for reconnection
    socket.on('reconnect', () => {
      if (conversation) {
        socket.emit('join_chat', conversation._id);
      }
    });

    return () => {
      socket.off('connect');
      socket.off('receive_message');
      socket.off('disconnect');
      socket.off('reconnect');
    };
  }, [conversation, messageQueueKey]);

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.focus();
    }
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

    console.log('Sending message:', newMessage);

    if (isConnected) {
      // If connected, send the message immediately
      socket.emit('send_message', { chatId: conversation._id, ...newMessage });
    } else {
      // If disconnected, queue the message for later
      const currentQueue = JSON.parse(localStorage.getItem(messageQueueKey) || '[]');
      currentQueue.push(newMessage);
      localStorage.setItem(messageQueueKey, JSON.stringify(currentQueue));
      console.warn('Message queued due to disconnection');
    }

    setMessages((prevMessages) => [...prevMessages, newMessage]);

    setConversations(
      conversations.map((conv) =>
        conv._id === conversation._id ? { ...conv, lastMessage: newMessage } : conv
      )
    );

    setMessageText('');
    inputRef.current?.focus();
  };

  return (
    <aside className="relative h-full w-full flex-1 border-l border-transparent pb-16 md:border-accent-foreground">
      <header className="sticky -top-2 flex flex-row gap-1 border-b bg-background px-4 py-4 shadow-md">
        <ArrowLeft className="h-6 cursor-pointer" onClick={closeView} />
        <span className="font-semibold">Chats</span>
      </header>
      {loading ? (
        <div className="flex h-full items-center justify-center">
          <p>Loading chat...</p>
        </div>
      ) : (
        <>
          <section className="flex w-full flex-row items-center justify-between border-l bg-[#E2E2E2] p-4 md:border-none">
            <div className="flex flex-row items-center gap-1">
              <img
                src={receiver?.profilePicture}
                alt="User's profile picture"
                className="h-8 w-8 cursor-pointer rounded-full border-2 border-accent object-cover hover:border-secondary-foreground"
                // onClick={}
              />
              <div className="flex flex-col">
                <h3 className="font-medium text-primary-foreground">
                  {receiver?.firstName + ' ' + receiver?.lastName}
                </h3>
                <span className="text-xs text-accent">{receiver?.email}</span>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <PhoneIcon className="h-6" />
              <EllipsisIcon className="h-6" />
            </div>
          </section>

          <section className="flex max-h-[80dvh] flex-col gap-4 overflow-y-scroll border-l p-4 md:border-none">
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

          <section className="absolute bottom-0 left-0 right-0 z-10 flex h-fit flex-row gap-4 border-t bg-background px-2 pb-3 pt-1.5">
            <Input
              ref={inputRef}
              placeholder="Type here"
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyUp={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button className="flex-center">
              <SendIcon className="h-6" />
              Send
            </Button>
          </section>
        </>
      )}
    </aside>
  );
};

export default Chat;
