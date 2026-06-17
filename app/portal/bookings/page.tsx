'use client';
import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle2, X, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const facilities = [
  { id: 1, name: 'Community Hall', icon: '🏛️', capacity: 300, desc: 'Large event space with stage and AV system', price: 2000, available: true },
  { id: 2, name: 'Meeting Room', icon: '💼', capacity: 20, desc: 'Air-conditioned conference room with projector', price: 500, available: true },
  { id: 3, name: 'Gym', icon: '🏋️', capacity: 15, desc: 'Fully equipped fitness center', price: 0, available: false },
  { id: 4, name: 'Sports Court', icon: '🏸', capacity: 10, desc: 'Badminton / Basketball court', price: 200, available: true },
  { id: 5, name: 'Terrace Garden', icon: '🌳', capacity: 50, desc: 'Open-air event space with city view', price: 1000, available: true },
];

const myBookings = [
  { id: 'BK-001', facility: 'Meeting Room', date: '2025-06-20', time: '6:00 PM - 8:00 PM', status: 'Confirmed', amount: 500 },
  { id: 'BK-002', facility: 'Community Hall', date: '2025-06-15', time: '5:00 PM - 10:00 PM', status: 'Completed', amount: 2000 },
];

export default function BookingsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [form, setForm] = useState({ date: '', startTime: '', endTime: '', purpose: '', guests: '' });
  const [booked, setBooked] = useState(false);
  const [booking, setBooking] = useState(false);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setBooking(true);
    await new Promise(r => setTimeout(r, 1500));
    setBooking(false);
    setBooked(true);
  };

  const facility = facilities.find(f => f.id === selected);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">Facility Bookings</h1>
        <p className="text-[var(--text-muted)] text-sm mt-1">Reserve community spaces for your events</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {facilities.map(f => (
          <div key={f.id} className={cn('card p-5 cursor-pointer transition-all', !f.available && 'opacity-60 cursor-not-allowed', selected === f.id && 'border-2 border-royal-800 bg-royal-50 dark:bg-royal-900/20')}>
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-[var(--text-primary)]">{f.name}</h3>
            <p className="text-xs text-[var(--text-muted)] mt-1 mb-3">{f.desc}</p>
            <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] mb-3">
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {f.capacity}</span>
              <span className="font-semibold text-royal-800 dark:text-royal-300">{f.price === 0 ? 'Free' : `₹${f.price}`}</span>
            </div>
            {f.available ? (
              <button onClick={() => setSelected(f.id === selected ? null : f.id)}
                className={cn('w-full py-2 rounded-xl text-sm font-semibold transition-all',
                  selected === f.id ? 'bg-royal-800 text-white' : 'border border-royal-800 text-royal-800 hover:bg-royal-50'
                )}>
                {selected === f.id ? 'Selected' : 'Book Now'}
              </button>
            ) : (
              <div className="w-full py-2 rounded-xl text-sm font-medium text-center text-[var(--text-muted)] bg-[var(--bg-secondary)]">Unavailable</div>
            )}
          </div>
        ))}
      </div>

      {/* Booking Form */}
      {selected && !booked && (
        <div className="card p-6 mb-8">
          <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-4">Book {facility?.name}</h2>
          <form onSubmit={handleBook} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Date *</label>
              <input className="input-field" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Number of Guests</label>
              <input className="input-field" type="number" placeholder="Expected attendees" value={form.guests} onChange={e => setForm(p => ({ ...p, guests: e.target.value }))} />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Start Time *</label>
              <input className="input-field" type="time" value={form.startTime} onChange={e => setForm(p => ({ ...p, startTime: e.target.value }))} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">End Time *</label>
              <input className="input-field" type="time" value={form.endTime} onChange={e => setForm(p => ({ ...p, endTime: e.target.value }))} required />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Purpose *</label>
              <input className="input-field" placeholder="Birthday party, meeting, etc." value={form.purpose} onChange={e => setForm(p => ({ ...p, purpose: e.target.value }))} required />
            </div>
            <div className="sm:col-span-2">
              <button type="submit" disabled={booking} className="btn-primary py-3">
                {booking ? 'Confirming...' : `Confirm Booking ${facility?.price ? `– ₹${facility.price}` : '(Free)'}`}
              </button>
            </div>
          </form>
        </div>
      )}

      {booked && (
        <div className="card p-6 mb-8 border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <p className="font-bold text-xl text-[var(--text-primary)]">Booking Confirmed!</p>
          <p className="text-[var(--text-muted)] mt-2">You'll receive a confirmation on your registered phone & email.</p>
          <button onClick={() => { setBooked(false); setSelected(null); }} className="btn-primary mt-4">Book Another</button>
        </div>
      )}

      {/* My Bookings */}
      <div className="card p-6">
        <h2 className="font-semibold text-[var(--text-primary)] mb-4">My Bookings</h2>
        <div className="space-y-3">
          {myBookings.map(b => (
            <div key={b.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
              <div className="flex-1">
                <p className="font-semibold text-sm text-[var(--text-primary)]">{b.facility}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{b.date} · {b.time}</p>
              </div>
              <div className="text-right">
                <span className={cn('badge', b.status === 'Confirmed' ? 'badge-royal' : 'badge-success')}>{b.status}</span>
                <p className="text-xs text-[var(--text-muted)] mt-1">₹{b.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
