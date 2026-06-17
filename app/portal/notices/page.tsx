'use client';
import { useState } from 'react';
import { Search, Bell, AlertTriangle, Wrench, Calendar, FileText, ChevronRight, Pin, Download, Eye } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';

const categories = [
  { key: 'all', label: 'All', icon: Bell },
  { key: 'general', label: 'General', icon: FileText },
  { key: 'maintenance', label: 'Maintenance', icon: Wrench },
  { key: 'emergency', label: 'Emergency', icon: AlertTriangle },
  { key: 'events', label: 'Events', icon: Calendar },
];

const notices = [
  { id: 1, title: 'Power Shutdown – June 18, 2025 (6AM to 10AM)', category: 'emergency', body: 'APEPDCL has scheduled maintenance work on the main feeder line serving Madhurawada area. Power will be cut from 6AM to 10AM on June 18, 2025. Diesel generators will cover lifts, water pumps, and common areas. Please store water in advance.', date: new Date('2025-06-14'), author: 'Admin Office', priority: 'high', pinned: true, views: 248, attachment: null },
  { id: 2, title: 'Monthly Maintenance Collection – June 2025 (Due: June 20)', category: 'maintenance', body: 'Kindly pay your monthly maintenance dues of ₹2,500 before June 20, 2025. Late payment attracts ₹100 per week penalty. Payments via portal (UPI/Card/Net Banking) or at the office on weekdays 10AM–6PM.', date: new Date('2025-06-12'), author: 'Accounts Team', priority: 'medium', pinned: true, views: 312, attachment: 'June_2025_Invoice.pdf' },
  { id: 3, title: 'Yoga & Wellness Camp – Every Saturday 6AM', category: 'events', body: 'Join our free community yoga sessions every Saturday morning at 6:00 AM in the landscaped garden near Tower B. Sessions conducted by a certified yoga instructor. Open to all residents above 12 years. Bring your own mat.', date: new Date('2025-06-10'), author: 'Welfare Committee', priority: 'low', pinned: false, views: 156, attachment: null },
  { id: 4, title: 'Updated Visitor Entry Policy – Effective July 1, 2025', category: 'general', body: 'All visitors must undergo biometric verification at the main gate from July 1, 2025. Pre-approved visitor passes via the resident portal ensure seamless entry. Walk-in visitors will face manual verification and potential delays.', date: new Date('2025-06-08'), author: 'Security Committee', priority: 'medium', pinned: false, views: 198, attachment: 'Visitor_Policy_2025.pdf' },
  { id: 5, title: 'Annual General Body Meeting – June 29, 2025 at 6:30 PM', category: 'general', body: 'The Annual General Body Meeting will be held on June 29 at 6:30 PM in the Community Hall. Agenda: FY 2024-25 accounts review, FY 2025-26 budget approval, upcoming projects discussion, RWA elections. All residents must attend.', date: new Date('2025-06-06'), author: 'RWA Secretary', priority: 'high', pinned: false, views: 287, attachment: 'AGM_Agenda_June2025.pdf' },
  { id: 6, title: 'Tower A Staircase Painting – June 22–25', category: 'maintenance', body: 'Painting and whitewashing of Tower A staircase and lobby is scheduled June 22–25, 9AM–4PM. Residents of Tower A please use the alternate staircase during work hours.', date: new Date('2025-06-05'), author: 'Maintenance Team', priority: 'low', pinned: false, views: 112, attachment: null },
  { id: 7, title: 'Water Tanker Supply – June 16 & 17 Only', category: 'emergency', body: 'Regular water supply will be affected on June 16–17 due to VUDA pipeline maintenance. Water tankers arranged at 7AM and 5PM at each tower basement. Please store adequate water.', date: new Date('2025-06-15'), author: 'Admin Office', priority: 'high', pinned: false, views: 324, attachment: null },
  { id: 8, title: 'Independence Day Celebrations – August 15, 2025', category: 'events', body: 'Flag hoisting on August 15 at 8:00 AM at Tower A main entrance. Includes national anthem, cultural performances by children, patriotic songs, and distribution of sweets. Traditional Indian attire preferred.', date: new Date('2025-06-03'), author: 'Cultural Committee', priority: 'low', pinned: false, views: 89, attachment: null },
];

