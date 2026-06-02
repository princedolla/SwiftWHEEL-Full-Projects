import React from 'react';
import { useAuth } from '../context/AuthContext';
import { MdMenu, MdNotifications } from 'react-icons/md';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="h-[64px] bg-surface-card border-b border-border flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-text-muted hover:text-text">
          <MdMenu className="text-2xl" />
        </button>
        <h2 className="text-lg font-semibold hidden md:block">Fleet Overview</h2>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-text-muted hover:text-text transition-colors">
          <MdNotifications className="text-2xl" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-danger rounded-full"></span>
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
