'use client';
import { Bell, Wrench, Calendar, Users, CreditCard, TrendingUp, CheckCircle2, Clock, AlertTriangle, ArrowRight, Plus } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth';
import { formatDate, formatCurrency } from '@/lib/utils';

const announcements = [
  { id: 1, title: 'Monthly Maintenance Collection – June 2025', category: 'Maintenance', time: '2h ago', urgent: false },
  { id: 2, title: 'Power Shutdown on June 18 (6AM – 10AM) for APEPDCL Work', category: 'Emergency', time: '5h ago', urgent: true },
  { id: 3, title: 'Community Yoga Camp – Every Saturday 6AM at Gardens', category: 'Events', time: '1d ago', urgent: false },
  { id: 4, title: 'Visitor Entry Policy Updated – Biometric Required', category: 'General', time: '2d ago', urgent: false },
];

const upcomingEvents = [
  { id: 1, title: 'Yoga Session', date: 'Jun 21', time: '6:00 AM', icon: '🧘', color: 'bg-green-100 text-green-700' },
  { id: 2, title: 'Community Meeting', date: 'Jun 25', time: '7:00 PM', icon: '🤝', color: 'bg-blue-100 text-blue-700' },
  { id: 3, title: 'Kids Fun Day', date: 'Jun 28', time: '10:00 AM', icon: '🎉', color: 'bg-pink-100 text-pink-700' },
];

const maintenanceRequests = [
  { id: 1, title: 'Bathroom tap leaking', category: 'Plumbing', status: 'In Progress', statusColor: 'badge-warning', date: 'Jun 14' },
  { id: 2, title: 'Power socket not working', category: 'Electrical', status: 'Assigned', statusColor: 'badge-royal', date: 'Jun 13' },
  { id: 3, title: 'Lift B door issue', category: 'Lift', status: 'Resolved', statusColor: 'badge-success', date: 'Jun 10' },
];

const quickActions = [
  { icon: Wrench, label: 'Raise Issue', href: '/portal/maintenance', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300' },
  { icon: Users, label: 'Add Visitor', href: '/portal/visitors', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' },
  { icon: CreditCard, label: 'Pay Dues', href: '/portal/payments', color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' },
  { icon: Calendar, label: 'Book Facility', href: '/portal/bookings', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' },
  { icon: Bell, label: 'Notices', href: '/portal/notices', color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300' },
  { icon: AlertTriangle, label: 'Emergency', href: '/portal/emergency', color: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const today = new Date();
  const hour = today.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Welcome */}
      <div className="bg-royal-gradient rounded-2xl p-6 md:p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full opacity-10">
          <div className="w-64 h-64 bg-white rounded-full -top-16 -right-16 absolute" />
          <div className="w-48 h-48 bg-gold-400 rounded-full top-16 right-24 absolute" />
        </div>
        <div className="relative z-10">
          <p className="text-royal-200 text-sm mb-1">{greeting}! 👋</p>
          <h1 className="font-display text-2xl md:text-3xl font-bold mb-1">{user?.name}</h1>
          <p className="text-royal-200 text-sm">{user?.flatNo} · {user?.tower} · {formatDate(today)}</p>
          <div className="mt-4 inline-flex items-center gap-2 bg-white/20 rounded-lg px-3 py-1.5 text-sm">
            <div className="w-2 h-2 bg-emerald-400 rounded-full" />
            Maintenance dues: <span className="font-bold">{formatCurrency(2500)} pending</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Bell, label: 'New Notices', value: '4', delta: '+2 today', color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/30' },
          { icon: Wrench, label: 'Open Requests', value: '2', delta: '1 in progress', color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-900/30' },
          { icon: Users, label: 'Visitor Passes', value: '3', delta: 'Active today', color: 'text-purple-600', bg: 'bg-purple-100 dark:bg-purple-900/30' },
          { icon: Calendar, label: 'Events RSVP', value: '2', delta: 'This week', color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900/30' },
        ].map((s, i) => (
          <div key={i} className="card p-5">
            <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <p className="text-2xl font-bold text-[var(--text-primary)]">{s.value}</p>
            <p className="text-sm text-[var(--text-secondary)]">{s.label}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{s.delta}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="font-semibold text-[var(--text-primary)] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {quickActions.map((action, i) => (
            <Link key={i} href={action.href}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:scale-105 transition-all cursor-pointer">
              <div className={`w-12 h-12 ${action.color} rounded-2xl flex items-center justify-center`}>
                <action.icon className="w-6 h-6" />
              </div>
              <span className="text-xs font-medium text-[var(--text-secondary)] text-center">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[var(--text-primary)]">Latest Announcements</h2>
            <Link href="/portal/notices" className="text-xs text-royal-800 dark:text-royal-300 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {announcements.map(a => (
              <div key={a.id} className="flex gap-3 p-3 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${a.urgent ? 'bg-red-500' : 'bg-royal-400'}`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--text-primary)] leading-snug">{a.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="badge-royal">{a.category}</span>
                    <span className="text-xs text-[var(--text-muted)]">{a.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[var(--text-primary)]">Upcoming Events</h2>
            <Link href="/portal/events" className="text-xs text-royal-800 dark:text-royal-300 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map(e => (
              <div key={e.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
                <div className="text-2xl">{e.icon}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{e.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">{e.date} · {e.time}</p>
                </div>
                <span className={`badge ${e.color}`}>{e.date}</span>
              </div>
            ))}
          </div>
          <Link href="/portal/events" className="mt-4 flex items-center gap-2 text-sm text-royal-800 dark:text-royal-300 hover:underline">
            <Plus className="w-4 h-4" /> Suggest an Event
          </Link>
        </div>
      </div>

      {/* Maintenance */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-[var(--text-primary)]">My Maintenance Requests</h2>
          <Link href="/portal/maintenance" className="btn-primary text-sm py-2 px-4">
            <Plus className="w-4 h-4" /> New Request
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="pb-3 text-[var(--text-muted)] font-medium">Issue</th>
                <th className="pb-3 text-[var(--text-muted)] font-medium">Category</th>
                <th className="pb-3 text-[var(--text-muted)] font-medium">Status</th>
                <th className="pb-3 text-[var(--text-muted)] font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {maintenanceRequests.map(r => (
                <tr key={r.id} className="hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 font-medium text-[var(--text-primary)]">{r.title}</td>
                  <td className="py-3 text-[var(--text-muted)]">{r.category}</td>
                  <td className="py-3"><span className={r.statusColor}>{r.status}</span></td>
                  <td className="py-3 text-[var(--text-muted)]">{r.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
