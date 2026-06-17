'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Calendar, Clock, MapPin, Users, Plus, CheckCircle2, X,
  Camera, Share2, Search, Grid3X3, List, ChevronLeft, ChevronRight,
  Star, Heart, Flame, Flower2, Baby, Volleyball, Mic, Utensils,
  Dumbbell, Trophy, Sparkles, Bell, ArrowRight, Filter, Zap
} from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';

/* ─── Event Data ─── */
const ALL_EVENTS = [
  { id: 1, title: 'Morning Yoga & Meditation Camp', category: 'Wellness', date: '2025-06-21', time: '6:00 AM', endTime: '7:30 AM', venue: 'Garden, Tower B', organizer: 'Wellness Committee', attendees: 28, maxAttendees: 50, emoji: '🧘', description: 'Certified yoga instructor leads refreshing sessions. All levels welcome. Bring your mat and start your weekend right!', tags: ['Yoga','Wellness','Weekend'], featured: true, color: 'from-green-500 to-emerald-600' },
  { id: 2, title: 'Annual General Body Meeting 2025', category: 'Community', date: '2025-06-29', time: '6:30 PM', endTime: '9:00 PM', venue: 'Community Hall', organizer: 'RWA Committee', attendees: 156, maxAttendees: 300, emoji: '🤝', description: 'Discuss finances, upcoming projects, maintenance budget and elect new committee members. All residents must attend.', tags: ['RWA','Mandatory','Finance'], featured: true, color: 'from-blue-500 to-royal-700' },
  { id: 3, title: "Kids' Summer Fun Day & Games", category: 'Family', date: '2025-06-28', time: '10:00 AM', endTime: '1:00 PM', venue: "Children's Play Area", organizer: 'Parents Committee', attendees: 45, maxAttendees: 80, emoji: '🎉', description: 'Face painting, treasure hunt, magic show, and snacks for kids aged 4-14. Parents encouraged to participate!', tags: ['Kids','Summer','Games'], featured: false, color: 'from-pink-500 to-rose-600' },
  { id: 4, title: 'Badminton Tournament – All Towers', category: 'Sports', date: '2025-07-05', time: '7:00 AM', endTime: '12:00 PM', venue: 'Sports Court, Ground Floor', organizer: 'Sports Club', attendees: 16, maxAttendees: 32, emoji: '🏸', description: 'Inter-tower championship with singles and doubles categories. Trophy and cash prizes for winners!', tags: ['Sports','Competition','Badminton'], featured: false, color: 'from-orange-500 to-amber-600' },
  { id: 5, title: 'Diwali Grand Celebration 2025', category: 'Festival', date: '2025-10-20', time: '6:00 PM', endTime: '11:00 PM', venue: 'Community Hall & Garden', organizer: 'Cultural Committee', attendees: 0, maxAttendees: 500, emoji: '🪔', description: 'Rangoli competition, cultural performances, fireworks, and community dinner. Dress in traditional attire for prizes!', tags: ['Diwali','Festival','Celebration'], featured: true, color: 'from-yellow-500 to-orange-600' },
  { id: 6, title: 'Free Health Checkup Camp', category: 'Wellness', date: '2025-07-12', time: '9:00 AM', endTime: '1:00 PM', venue: 'Community Hall', organizer: 'Anil Neerukonda Hospital', attendees: 32, maxAttendees: 100, emoji: '🏥', description: 'Free blood sugar, BP, eye check, ECG & consultation. Organised in partnership with Anil Neerukonda Hospital.', tags: ['Health','Free','Medical'], featured: false, color: 'from-teal-500 to-cyan-600' },
  { id: 7, title: 'Antakshari & Music Night', category: 'Cultural', date: '2025-07-18', time: '7:00 PM', endTime: '9:30 PM', venue: 'Community Hall', organizer: 'Cultural Committee', attendees: 22, maxAttendees: 100, emoji: '🎵', description: 'Antakshari competition, solo performances, and group singing. Light snacks served. All ages welcome!', tags: ['Music','Antakshari','Entertainment'], featured: false, color: 'from-purple-500 to-violet-600' },
  { id: 8, title: 'Community Potluck Dinner', category: 'Social', date: '2025-07-26', time: '7:00 PM', endTime: '10:00 PM', venue: 'Garden Area, Tower A', organizer: 'Social Committee', attendees: 38, maxAttendees: 80, emoji: '🍽️', description: 'Bring your favourite home-cooked dish and share with the community. Register with your dish name!', tags: ['Food','Social','Potluck'], featured: false, color: 'from-red-500 to-rose-600' },
  { id: 9, title: 'Zumba & Morning Walk', category: 'Fitness', date: '2025-07-06', time: '6:00 AM', endTime: '7:00 AM', venue: 'Walking Track', organizer: 'Fitness Club', attendees: 19, maxAttendees: 40, emoji: '🏃', description: 'Group walk followed by 30-minute Zumba. Wear comfortable shoes and bring water. Burn calories and have fun!', tags: ['Fitness','Zumba','Morning'], featured: false, color: 'from-cyan-500 to-sky-600' },
  { id: 10, title: 'Independence Day Flag Hoisting', category: 'Community', date: '2025-08-15', time: '8:00 AM', endTime: '9:30 AM', venue: 'Main Entrance, Tower A', organizer: 'RWA Committee', attendees: 80, maxAttendees: 300, emoji: '🇮🇳', description: 'Flag hoisting, national anthem, cultural performances by children, and distribution of sweets. Come in tricolour!', tags: ['Independence Day','National','Patriotic'], featured: true, color: 'from-green-600 to-orange-500' },
  { id: 11, title: 'Photography Walk – Vizag Sunsets', category: 'Hobby', date: '2025-07-20', time: '5:30 PM', endTime: '7:30 PM', venue: 'Starts at Tower C Gate', organizer: 'Photography Club', attendees: 12, maxAttendees: 25, emoji: '📸', description: 'Guided evening photography walk around Madhurawada. Bring any camera or smartphone. Tips shared by professional photographer.', tags: ['Photography','Evening','Hobby'], featured: false, color: 'from-indigo-500 to-blue-600' },
  { id: 12, title: 'Navratri Garba Night', category: 'Festival', date: '2025-10-03', time: '7:30 PM', endTime: '11:00 PM', venue: 'Community Hall', organizer: 'Cultural Committee', attendees: 0, maxAttendees: 300, emoji: '💃', description: 'Nine nights of garba, dandiya, and traditional dance. Best traditional costume wins prizes. Dinner included.', tags: ['Navratri','Garba','Festival'], featured: true, color: 'from-fuchsia-500 to-pink-600' },
  { id: 13, title: 'Chess & Carrom Championship', category: 'Sports', date: '2025-07-13', time: '4:00 PM', endTime: '8:00 PM', venue: 'Meeting Room', organizer: 'Sports Club', attendees: 8, maxAttendees: 32, emoji: '♟️', description: 'Indoor board game championship for all ages. Separate categories for juniors (under 18) and seniors. Trophies for top 3.', tags: ['Chess','Carrom','Indoor'], featured: false, color: 'from-slate-500 to-gray-600' },
  { id: 14, title: 'Ganesh Chaturthi Celebrations', category: 'Festival', date: '2025-08-27', time: '5:00 PM', endTime: '10:00 PM', venue: 'Community Hall & Garden', organizer: 'Cultural Committee', attendees: 0, maxAttendees: 400, emoji: '🐘', description: 'Community Ganesh Chaturthi with idol installation, pooja, cultural programs, prasad distribution and aarti. All welcome!', tags: ['Ganesh Chaturthi','Festival','Puja'], featured: true, color: 'from-yellow-400 to-orange-500' },
  { id: 15, title: 'Senior Citizens\' Tea Meet', category: 'Community', date: '2025-07-09', time: '4:00 PM', endTime: '5:30 PM', venue: 'Terrace Garden', organizer: 'Welfare Committee', attendees: 14, maxAttendees: 40, emoji: '☕', description: 'A relaxed weekly get-together for senior residents — tea, snacks, conversation and light activities. Every Wednesday!', tags: ['Senior','Social','Weekly'], featured: false, color: 'from-amber-400 to-yellow-500' },
  { id: 16, title: 'Cooking Competition – Andhra Special', category: 'Social', date: '2025-07-27', time: '11:00 AM', endTime: '2:00 PM', venue: 'Community Hall Kitchen', organizer: 'Social Committee', attendees: 10, maxAttendees: 20, emoji: '👨‍🍳', description: 'Show off your culinary skills in an Andhra cuisine competition! Judged on taste, presentation, and authenticity. Prizes for top 3.', tags: ['Cooking','Competition','Andhra'], featured: false, color: 'from-red-400 to-orange-500' },
  { id: 17, title: 'EV & Solar Awareness Session', category: 'Community', date: '2025-07-14', time: '6:30 PM', endTime: '8:00 PM', venue: 'Community Hall', organizer: 'Green Committee', attendees: 20, maxAttendees: 80, emoji: '⚡', description: 'Expert talk on EV adoption, solar panel installation for apartments, and green energy subsidies available in Andhra Pradesh.', tags: ['EV','Solar','Awareness'], featured: false, color: 'from-lime-500 to-green-600' },
  { id: 18, title: 'Christmas Carol & Party Night', category: 'Festival', date: '2025-12-24', time: '7:00 PM', endTime: '11:00 PM', venue: 'Community Hall', organizer: 'Cultural Committee', attendees: 0, maxAttendees: 200, emoji: '🎄', description: 'Secret Santa gift exchange, carol singing, Christmas cake, and a special visit from Santa! For the whole family.', tags: ['Christmas','Festival','Party'], featured: false, color: 'from-red-600 to-green-700' },
];

