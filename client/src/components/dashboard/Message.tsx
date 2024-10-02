const MessageComponent = ({
  name,
  time,
  profile_picture,
  description,
  onProfileClick,
  onMessageClick,
}: MessageProps) => {
  return (
    <div className="flex cursor-pointer flex-row items-center gap-2 border-b-2 border-b-accent-foreground py-4 duration-150 hover:bg-accent-foreground">
      <img
        src={profile_picture}
        className="h-16 w-16 rounded-full object-cover"
        alt="User's profile picture"
        onClick={onProfileClick}
      />
      <div className="w-full" onClick={onMessageClick}>
        <div className="flex flex-row justify-between">
          <h5 className="text-lg font-medium text-primary-foreground">{name}</h5>
          <span className="text-sm text-accent">{time}</span>
        </div>
        <p className="text-sm text-accent">{description}</p>
      </div>
    </div>
  );
};
export default MessageComponent;

interface MessageProps {
  name: string;
  description: string;
  profile_picture: string;
  time: string;
  onProfileClick: () => void;
  onMessageClick: () => void;
}
