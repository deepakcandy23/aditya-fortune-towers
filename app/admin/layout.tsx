'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Building2, LayoutDashboard, Users, Bell, Wrench, CreditCard,
  UserCheck, Image, BarChart2, LogOut, Menu, X, Sun, Moon, ChevronRight
} from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useTheme } from 'next-themes';
import { cn, getInitials } from '@/lib/utils';
import FortuneAssistant from '@/components/chat/FortuneAssistant';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin' },
  { icon: Users, label: 'Residents', href: '/admin/residents' },
  { icon: Bell, label: 'Notices', href: '/admin/notices' },
  { icon: Wrench, label: 'Complaints', href: '/admin/complaints' },
  { icon: CreditCard, label: 'Payments', href: '/admin/payments' },
  { icon: UserCheck, label: 'Visitor Logs', href: '/admin/visitors' },
  { icon: Image, label: 'Gallery', href: '/admin/gallery' },
  { icon: BarChart2, label: 'Reports', href: '/admin/reports' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (mounted && (!user || user.role !== 'admin')) router.push('/login');
  }, [user, mounted, router]);

  if (!user) return null;

  return (
    <div className="flex h-screen bg-[var(--bg-secondary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-gray-950 text-white flex-shrink-0">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gold-gradient rounded-xl flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-display font-bold text-sm">Fortune Towers</p>
              <p className="text-xs text-gold-400">Admin Panel</p>
            </div>
          </Link>
        </div>
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
            <div className="w-9 h-9 bg-royal-800 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {getInitials(user.name)}
            </div>
            <div>
              <p className="font-semibold text-sm">{user.name}</p>
              <p className="text-xs text-gray-400">Administrator</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <Link key={item.href} href={item.href}
              className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                pathname === item.href
                  ? 'bg-royal-800 text-white'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              )}>
              <item.icon className="w-5 h-5" />
              {item.label}
              {pathname === item.href && <ChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          {mounted && (
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-all w-full">
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          )}
          <button onClick={() => { logout(); router.push('/'); }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-950/50 hover:text-red-300 transition-all w-full">
            <LogOut className="w-5 h-5" /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-gray-950 text-white flex flex-col">
            <div className="p-4 flex items-center justify-between border-b border-white/10">
              <span className="font-bold text-white">Admin Panel</span>
              <button onClick={() => setSidebarOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <nav className="flex-1 p-4 space-y-1">
              {navItems.map(item => (
                <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all">
                  <item.icon className="w-5 h-5" /> {item.label}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-[var(--bg-card)] border-b border-[var(--border)] px-4 py-3 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {navItems.find(n => n.href === pathname)?.label || 'Admin'}
            </p>
          </div>
          <span className="badge-gold">Admin Mode</span>
        </header>
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      <FortuneAssistant />
    </div>
  );
}