const priorityConfig: Record<string, { badge: string; dot: string; label: string }> = {
  high:   { badge: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',    dot: 'bg-red-500',    label: 'High Priority' },
  medium: { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300', dot: 'bg-amber-500', label: 'Medium' },
  low:    { badge: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300', dot: 'bg-green-500',  label: 'Normal' },
};

function NoticeCard({ notice, expanded, onToggle, isRead }: { notice: any; expanded: boolean; onToggle: () => void; isRead: boolean }) {
  const pc = priorityConfig[notice.priority];
  return (
    <div className={cn('card cursor-pointer overflow-hidden', !isRead && 'border-l-4 border-l-royal-500')} onClick={onToggle}>
      <div className="p-5">
        <div className="flex items-start gap-3">
          {notice.pinned && <Pin className="w-4 h-4 text-gold-500 flex-shrink-0 mt-1" />}
          <div className={cn('w-2 h-2 rounded-full mt-2 flex-shrink-0', pc.dot)} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <h3 className={cn('font-semibold text-[var(--text-primary)] leading-snug', !isRead && 'font-bold')}>{notice.title}</h3>
              <ChevronRight className={cn('w-5 h-5 text-[var(--text-muted)] flex-shrink-0 transition-transform duration-200', expanded && 'rotate-90')} />
            </div>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className={cn('badge text-xs', pc.badge)}>{pc.label}</span>
              <span className="badge-royal capitalize text-xs">{notice.category}</span>
              {!isRead && <span className="badge text-xs bg-royal-100 text-royal-800 dark:bg-royal-900 dark:text-royal-200">New</span>}
              <span className="text-xs text-[var(--text-muted)]">{notice.author} · {formatDate(notice.date)}</span>
              <span className="text-xs text-[var(--text-muted)] flex items-center gap-1"><Eye className="w-3 h-3" /> {notice.views}</span>
            </div>
          </div>
        </div>
        {expanded && (
          <div className="mt-4 ml-7">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">{notice.body}</p>
            {notice.attachment && (
              <button className="flex items-center gap-2 text-sm text-royal-800 dark:text-royal-300 hover:underline font-medium">
                <Download className="w-4 h-4" /> {notice.attachment}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function NoticesPage() {
  const [active, setActive] = useState('all');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [read, setRead] = useState<Set<number>>(new Set());

  const filtered = notices.filter(n =>
    (active === 'all' || n.category === active) &&
    (n.title.toLowerCase().includes(search.toLowerCase()) ||
     n.body.toLowerCase().includes(search.toLowerCase()))
  );
  const pinned = filtered.filter(n => n.pinned);
  const regular = filtered.filter(n => !n.pinned);
  const unread = notices.filter(n => !read.has(n.id)).length;

  const handleExpand = (id: number) => {
    setExpanded(expanded === id ? null : id);
    setRead(prev => new Set(prev).add(id));
  };

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)]">
      <div className="bg-royal-gradient px-6 py-7">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Notice Board</h1>
              <p className="text-royal-200 text-sm mt-1">Stay informed with community announcements</p>
            </div>
            {unread > 0 && (
              <div className="glass rounded-xl px-4 py-2 text-center">
                <p className="text-white font-bold text-xl">{unread}</p>
                <p className="text-royal-200 text-xs">Unread</p>
              </div>
            )}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
              placeholder="Search notices…" />
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button key={cat.key} onClick={() => setActive(cat.key)}
              className={cn('flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all border',
                active === cat.key
                  ? 'bg-royal-800 text-white border-royal-800 shadow-royal'
                  : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)] hover:border-royal-300'
              )}>
              <cat.icon className="w-4 h-4" /> {cat.label}
              <span className={cn('text-xs rounded-full px-1.5 py-0.5 font-bold',
                active === cat.key ? 'bg-white/20 text-white' : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'
              )}>
                {cat.key === 'all' ? notices.length : notices.filter(n => n.category === cat.key).length}
              </span>
            </button>
          ))}
        </div>

        {pinned.length > 0 && (
          <div className="mb-5">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">
              <Pin className="w-3.5 h-3.5" /> Pinned Notices
            </p>
            <div className="space-y-3">
              {pinned.map(n => <NoticeCard key={n.id} notice={n} expanded={expanded === n.id} onToggle={() => handleExpand(n.id)} isRead={read.has(n.id)} />)}
            </div>
          </div>
        )}

        {regular.length > 0 && (
          <div>
            {pinned.length > 0 && <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">All Notices</p>}
            <div className="space-y-3">
              {regular.map(n => <NoticeCard key={n.id} notice={n} expanded={expanded === n.id} onToggle={() => handleExpand(n.id)} isRead={read.has(n.id)} />)}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="card p-16 text-center">
            <Bell className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-3" />
            <p className="text-[var(--text-muted)]">No notices found</p>
          </div>
        )}
      </div>
    </div>
  );
}
