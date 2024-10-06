import { ArrowRight } from '@/assets/svg';
import { helpOptions } from '@/constants';
import { Link } from 'react-router-dom';
import ProfileWrapper from './ProfileWrapper';

interface HelpCenterProps {
  onBack?: () => void;
}

const HelpCenter: React.FC<HelpCenterProps> = ({ onBack }) => {
  return (
    <ProfileWrapper title="Help and Support" onBack={onBack}>
      <div className="space-y-3">
        {helpOptions.map((option) => (
          <div
            key={option.title}
            className="flex-between text-[#5D5D5D rounded bg-white p-4 text-sm leading-tight drop-shadow"
          >
            <div className="flex-center gap-8">
              <option.icon className="size-6 md:size-9 lg:mr-3" />
              <div className="flex flex-col">
                <span className="font-medium">{option.title}</span>
                <span className="font-light">{option.description}</span>
              </div>
            </div>
            <Link to={option.href}>
              <ArrowRight className="h-6 w-6" />
            </Link>
          </div>
        ))}
      </div>
    </ProfileWrapper>
  );
};

export default HelpCenter;
