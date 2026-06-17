'use client';
import { useState } from 'react';
import { Plus, User, Calendar, Clock, Car, CheckCircle2, X, QrCode, History } from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';

const visitorHistory = [
  { id: 'VP-001', name: 'Ramesh Gupta', phone: '+91 99001 12345', purpose: 'Friend / Family', date: '2025-06-15', time: '4:30 PM', status: 'Checked In', vehicle: 'AP 28 AB 1234' },
  { id: 'VP-002', name: 'Amazon Delivery', phone: '+91 98001 00000', purpose: 'Delivery', date: '2025-06-14', time: '11:00 AM', status: 'Completed', vehicle: 'N/A' },
  { id: 'VP-003', name: 'Plumber - Shankar', phone: '+91 97001 55566', purpose: 'Maintenance Work', date: '2025-06-12', time: '9:00 AM', status: 'Completed', vehicle: 'N/A' },
  { id: 'VP-004', name: 'Priya Reddy', phone: '+91 96001 77788', purpose: 'Friend / Family', date: '2025-06-10', time: '7:00 PM', status: 'Completed', vehicle: 'AP 31 XY 5678' },
];

const statusConfig: Record<string, string> = {
  'Checked In': 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
  'Completed': 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  'Pending': 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
};

export default function VisitorsPage() {
  const [showForm, setShowForm] = useState(false);
  const [pass, setPass] = useState<{ name: string; code: string } | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', purpose: '', date: '', time: '', vehicle: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);
    const code = 'AFT-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    setPass({ name: form.name, code });
    setShowForm(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">Visitor Management</h1>
          <p className="text-[var(--text-muted)] text-sm mt-1">Pre-approve and track your visitors</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary text-sm py-2">
          <Plus className="w-4 h-4" /> Add Visitor
        </button>
      </div>

      {/* Generated Pass */}
      {pass && (
        <div className="card p-6 mb-6 border-2 border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-950/30">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-xl border-2 border-green-300 flex items-center justify-center">
                <QrCode className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-green-600 mb-1">VISITOR PASS GENERATED</p>
                <p className="font-bold text-[var(--text-primary)] text-lg">{pass.name}</p>
                <p className="font-mono text-xl font-bold text-green-600">{pass.code}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">Share this code with your visitor for gate entry</p>
              </div>
            </div>
            <button onClick={() => setPass(null)} className="p-1 rounded-lg hover:bg-green-100">
              <X className="w-4 h-4 text-green-600" />
            </button>
          </div>
        </div>
      )}

      {/* Add Visitor Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowForm(false)} />
          <div className="relative bg-[var(--bg-card)] rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">Pre-Approve Visitor</h2>
              <button onClick={() => setShowForm(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <X className="w-5 h-5 text-[var(--text-muted)]" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Visitor Name *</label>
                <input className="input-field" placeholder="Full name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Phone Number *</label>
                <input className="input-field" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Purpose of Visit *</label>
                <select className="input-field" value={form.purpose} onChange={e => setForm(p => ({ ...p, purpose: e.target.value }))} required>
                  <option value="">Select purpose</option>
                  {['Friend / Family', 'Delivery', 'Maintenance Work', 'Medical', 'Business', 'Other'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Expected Date *</label>
                  <input className="input-field" type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Expected Time</label>
                  <input className="input-field" type="time" value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Vehicle Number (Optional)</label>
                <input className="input-field" placeholder="AP XX XX XXXX" value={form.vehicle} onChange={e => setForm(p => ({ ...p, vehicle: e.target.value }))} />
              </div>
              <button type="submit" disabled={submitting} className="btn-primary w-full justify-center py-3">
                {submitting ? 'Generating Pass...' : 'Generate Visitor Pass'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Visitor History */}
      <div className="card p-6">
        <h2 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <History className="w-5 h-5" /> Visitor History
        </h2>
        <div className="space-y-3">
          {visitorHistory.map(v => (
            <div key={v.id} className="flex items-center gap-4 p-4 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
              <div className="w-10 h-10 bg-royal-100 dark:bg-royal-900/30 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-royal-800 dark:text-royal-300" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{v.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{v.purpose} · {v.date} · {v.time}</p>
                {v.vehicle !== 'N/A' && <p className="text-xs text-[var(--text-muted)]">🚗 {v.vehicle}</p>}
              </div>
              <span className={cn('badge', statusConfig[v.status])}>{v.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
