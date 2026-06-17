'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Menu, X, Sun, Moon, Building2, ChevronDown, Phone, Bell } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Amenities', href: '/#amenities' },
  { label: 'Location', href: '/#location' },
  { label: 'Gallery', href: '/#gallery' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      scrolled ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-lg border-b border-royal-100 dark:border-gray-800' : 'bg-transparent'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-royal-gradient rounded-xl flex items-center justify-center shadow-royal group-hover:scale-110 transition-transform">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <p className={cn('font-display font-bold text-lg leading-tight transition-colors',
                scrolled ? 'text-royal-800 dark:text-white' : 'text-white'
              )}>Aditya Fortune</p>
              <p className={cn('text-xs font-medium transition-colors',
                scrolled ? 'text-gold-500' : 'text-gold-400'
              )}>Towers · Visakhapatnam</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className={cn('px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  scrolled ? 'text-gray-700 hover:text-royal-800 hover:bg-royal-50 dark:text-gray-300 dark:hover:text-white dark:hover:bg-royal-900/30'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                )}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {mounted && (
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={cn('p-2 rounded-lg transition-all duration-200',
                  scrolled ? 'text-gray-600 hover:text-royal-800 hover:bg-royal-50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                )}>
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <Link href={user.role === 'admin' ? '/admin' : '/portal/dashboard'}
                  className="hidden sm:flex btn-primary text-sm py-2 px-4">
                  Dashboard
                </Link>
                <button onClick={logout}
                  className={cn('hidden sm:block text-sm font-medium px-3 py-2 rounded-lg transition-all',
                    scrolled ? 'text-gray-600 hover:text-red-600' : 'text-white/80 hover:text-red-300'
                  )}>
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/login"
                  className={cn('text-sm font-semibold px-4 py-2 rounded-lg transition-all',
                    scrolled ? 'text-royal-800 hover:bg-royal-50 dark:text-royal-300' : 'text-white hover:bg-white/10'
                  )}>
                  Login
                </Link>
                <Link href="/register" className="btn-gold text-sm py-2 px-4">
                  Register
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className={cn('lg:hidden p-2 rounded-lg transition-all',
                scrolled ? 'text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800' : 'text-white hover:bg-white/10'
              )}>
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:text-royal-800 hover:bg-royal-50 dark:hover:bg-royal-900/30 rounded-lg transition-all">
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 px-4">
              <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-outline text-center justify-center">Login</Link>
              <Link href="/register" onClick={() => setMobileOpen(false)} className="btn-gold justify-center">Register</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