const CATS = ['All', 'Community', 'Wellness', 'Sports', 'Festival', 'Family', 'Cultural', 'Social', 'Fitness', 'Hobby'];

const catIcons: Record<string, any> = {
  Wellness: Flower2, Community: Users, Sports: Volleyball, Festival: Flame,
  Family: Baby, Cultural: Mic, Social: Utensils, Fitness: Dumbbell, Hobby: Camera, All: Sparkles,
};
const catColors: Record<string, string> = {
  Wellness: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  Community: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
  Sports: 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300',
  Festival: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300',
  Family: 'bg-pink-100 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300',
  Cultural: 'bg-purple-100 text-purple-700 dark:bg-purple-950/50 dark:text-purple-300',
  Social: 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300',
  Fitness: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  Hobby: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
};

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAYS = ['S','M','T','W','T','F','S'];

/* ─── RSVP count hook with animation ─── */
function useCounter(target: number, duration = 1000) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      start = Math.min(start + step, target);
      setVal(Math.floor(start));
      if (start >= target) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

/* ─── Featured Event Hero Carousel ─── */
function FeaturedCarousel({ events, rsvpd, onRsvp, onOpen }: any) {
  const featured = events.filter((e: any) => e.featured);
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState(false);
  const cur = featured[idx % featured.length];

  const go = (dir: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => { setIdx(i => (i + dir + featured.length) % featured.length); setAnimating(false); }, 200);
  };

  useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [idx]);

  if (!cur) return null;
  const pct = Math.min(100, Math.round((cur.attendees / cur.maxAttendees) * 100));

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-8 group">
      <div className={cn('absolute inset-0 bg-gradient-to-br transition-all duration-700', cur.color)} style={{ opacity: 0.92 }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Floating emoji */}
      <div className="absolute top-6 right-8 text-7xl opacity-30 group-hover:opacity-50 transition-all duration-500 group-hover:scale-110 select-none">
        {cur.emoji}
      </div>

      <div className="relative p-8 min-h-[280px] flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full border border-white/30">⭐ FEATURED</span>
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">{cur.category}</span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight mb-3">{cur.title}</h2>
          <p className="text-white/80 text-sm leading-relaxed max-w-md mb-4">{cur.description}</p>
          <div className="flex flex-wrap gap-4 text-white/90 text-sm">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{formatDate(new Date(cur.date))}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{cur.time}</span>
            <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{cur.venue}</span>
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{cur.attendees}/{cur.maxAttendees}</span>
          </div>
        </div>

        <div className="flex items-end justify-between mt-6 gap-4">
          <div className="flex-1 max-w-xs">
            <div className="flex justify-between text-xs text-white/70 mb-1.5">
              <span>Seats filled</span><span className="font-bold text-white">{pct}%</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white/80 rounded-full transition-all duration-1000" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => onOpen(cur)} className="px-4 py-2.5 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium rounded-xl hover:bg-white/30 transition-all text-sm">
              Details
            </button>
            <button onClick={() => onRsvp(cur.id)}
              className={cn('px-5 py-2.5 font-bold rounded-xl text-sm transition-all',
                rsvpd[cur.id] ? 'bg-emerald-400 text-emerald-900' : 'bg-white text-gray-900 hover:bg-white/90'
              )}>
              {rsvpd[cur.id] ? '✅ RSVP\'d' : '✋ RSVP Now'}
            </button>
          </div>
        </div>
      </div>

      {/* Nav */}
      <button onClick={() => go(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 text-white rounded-full transition-all backdrop-blur-sm">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={() => go(1)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/50 text-white rounded-full transition-all backdrop-blur-sm">
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {featured.map((_: any, i: number) => (
          <button key={i} onClick={() => setIdx(i)}
            className={cn('rounded-full transition-all', i === idx % featured.length ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/40')} />
        ))}
      </div>
    </div>
  );
}

/* ─── Mini Calendar ─── */
function MiniCalendar({ events }: { events: any[] }) {
  const [current, setCurrent] = useState(new Date(2025, 5, 1));
  const year = current.getFullYear(), month = current.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: firstDay + daysInMonth }, (_, i) => i < firstDay ? null : i - firstDay + 1);
  const getEventsForDay = (d: number) => {
    const ds = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    return events.filter(e => e.date === ds);
  };
  const today = new Date();

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setCurrent(new Date(year, month-1, 1))} className="p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h3 className="font-display font-bold text-[var(--text-primary)]">{MONTHS[month]} {year}</h3>
        <button onClick={() => setCurrent(new Date(year, month+1, 1))} className="p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d, i) => <div key={i} className="text-center text-xs font-bold text-[var(--text-muted)] py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          const dayEvents = day ? getEventsForDay(day) : [];
          const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
          return (
            <div key={i} className={cn('aspect-square rounded-lg flex flex-col items-center justify-start pt-1 cursor-pointer transition-all text-xs',
              day ? 'hover:bg-[var(--bg-secondary)]' : '',
              isToday ? 'bg-royal-800 text-white rounded-lg' : ''
            )}>
              {day && (
                <>
                  <span className={cn('font-medium', isToday ? 'text-white' : 'text-[var(--text-primary)]')}>{day}</span>
                  <div className="flex gap-0.5 mt-0.5 flex-wrap justify-center">
                    {dayEvents.slice(0,3).map((ev, j) => (
                      <div key={j} className="w-1.5 h-1.5 rounded-full bg-gold-500" title={ev.title} />
                    ))}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t border-[var(--border)]">
        <p className="text-xs text-[var(--text-muted)] mb-2 font-semibold">Events this month</p>
        <div className="space-y-1.5 max-h-32 overflow-y-auto">
          {events.filter(e => {
            const d = new Date(e.date);
            return d.getMonth() === month && d.getFullYear() === year;
          }).map(e => (
            <div key={e.id} className="flex items-center gap-2 text-xs">
              <span>{e.emoji}</span>
              <span className="text-[var(--text-secondary)] truncate">{e.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Event Card ─── */
function EventCard({ event, rsvpd, onRsvp, onOpen }: any) {
  const pct = Math.min(100, Math.round((event.attendees / event.maxAttendees) * 100));
  const isFull = event.attendees >= event.maxAttendees;
  const CatIcon = catIcons[event.category] || Sparkles;
  const soon = new Date(event.date) <= new Date(Date.now() + 7 * 86400000);

  return (
    <div className="card overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      {/* Gradient header */}
      <div className={cn('h-28 bg-gradient-to-br relative overflow-hidden', event.color)}>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute bottom-3 left-4 text-4xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300">{event.emoji}</span>
        <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
          {event.featured && <span className="bg-gold-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">⭐ Featured</span>}
          {soon && !event.featured && <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><Zap className="w-3 h-3" /> Soon</span>}
        </div>
        <div className="absolute top-3 left-3">
          <span className={cn('badge text-xs backdrop-blur-sm bg-white/20 border border-white/30 text-white')}>{event.category}</span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-[var(--text-primary)] leading-tight mb-2 line-clamp-2">{event.title}</h3>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3 line-clamp-2">{event.description}</p>

        <div className="space-y-1 mb-3">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Calendar className="w-3.5 h-3.5 text-royal-800 dark:text-royal-300" />
            <span className="font-medium">{formatDate(new Date(event.date))}</span>
            <span>·</span>
            <Clock className="w-3.5 h-3.5 text-royal-800 dark:text-royal-300" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <MapPin className="w-3.5 h-3.5 text-gold-500" />
            <span className="truncate">{event.venue}</span>
          </div>
        </div>

        {/* Seats */}
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[var(--text-muted)] flex items-center gap-1"><Users className="w-3 h-3" /> {event.attendees}/{event.maxAttendees}</span>
            <span className={cn('font-bold', pct >= 80 ? 'text-red-500' : pct >= 50 ? 'text-amber-500' : 'text-emerald-600')}>{pct}%</span>
          </div>
          <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className={cn('h-full rounded-full transition-all duration-700',
              pct >= 80 ? 'bg-red-500' : pct >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
            )} style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {event.tags.slice(0,3).map((t: string) => (
            <span key={t} className="text-xs bg-[var(--bg-secondary)] text-[var(--text-muted)] px-2 py-0.5 rounded-full">#{t}</span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-auto flex gap-2">
          <button onClick={() => onRsvp(event.id)} disabled={isFull && !rsvpd[event.id]}
            className={cn('flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-1.5',
              rsvpd[event.id] ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                : isFull ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                : 'bg-royal-gradient text-white hover:opacity-90 shadow-royal'
            )}>
            {rsvpd[event.id] ? <><CheckCircle2 className="w-4 h-4" /> RSVP'd</> : isFull ? 'Sold Out' : '✋ RSVP'}
          </button>
          <button onClick={() => onOpen(event)} className="p-2.5 rounded-xl border border-[var(--border)] hover:border-royal-400 hover:bg-royal-50 dark:hover:bg-royal-900/20 transition-all">
            <ArrowRight className="w-4 h-4 text-[var(--text-muted)]" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Event Detail Modal ─── */
function EventModal({ event, rsvpd, onRsvp, volunteered, onVolunteer, onClose }: any) {
  const pct = Math.min(100, Math.round((event.attendees / event.maxAttendees) * 100));
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[var(--bg-card)] w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Hero */}
        <div className={cn('h-48 bg-gradient-to-br relative rounded-t-3xl sm:rounded-t-3xl overflow-hidden', event.color)}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full transition-all">
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-5 left-6 text-5xl drop-shadow-lg">{event.emoji}</span>
          <div className="absolute bottom-4 right-6">
            {event.featured && <span className="bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">⭐ Featured</span>}
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <div className={cn('inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full mb-2', catColors[event.category] || 'badge-royal')}>
              {event.category}
            </div>
            <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] leading-tight">{event.title}</h2>
            <p className="text-sm text-[var(--text-muted)] mt-1">Organised by {event.organizer}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Calendar, label: 'Date', val: formatDate(new Date(event.date)) },
              { icon: Clock, label: 'Time', val: `${event.time} – ${event.endTime}` },
              { icon: MapPin, label: 'Venue', val: event.venue },
              { icon: Users, label: 'Capacity', val: `${event.attendees} / ${event.maxAttendees} registered` },
            ].map((item, i) => (
              <div key={i} className="bg-[var(--bg-secondary)] rounded-2xl p-3 flex gap-2.5">
                <item.icon className="w-4 h-4 text-royal-800 dark:text-royal-300 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{item.val}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-2">About</p>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{event.description}</p>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium text-[var(--text-primary)]">Registration Status</span>
              <span className={cn('font-bold', pct >= 80 ? 'text-red-500' : 'text-emerald-600')}>{pct}% filled</span>
            </div>
            <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div className={cn('h-full rounded-full transition-all', pct >= 80 ? 'bg-red-500' : 'bg-emerald-500')}
                style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">{event.maxAttendees - event.attendees} seats remaining</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {event.tags.map((t: string) => (
              <span key={t} className="badge-royal text-xs">#{t}</span>
            ))}
          </div>

          <div className="space-y-3">
            <button onClick={() => { onRsvp(event.id); }}
              className={cn('w-full py-3.5 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2',
                rsvpd[event.id] ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
                  : 'bg-royal-gradient text-white hover:opacity-90 shadow-royal-lg'
              )}>
              {rsvpd[event.id] ? <><CheckCircle2 className="w-5 h-5" /> You&apos;re RSVP&apos;d! Tap to cancel</> : '✋ RSVP for this Event — It\'s Free!'}
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => onVolunteer(event.id)}
                className={cn('py-2.5 rounded-xl font-medium text-sm border transition-all flex items-center justify-center gap-1.5',
                  volunteered[event.id] ? 'border-gold-400 bg-gold-50 dark:bg-gold-950/30 text-gold-700' : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-gold-400'
                )}>
                {volunteered[event.id] ? '⭐ Volunteering!' : '🙋 Volunteer'}
              </button>
              <button className="py-2.5 rounded-xl font-medium text-sm border border-[var(--border)] text-[var(--text-secondary)] hover:border-royal-400 transition-all flex items-center justify-center gap-1.5">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Create Event Modal ─── */
function CreateModal({ onClose, onSubmit }: any) {
  const [form, setForm] = useState({ title: '', category: 'Community', date: '', time: '', endTime: '', venue: '', description: '', maxAttendees: '', tags: '' });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setDone(true);
    setTimeout(() => { onSubmit(form); onClose(); }, 2000);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[var(--bg-card)] w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="bg-gold-gradient p-6 rounded-t-3xl sm:rounded-t-3xl flex items-center justify-between">
          <div>
            <p className="text-white/70 text-xs font-bold uppercase tracking-wider">Community</p>
            <h2 className="font-display font-bold text-white text-xl">Suggest an Event</h2>
          </div>
          <button onClick={onClose} className="p-2 bg-black/20 hover:bg-black/40 text-white rounded-full"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          {done ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <p className="font-display font-bold text-2xl text-[var(--text-primary)]">Event Suggested! 🎉</p>
              <p className="text-[var(--text-muted)] mt-2">Submitted for admin review. You'll be notified once approved.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Event Title *</label>
                <input className="input-field" placeholder="e.g. Weekend Potluck Dinner" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Category *</label>
                  <select className="input-field" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {CATS.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Max Seats</label>
                  <input className="input-field" type="number" placeholder="50" value={form.maxAttendees} onChange={e => setForm(p => ({ ...p, maxAttendees: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Date *</label>
                  <input className="input-field" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Start Time</label>
                  <input className="input-field" type="time" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">End Time</label>
                  <input className="input-field" type="time" value={form.endTime} onChange={e => setForm(p => ({ ...p, endTime: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Venue *</label>
                <input className="input-field" placeholder="e.g. Community Hall, Tower B Garden…" value={form.venue} onChange={e => setForm(p => ({ ...p, venue: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Description *</label>
                <textarea className="input-field" rows={3} placeholder="Describe the event, what to bring, who can join…" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--text-primary)] mb-2">Tags (comma separated)</label>
                <input className="input-field" placeholder="Yoga, Morning, Wellness" value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} />
              </div>
              <div className="border-2 border-dashed border-[var(--border)] rounded-2xl p-5 text-center hover:border-gold-400 transition-colors cursor-pointer">
                <Camera className="w-7 h-7 text-[var(--text-muted)] mx-auto mb-2" />
                <p className="text-sm text-[var(--text-muted)]">Upload event photo (optional)</p>
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full justify-center py-3.5 text-base rounded-2xl">
                {loading ? '⏳ Submitting…' : '🎉 Submit Event Suggestion'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN PAGE ─── */
export default function EventsPage() {
  const [events, setEvents] = useState(ALL_EVENTS);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'grid'|'list'|'calendar'>('grid');
  const [rsvpd, setRsvpd] = useState<Record<number,boolean>>({ 2: true, 10: true });
  const [volunteered, setVolunteered] = useState<Record<number,boolean>>({});
  const [selected, setSelected] = useState<any|null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showOnlyMine, setShowOnlyMine] = useState(false);

  const totalRsvpd = Object.values(rsvpd).filter(Boolean).length;
  const upcoming = events.filter(e => new Date(e.date) >= new Date()).length;
  const rsvpdCount = useCounter(totalRsvpd);
  const upcomingCount = useCounter(upcoming);

  const filtered = events.filter(e =>
    (filter === 'All' || e.category === filter) &&
    (!showOnlyMine || rsvpd[e.id]) &&
    (e.title.toLowerCase().includes(search.toLowerCase()) ||
     e.category.toLowerCase().includes(search.toLowerCase()) ||
     e.tags.some((t: string) => t.toLowerCase().includes(search.toLowerCase())))
  );

  const toggleRsvp = (id: number) => setRsvpd(p => ({ ...p, [id]: !p[id] }));
  const toggleVolunteer = (id: number) => setVolunteered(p => ({ ...p, [id]: !p[id] }));

  const handleCreate = (form: any) => {
    const newEv = {
      id: Date.now(), title: form.title, category: form.category, date: form.date,
      time: form.time || '6:00 PM', endTime: form.endTime || '9:00 PM', venue: form.venue,
      organizer: 'Rajesh Kumar (You)', attendees: 1,
      maxAttendees: parseInt(form.maxAttendees) || 50, emoji: '🎯',
      description: form.description, tags: form.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
      featured: false, color: 'from-royal-700 to-royal-900',
    };
    setEvents(p => [newEv, ...p]);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)]">
      {/* ── Premium Hero Header ── */}
      <div className="bg-royal-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-gold-400 rounded-full translate-y-1/2" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-full">🎭 COMMUNITY EVENTS</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight">Live, Celebrate &<br />Connect Together</h1>
              <p className="text-royal-200 mt-2">Aditya Fortune Towers — {events.length} Events Lined Up</p>
            </div>
            <button onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 bg-gold-gradient text-white font-bold px-6 py-3.5 rounded-2xl hover:opacity-90 transition-all shadow-gold self-start sm:self-auto">
              <Plus className="w-5 h-5" /> Suggest Event
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Upcoming Events', value: upcomingCount, suffix: '', icon: '📅' },
              { label: 'Your RSVPs', value: rsvpdCount, suffix: '', icon: '✅' },
              { label: 'Total Community', value: 248, suffix: ' families', icon: '🏠' },
            ].map((s, i) => (
              <div key={i} className="glass rounded-2xl p-4 text-center hover:bg-white/15 transition-all">
                <p className="text-2xl mb-1">{s.icon}</p>
                <p className="font-display font-bold text-white text-2xl">{s.value}<span className="text-base">{s.suffix}</span></p>
                <p className="text-royal-200 text-xs mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* ── Featured Carousel ── */}
        <FeaturedCarousel events={events} rsvpd={rsvpd} onRsvp={toggleRsvp} onOpen={setSelected} />

        {/* ── Search, Filter, View ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="input-field pl-10 pr-4" placeholder="Search events, categories, tags…" />
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowOnlyMine(v => !v)}
              className={cn('flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all',
                showOnlyMine ? 'bg-royal-800 text-white border-royal-800' : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)]'
              )}>
              <CheckCircle2 className="w-4 h-4" /> My RSVPs
            </button>
            <div className="flex bg-[var(--bg-card)] border border-[var(--border)] rounded-xl overflow-hidden">
              {(['grid', 'list', 'calendar'] as const).map(v => (
                <button key={v} onClick={() => setView(v)}
                  className={cn('px-3 py-2.5 transition-all', view === v ? 'bg-royal-800 text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]')}>
                  {v === 'grid' ? <Grid3X3 className="w-4 h-4" /> : v === 'list' ? <List className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Category Chips ── */}
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-1">
          {CATS.map(cat => {
            const Icon = catIcons[cat] || Sparkles;
            const count = cat === 'All' ? events.length : events.filter(e => e.category === cat).length;
            if (count === 0) return null;
            return (
              <button key={cat} onClick={() => setFilter(cat)}
                className={cn('flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all border',
                  filter === cat
                    ? 'bg-royal-800 text-white border-royal-800 shadow-royal'
                    : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)] hover:border-royal-300 dark:hover:border-royal-700'
                )}>
                <Icon className="w-3.5 h-3.5" />
                {cat}
                <span className={cn('text-xs rounded-full px-1.5 py-0.5 font-bold ml-0.5',
                  filter === cat ? 'bg-white/20' : 'bg-[var(--bg-secondary)]'
                )}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* ── Main Content ── */}
        {view === 'calendar' ? (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <MiniCalendar events={filtered} />
            </div>
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-semibold text-[var(--text-primary)]">All Events ({filtered.length})</h3>
              {filtered.sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map(ev => (
                <div key={ev.id} className="card p-4 flex items-center gap-4 hover:shadow-card-hover transition-all cursor-pointer" onClick={() => setSelected(ev)}>
                  <span className="text-3xl flex-shrink-0">{ev.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[var(--text-primary)] truncate">{ev.title}</p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{formatDate(new Date(ev.date))} · {ev.time} · {ev.venue}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn('badge text-xs', catColors[ev.category] || 'badge-royal')}>{ev.category}</span>
                      <span className="text-xs text-[var(--text-muted)]"><Users className="w-3 h-3 inline" /> {ev.attendees}/{ev.maxAttendees}</span>
                    </div>
                  </div>
                  <button onClick={e => { e.stopPropagation(); toggleRsvp(ev.id); }}
                    className={cn('flex-shrink-0 text-xs px-3 py-1.5 rounded-lg font-bold transition-all',
                      rsvpd[ev.id] ? 'bg-emerald-100 text-emerald-700' : 'bg-royal-800 text-white'
                    )}>
                    {rsvpd[ev.id] ? '✅' : 'RSVP'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : view === 'list' ? (
          <div className="space-y-3">
            {filtered.map(ev => (
              <div key={ev.id} className="card p-4 flex items-center gap-4 hover:shadow-card-hover transition-all cursor-pointer" onClick={() => setSelected(ev)}>
                <div className={cn('w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center flex-shrink-0 text-2xl', ev.color)}>
                  {ev.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[var(--text-primary)] truncate">{ev.title}</p>
                    {ev.featured && <span className="badge-gold text-xs">⭐</span>}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] mt-1">
                    <span><Calendar className="w-3 h-3 inline mr-1" />{formatDate(new Date(ev.date))}</span>
                    <span><Clock className="w-3 h-3 inline mr-1" />{ev.time}</span>
                    <span><MapPin className="w-3 h-3 inline mr-1" />{ev.venue}</span>
                    <span className={cn('badge text-xs', catColors[ev.category] || 'badge-royal')}>{ev.category}</span>
                  </div>
                </div>
                <button onClick={e => { e.stopPropagation(); toggleRsvp(ev.id); }}
                  className={cn('flex-shrink-0 text-sm px-4 py-2 rounded-xl font-bold transition-all',
                    rsvpd[ev.id] ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700' : 'bg-royal-800 text-white hover:bg-royal-700'
                  )}>
                  {rsvpd[ev.id] ? '✅ RSVP\'d' : 'RSVP'}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(ev => (
              <EventCard key={ev.id} event={ev} rsvpd={rsvpd} onRsvp={toggleRsvp} onOpen={setSelected} />
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="card p-20 text-center">
            <p className="text-5xl mb-4">🎭</p>
            <p className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">No Events Found</p>
            <p className="text-[var(--text-muted)] mb-5">Try adjusting your filters or search terms</p>
            <button onClick={() => { setFilter('All'); setSearch(''); setShowOnlyMine(false); }} className="btn-primary">Clear Filters</button>
          </div>
        )}
      </div>

      {selected && <EventModal event={selected} rsvpd={rsvpd} onRsvp={toggleRsvp} volunteered={volunteered} onVolunteer={toggleVolunteer} onClose={() => setSelected(null)} />}
      {showCreate && <CreateModal onClose={() => setShowCreate(false)} onSubmit={handleCreate} />}
    </div>
  );
}
