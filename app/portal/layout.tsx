'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Building2, LayoutDashboard, Bell, Wrench, Calendar, Users, MessageSquare,
  BookOpen, CreditCard, Phone, Menu, X, LogOut, ChevronRight, Sun, Moon
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useTheme } from 'next-themes';
import { cn, getInitials } from '@/lib/utils';
import FortuneAssistant from '@/components/chat/FortuneAssistant';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/portal/dashboard' },
  { icon: Bell, label: 'Notices', href: '/portal/notices' },
  { icon: Wrench, label: 'Maintenance', href: '/portal/maintenance' },
  { icon: Calendar, label: 'Events', href: '/portal/events' },
  { icon: Users, label: 'Visitors', href: '/portal/visitors' },
  { icon: MessageSquare, label: 'Forum', href: '/portal/forum' },
  { icon: BookOpen, label: 'Bookings', href: '/portal/bookings' },
  { icon: CreditCard, label: 'Payments', href: '/portal/payments' },
  { icon: Phone, label: 'Emergency', href: '/portal/emergency' },
];

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted && !user) router.push('/login');
  }, [user, mounted, router]);

  if (!user) return null;

  const Sidebar = ({ mobile = false }) => (
    <div className={cn(
      'flex flex-col h-full',
      mobile ? 'w-72' : 'w-64'
    )}>
      {/* Logo */}
      <div className="p-6 border-b border-[var(--border)]">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-royal-gradient rounded-xl flex items-center justify-center">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-display font-bold text-sm text-[var(--text-primary)]">Fortune Towers</p>
            <p className="text-xs text-gold-500">Resident Portal</p>
          </div>
        </Link>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-3 p-3 bg-royal-50 dark:bg-royal-900/20 rounded-xl">
          <div className="w-10 h-10 bg-royal-gradient rounded-full flex items-center justify-center text-white font-bold text-sm">
            {getInitials(user.name)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{user.name}</p>
            <p className="text-xs text-[var(--text-muted)]">{user.flatNo} · {user.tower}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(item => (
          <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
            className={cn('sidebar-link', pathname === item.href && 'active')}>
            <item.icon className="w-5 h-5" />
            {item.label}
            {pathname === item.href && <ChevronRight className="w-4 h-4 ml-auto" />}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-[var(--border)] space-y-2">
        {mounted && (
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="sidebar-link w-full">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        )}
        <button onClick={() => { logout(); router.push('/'); }} className="sidebar-link w-full text-red-500 hover:!text-red-600 hover:!bg-red-50 dark:hover:!bg-red-950/30">
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[var(--bg-secondary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col bg-[var(--bg-card)] border-r border-[var(--border)] flex-shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 bg-[var(--bg-card)] flex flex-col">
            <Sidebar mobile />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-[var(--bg-card)] border-b border-[var(--border)] px-4 py-3 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <Menu className="w-5 h-5 text-[var(--text-primary)]" />
          </button>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {navItems.find(n => n.href === pathname)?.label || 'Portal'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/portal/emergency"
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 dark:bg-red-950/30 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors">
              🆘 Emergency
            </Link>
            <div className="w-8 h-8 bg-royal-gradient rounded-full flex items-center justify-center text-white font-bold text-xs">
              {getInitials(user.name)}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>

      <FortuneAssistant />
    </div>
  );
}
