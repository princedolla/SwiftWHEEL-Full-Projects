import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  MdDashboard, 
  MdDirectionsCar, 
  MdPersonOutline, 
  MdMap, 
  MdLocalGasStation, 
  MdBuild,
  MdLogout
} from 'react-icons/md';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <MdDashboard /> },
    { name: 'Vehicles', path: '/vehicles', icon: <MdDirectionsCar /> },
    { name: 'Drivers', path: '/drivers', icon: <MdPersonOutline /> },
    { name: 'Trips', path: '/trips', icon: <MdMap /> },
    { name: 'Fuel Logs', path: '/fuel', icon: <MdLocalGasStation /> },
    { name: 'Maintenance', path: '/maintenance', icon: <MdBuild /> },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 bg-surface-card w-[260px] border-r border-border flex flex-col z-40 hidden md:flex">
      <div className="p-6 flex items-center justify-center border-b border-border">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          SwiftWheels
        </h1>
      </div>
      
      <div className="p-4 mb-4 border-b border-border">
        <p className="text-sm text-text-muted mb-1">Welcome,</p>
        <p className="font-semibold">{user?.name}</p>
        <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded mt-2 inline-block uppercase tracking-wider">
          {user?.role}
        </span>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-text-muted hover:bg-surface hover:text-text'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border">
        <button 
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full text-left text-danger hover:bg-danger/10 rounded-xl transition-colors"
        >
          <MdLogout className="text-xl" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
