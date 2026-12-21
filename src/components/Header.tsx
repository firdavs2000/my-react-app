import { LogOut } from 'lucide-react';

interface HeaderUser {
  name?: string;
  email?: string;
}

interface HeaderProps {
  user?: HeaderUser | null;
  onLogout: () => void;
}

function Header({ user, onLogout }: HeaderProps) {
  return (
    <header className="h-14 bg-white px-8 border-b border-gray-200 flex items-center justify-between">
      <div className="flex items-center gap-2 text-xs font-medium">
        <span className="text-gray-400 hover:text-gray-600 cursor-pointer">Workspace</span>
        <span className="text-gray-300">/</span>
        <span className="text-gray-400 hover:text-gray-600 cursor-pointer">Projects</span>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-semibold">Website Redesign</span>
      </div>

      <div className="flex items-center gap-3">
        {user?.name && (
          <span className="text-xs text-gray-600 font-medium hidden sm:inline">
            {user.name}
          </span>
        )}

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-gray-600 hover:text-red-600 hover:bg-red-50 border border-gray-200 hover:border-red-200 transition-colors cursor-pointer"
        >
          <LogOut size={13} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Header;