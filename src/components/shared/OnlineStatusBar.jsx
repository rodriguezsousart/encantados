import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { useLocation } from 'react-router-dom';

const OnlineStatusBar = () => {
  const online = useOnlineStatus();
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center gap-2 py-1.5 px-3 bg-[#F4F2ED]/95 border-b border-[#E5E0D8] backdrop-blur-sm"
      role="status"
      aria-live="polite"
    >
      <span
        className={`w-2.5 h-2.5 rounded-full shrink-0 ${online ? 'bg-[#1B5E3B]' : 'bg-[#9CA3AF]'}`}
        aria-hidden
      />
      <span className="text-sm font-medium text-gray-700">
        {online ? 'Online' : 'Offline — dados salvos no celular'}
      </span>
    </div>
  );
};

export default OnlineStatusBar;
