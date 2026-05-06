import React, { createContext, useContext, useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard, Users, Package, ShoppingCart, Settings,
  Bell, Search, Moon, Sun, LogOut, User, ChevronDown,
  Menu, X, ChevronRight, Cable, TrendingUp, AlertCircle,
  CheckCircle2, Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Toaster } from 'sonner';
import { useAdminAuth } from '@/context/adminAuth';

interface AdminContextType {
  darkMode: boolean;
  toggleDark: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const AdminContext = createContext<AdminContextType>({
  darkMode: false,
  toggleDark: () => {},
  sidebarOpen: true,
  setSidebarOpen: () => {},
});

export const useAdmin = () => useContext(AdminContext);

const navItems = [
  { label: 'Products', icon: Package, path: '/admin/products' },
  { label: 'Employees', icon: Users, path: '/admin/users' },
  { label: 'Profile', icon: User, path: '/admin/profile' },
];

const notifications = [
  { id: 1, text: 'New order from DataStream Ltd', time: '2m', icon: ShoppingCart, color: 'text-blue-500', unread: true },
  { id: 2, text: 'Control Cable stock running low', time: '1h', icon: AlertCircle, color: 'text-amber-500', unread: true },
  { id: 3, text: 'Order ORD-2024-007 shipped', time: '2h', icon: CheckCircle2, color: 'text-green-500', unread: false },
  { id: 4, text: 'New user Henry Walsh registered', time: '3h', icon: User, color: 'text-purple-500', unread: false },
];

function Sidebar({ collapsed, onClose }: { collapsed: boolean; onClose?: () => void }) {
  const [location] = useLocation();
  const { logout } = useAdminAuth();
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    logout();
    setLocation('/admin/login');
  };

  return (
    <aside
      className={cn(
        'flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300',
        collapsed ? 'w-16' : 'w-60'
      )}
    >
      <div className={cn('flex items-center gap-3 px-3 h-16 border-b border-gray-200 dark:border-gray-800', collapsed && 'justify-center px-0')}>
        {collapsed ? (
          <img src="/cablesales-logo.png" alt="Cable Sales" className="h-8 w-8 object-contain flex-shrink-0" />
        ) : (
          <>
            <img src="/cablesales-logo.png" alt="Cable Sales" className="h-10 w-auto object-contain flex-shrink-0 max-w-[130px]" />
            <span className="text-xs font-medium text-gray-400 dark:text-gray-500 whitespace-nowrap">Admin</span>
          </>
        )}
        {onClose && (
          <button onClick={onClose} className="ml-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 lg:hidden">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map(({ label, icon: Icon, path }) => {
          const isActive = path === '/admin' ? location === '/admin' : location.startsWith(path);
          return (
            <Link
              key={path}
              href={path}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 cursor-pointer group',
                isActive
                  ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100',
                collapsed && 'justify-center px-0'
              )}
              title={collapsed ? label : undefined}
            >
              <Icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-200')} />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-800">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400 text-xs font-semibold">AM</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">Alice Mercer</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors font-medium"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      )}

      {collapsed && (
        <div className="p-2 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={handleLogout}
            title="Sign Out"
            className="w-full flex items-center justify-center p-2.5 rounded-lg text-gray-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      )}
    </aside>
  );
}

function TopNav({
  onMenuClick,
  sidebarCollapsed,
  onToggleSidebar,
}: {
  onMenuClick: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}) {
  const { darkMode, toggleDark } = useAdmin();
  const { logout } = useAdminAuth();
  const [location] = useLocation();
  const [, setLocation] = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);
  const unreadCount = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    logout();
    setLocation('/admin/login');
  };

  const getBreadcrumbs = () => {
    const segments = location.replace('/admin', '').split('/').filter(Boolean);
    const crumbs = [{ label: 'Admin', path: '/admin' }];
    if (segments[0]) {
      crumbs.push({ label: segments[0].charAt(0).toUpperCase() + segments[0].slice(1), path: `/admin/${segments[0]}` });
    }
    return crumbs;
  };

  const crumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center px-4 gap-4 sticky top-0 z-20">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-400"
        >
          <Menu className="w-5 h-5" />
        </button>
        <button
          onClick={onToggleSidebar}
          className="hidden lg:flex p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-gray-400 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <nav className="hidden sm:flex items-center gap-1 text-sm">
        {crumbs.map((crumb, i) => (
          <React.Fragment key={crumb.path}>
            {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
            {i === crumbs.length - 1 ? (
              <span className="text-gray-900 dark:text-white font-medium">{crumb.label}</span>
            ) : (
              <Link href={crumb.path} className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer">
                {crumb.label}
              </Link>
            )}
          </React.Fragment>
        ))}
      </nav>

      <div className="flex-1 max-w-sm ml-auto sm:ml-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search..."
            className="pl-9 h-9 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-1 ml-auto sm:ml-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleDark}
          className="w-9 h-9 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>

        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setNotifOpen(!notifOpen)}
            className="w-9 h-9 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-900" />
            )}
          </Button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-11 w-80 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-40 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</span>
                  <Badge className="bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400 text-xs">{unreadCount} new</Badge>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-gray-800 max-h-72 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className={cn('flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer', n.unread && 'bg-blue-50/50 dark:bg-blue-900/10')}>
                      <n.icon className={cn('w-4 h-4 mt-0.5 flex-shrink-0', n.color)} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-gray-800 dark:text-gray-200 leading-relaxed">{n.text}</p>
                        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1"><Clock className="w-3 h-3" />{n.time}</p>
                      </div>
                      {n.unread && <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />}
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 border-t border-gray-100 dark:border-gray-800">
                  <button className="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline w-full text-center">View all notifications</button>
                </div>
              </div>
            </>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 ml-1 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <Avatar className="w-7 h-7">
                <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400 text-xs font-semibold">AM</AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">Alice</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Alice Mercer</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-normal">ID: 1001</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer">
              <User className="w-4 h-4 mr-2 text-gray-500" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="w-4 h-4 mr-2 text-gray-500" /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-500 focus:text-red-500 focus:bg-red-50 dark:focus:bg-red-950/30">
              <LogOut className="w-4 h-4 mr-2" /> Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAdminAuth();
  const [, setLocation] = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  const toggleDark = () => setDarkMode(v => !v);

  return (
    <AdminContext.Provider value={{ darkMode, toggleDark, sidebarOpen, setSidebarOpen }}>
      <div className={cn('min-h-screen flex bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100', darkMode && 'dark')}>
        <div className="hidden lg:flex flex-shrink-0">
          <Sidebar collapsed={!sidebarOpen} />
        </div>

        {mobileSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/40 lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 z-50 lg:hidden">
              <Sidebar collapsed={false} onClose={() => setMobileSidebarOpen(false)} />
            </div>
          </>
        )}

        <div className="flex-1 flex flex-col min-w-0">
          <TopNav
            onMenuClick={() => setMobileSidebarOpen(true)}
            sidebarCollapsed={!sidebarOpen}
            onToggleSidebar={() => setSidebarOpen(v => !v)}
          />
          <main className="flex-1 overflow-auto p-4 sm:p-6">
            {children}
          </main>
        </div>

        <Toaster richColors position="top-right" />
      </div>
    </AdminContext.Provider>
  );
}
