import { NavLink } from 'react-router';
import { 
  LayoutDashboard, 
  Users, 
  Mail, 
  Folder, 
  FileText, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Visitors', icon: Users, path: '/visitors' },
  { name: 'Messages', icon: Mail, path: '/messages' },
  { name: 'Projects', icon: Folder, path: '/projects' },
  { name: 'CV Manager', icon: FileText, path: '/cv-manager' },
  { name: 'Site Settings', icon: Settings, path: '/site-settings' },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside 
      className={`fixed left-0 top-0 h-screen bg-card border-r border-border transition-all duration-300 z-40 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className={`h-16 flex items-center border-b border-border ${collapsed ? 'justify-center px-3' : 'justify-between px-6'}`}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <span className="font-semibold">Portfolio</span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={onToggle}
              className="p-1.5 rounded-lg hover:bg-accent transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
          )}
        </div>
        
        {/* Expand button for collapsed state */}
        {collapsed && (
          <div className="px-3 pt-3">
            <button
              onClick={onToggle}
              className="w-full p-2 rounded-lg hover:bg-accent transition-colors flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
        
        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                } ${collapsed ? 'justify-center' : ''}`
              }
            >
              <item.icon size={20} />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-border">
          <NavLink
            to="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-destructive hover:text-destructive-foreground transition-all duration-200 ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <LogOut size={20} />
            {!collapsed && <span>Logout</span>}
          </NavLink>
        </div>
      </div>
    </aside>
  );
}