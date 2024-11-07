interface MessageProps {
  name: string;
  lastMessage: string;
  profile_picture: string;
  time: string;
  onProfileClick: () => void;
  onMessageClick: () => void;
  isOnline: boolean;
}

const MessageComponent = ({
  name,
  time,
  profile_picture,
  lastMessage,
  onProfileClick,
  onMessageClick,
  isOnline,
}: MessageProps) => {
  return (
    <div className="flex cursor-pointer flex-row items-center gap-2 border-b-2 border-b-accent-foreground px-4 py-2 duration-150 hover:bg-accent-foreground lg:py-4">
      <div className="relative h-12 min-w-12 max-w-12">
        <img
          src={profile_picture}
          className="h-full w-full rounded-full object-cover"
          alt="User's profile picture"
          onClick={onProfileClick}
        />
        <span
          className={`absolute bottom-0 right-0 inline-block size-3 rounded-full ${isOnline ? 'bg-green-400' : 'bg-gray-400'}`}
        ></span>
      </div>
      <div className="w-full" onClick={onMessageClick}>
        <div className="flex flex-row justify-between">
          <h5 className="text-lg font-medium text-primary-foreground">{name}</h5>
          <span className="flex-col text-sm text-accent">{time}</span>
        </div>
        <p className="max-w-[200px] truncate text-sm text-accent">{lastMessage}</p>
        {/* <span className="absolute right-3 top-3 inline-block h-2 w-2 rounded-full bg-red-600"></span> */}
      </div>
    </div>
  );
};
export default MessageComponent;
