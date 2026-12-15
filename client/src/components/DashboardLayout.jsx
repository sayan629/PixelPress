import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Eraser,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  FolderOpen,
  CreditCard,
  Receipt,
  User,
  Settings,
  LogOut,
  Sparkles,
  Menu,
  X,
  Search,
  Zap,
  Sun,
  Moon,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Badge } from './ui';
import api from '../api/axios';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/editor/background-remove', label: 'AI Background Remover', icon: Eraser },
  { to: '/editor/resize', label: 'Image Resizer', icon: Maximize2 },
  { to: '/editor/compress', label: 'Image Compressor', icon: Minimize2 },
  { to: '/editor/filter', label: 'Image Filters', icon: Sliders },
  { to: '/editor/convert', label: 'Format Converter', icon: RefreshCw },
  { to: '/library', label: 'My Images', icon: FolderOpen },
  { to: '/subscription', label: 'Subscription', icon: CreditCard },
  { to: '/payments', label: 'Payment History', icon: Receipt },
  { to: '/profile', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get('/usage/summary').then((res) => setSummary(res.data.summary)).catch(() => {});
  }, [location.pathname]);

  const currentNav = navItems.find((item) => item.to === location.pathname);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[#0B0B12] text-[#F8FAFC]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#29293A] bg-[#12121C] transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#29293A] px-5 py-4">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="PixelPress" className="h-8 w-8 rounded-lg object-contain" />
            <span className="text-lg font-bold text-[#F8FAFC]">PixelPress</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-[#A1A1AA] hover:text-[#F8FAFC] lg:hidden"
            aria-label="Close Sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'border border-[#8B5CF6]/30 bg-[#8B5CF6]/15 text-[#A78BFA]'
                    : 'text-[#A1A1AA] hover:bg-[#171725] hover:text-[#F8FAFC]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#29293A] p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#171725] px-3 py-2.5">
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || 'User'}
                referrerPolicy="no-referrer"
                className="h-8 w-8 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6]/20 text-xs font-bold text-[#A78BFA]">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#F8FAFC]">{user?.name || 'User'}</p>
              <p className="truncate text-xs capitalize text-[#A78BFA]">{user?.plan || 'free'} plan</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#A1A1AA] transition hover:bg-[#171725] hover:text-[#EF4444]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[#29293A] bg-[#12121C]/80 px-4 py-3 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#A1A1AA] hover:bg-[#171725] hover:text-[#F8FAFC] lg:hidden"
              aria-label="Open Sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-semibold text-[#F8FAFC]">
              {currentNav?.label || 'Workspace'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-[#29293A] bg-[#0B0B12] px-3 py-1.5 sm:flex">
              <Search className="h-3.5 w-3.5 text-[#A1A1AA]" />
              <input
                type="text"
                placeholder="Search tools..."
                className="w-36 bg-transparent text-xs text-[#F8FAFC] placeholder-[#5E5D69] focus:outline-none"
              />
            </div>
            <Badge variant="primary" className="font-mono">
              <Zap className="h-3 w-3" />
              {summary ? `${summary.creditsUsed} / ${summary.monthlyCredits} credits` : '...'}
            </Badge>
            <button
              onClick={toggleTheme}
              className="rounded-xl border border-[#29293A] bg-[#0B0B12] p-2 text-[#A1A1AA] transition hover:text-[#F8FAFC]"
              aria-label="Toggle Dark/Light Theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
