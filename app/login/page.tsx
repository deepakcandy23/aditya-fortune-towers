'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, Eye, EyeOff, Loader2, LogIn, AlertCircle } from 'lucide-react';
import { useAuth, UserRole } from '@/lib/auth';
import { cn } from '@/lib/utils';

const roles: { value: UserRole; label: string; emoji: string; desc: string }[] = [
  { value: 'resident', label: 'Resident', emoji: '🏠', desc: 'Apartment owner or tenant' },
  { value: 'admin', label: 'Admin', emoji: '⚙️', desc: 'Society management' },
  { value: 'security', label: 'Security', emoji: '🛡️', desc: 'Gate & security staff' },
];

export default function LoginPage() {
  const [role, setRole] = useState<UserRole>('resident');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const ok = await login(email, password, role);
    if (ok) {
      router.push(role === 'admin' ? '/admin' : role === 'security' ? '/security' : '/portal/dashboard');
    } else {
      setError('Invalid credentials. Try: resident@aft.com / password123');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-royal-gradient flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 -right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-royal-300/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-white text-lg">Aditya Fortune Towers</span>
          </Link>
        </div>
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-bold text-white mb-4">Welcome Back</h2>
          <p className="text-royal-200 text-lg mb-8">Your smart community awaits you.</p>
          <div className="space-y-4">
            {[
              '🏠 Manage your apartment digitally',
              '📢 Stay updated with notices',
              '🔧 Track maintenance requests',
              '🎉 Join community events',
              '💳 Pay dues online',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-royal-200">
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-royal-300 text-sm">
          &copy; 2024 Aditya Fortune Towers
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[var(--bg)]">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="lg:hidden w-12 h-12 bg-royal-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">Sign In</h1>
            <p className="text-[var(--text-muted)] mt-2">Access your resident portal</p>
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {roles.map(r => (
              <button key={r.value} onClick={() => setRole(r.value)}
                className={cn(
                  'flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center',
                  role === r.value
                    ? 'border-royal-800 bg-royal-50 dark:bg-royal-900/30'
                    : 'border-[var(--border)] hover:border-royal-300'
                )}>
                <span className="text-2xl">{r.emoji}</span>
                <span className={cn('text-sm font-semibold', role === r.value ? 'text-royal-800 dark:text-royal-300' : 'text-[var(--text-primary)]')}>{r.label}</span>
                <span className="text-xs text-[var(--text-muted)] hidden sm:block">{r.desc}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-start gap-2 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-xl p-3">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Email Address</label>
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                className="input-field" placeholder="your@email.com" required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-[var(--text-primary)]">Password</label>
                <Link href="#" className="text-sm text-royal-800 dark:text-royal-300 hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  className="input-field pr-10" placeholder="••••••••" required
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={isLoading}
              className="btn-primary w-full justify-center py-3.5 text-base">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />}
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-[var(--bg-secondary)] rounded-xl text-center">
            <p className="text-xs text-[var(--text-muted)] mb-2 font-medium">Demo Credentials</p>
            <div className="space-y-1 text-xs">
              <p><span className="font-mono bg-[var(--border)] px-1.5 py-0.5 rounded">resident@aft.com</span> / <span className="font-mono bg-[var(--border)] px-1.5 py-0.5 rounded">password123</span> → Resident</p>
              <p><span className="font-mono bg-[var(--border)] px-1.5 py-0.5 rounded">admin@aft.com</span> / <span className="font-mono bg-[var(--border)] px-1.5 py-0.5 rounded">password123</span> → Admin</p>
            </div>
          </div>

          <p className="text-center text-sm text-[var(--text-muted)] mt-6">
            Not registered? <Link href="/register" className="text-royal-800 dark:text-royal-300 font-semibold hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
