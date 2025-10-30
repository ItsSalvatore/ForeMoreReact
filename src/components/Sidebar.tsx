import { NavLink } from 'react-router-dom';
import { 
  Home,
  Calendar, 
  PenLine, 
  Package, 
  Route, 
  Building2, 
  Users, 
  Settings,
  Zap,
  User as UserIcon
} from 'lucide-react';

const navItems = [
  { to: '/today', icon: Home, label: 'Today' },
  { to: '/book', icon: PenLine, label: 'Book' },
  { to: '/deliveries', icon: Package, label: 'Deliveries' },
  { to: '/routes', icon: Route, label: 'Routes' },
  { to: '/companies', icon: Building2, label: 'Companies' },
  { to: '/users', icon: Users, label: 'Users' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-44 bg-gradient-to-b from-[#6B7BC2] via-[#5B6BB8] to-[#5B6BB8] flex flex-col py-6 shadow-lg">
      {/* Logo */}
      <div className="mb-8 px-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
            <img 
              src="/Logo.svg" 
              alt="Foremore" 
              className="h-6 w-6"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  parent.innerHTML = '<div class="text-indigo-900 font-bold text-xs">FM</div>';
                }
              }}
            />
          </div>
          <span className="text-white font-semibold text-sm">foremore</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-0.5 px-3">
        {navItems.slice(0, -1).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 ${
                isActive
                  ? 'bg-[#4A5BA8] text-white shadow-md'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-sm font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
        
        {/* Quick actions */}
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 text-white/90 hover:bg-white/10 hover:text-white w-full text-left">
          <Zap size={20} />
          <span className="text-sm font-medium">Quick actions</span>
        </button>
      </nav>

      {/* Bottom - Settings & Profile */}
      <div className="mt-auto space-y-0.5 px-3">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 ${
              isActive
                ? 'bg-[#4A5BA8] text-white shadow-md'
                : 'text-white/90 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Settings size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-sm font-medium">Settings</span>
            </>
          )}
        </NavLink>
        
        {/* User Profile */}
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 text-white/90 hover:bg-white/10 hover:text-white w-full">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-amber-500 rounded-full flex items-center justify-center shadow-md flex-shrink-0">
            <UserIcon size={18} className="text-white" />
          </div>
          <span className="text-sm font-medium">Ife</span>
        </button>
      </div>
    </aside>
  );
}
