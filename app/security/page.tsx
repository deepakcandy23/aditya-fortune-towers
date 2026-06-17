'use client';
import Link from 'next/link';
import { Shield, UserCheck, LogIn, QrCode, Clock, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import FortuneAssistant from '@/components/chat/FortuneAssistant';

const visitorQueue = [
  { id: 'AFT-A1B2C3', name: 'Ramesh Gupta', flat: 'A-301', purpose: 'Friend / Family', status: 'Waiting', time: '4:28 PM' },
  { id: 'AFT-D4E5F6', name: 'Amazon Delivery', flat: 'B-205', purpose: 'Delivery', status: 'Approved', time: '4:15 PM' },
  { id: 'AFT-G7H8I9', name: 'Sunil Plumber', flat: 'C-102', purpose: 'Maintenance', status: 'Waiting', time: '4:05 PM' },
];

export default function SecurityPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)]">
      {/* Header */}
      <header className="bg-royal-gradient text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gold-gradient rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold">Security Dashboard</p>
            <p className="text-royal-200 text-xs">Gate 1 · {user?.name}</p>
          </div>
        </div>
        <button onClick={logout} className="text-white/70 hover:text-white text-sm transition-colors">Logout</button>
      </header>

      <div className="max-w-3xl mx-auto p-6 space-y-6">
        {/* QR Scanner */}
        <div className="card p-6 text-center">
          <div className="w-20 h-20 bg-royal-100 dark:bg-royal-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <QrCode className="w-10 h-10 text-royal-800 dark:text-royal-300" />
          </div>
          <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-2">Scan Visitor Pass</h2>
          <p className="text-[var(--text-muted)] text-sm mb-4">Scan the QR code or enter the visitor pass code manually</p>
          <div className="flex gap-3 max-w-sm mx-auto">
            <input className="input-field flex-1" placeholder="Enter pass code (e.g. AFT-XXXXXX)" />
            <button className="btn-primary">Verify</button>
          </div>
        </div>

        {/* Visitor Queue */}
        <div className="card p-6">
          <h2 className="font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" /> Visitor Queue
          </h2>
          <div className="space-y-3">
            {visitorQueue.map(v => (
              <div key={v.id} className="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-secondary)]">
                <div className="w-10 h-10 bg-royal-100 dark:bg-royal-900/30 rounded-full flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-royal-800 dark:text-royal-300" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-[var(--text-primary)]">{v.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">Flat: {v.flat} · {v.purpose} · {v.time}</p>
                  <p className="text-xs font-mono text-royal-800 dark:text-royal-300 mt-0.5">{v.id}</p>
                </div>
                <div className="flex gap-2">
                  {v.status === 'Waiting' ? (
                    <>
                      <button className="flex items-center gap-1 text-xs bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-200 transition-colors font-semibold">
                        <LogIn className="w-3.5 h-3.5" /> Allow
                      </button>
                      <button className="text-xs bg-red-100 text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-200 transition-colors font-semibold">
                        Deny
                      </button>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 text-xs badge-success">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Entry/Exit Log */}
        <div className="card p-6">
          <h2 className="font-semibold text-[var(--text-primary)] mb-4">Today's Entry/Exit Log</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-[var(--border)]">
                  {['Name', 'Flat', 'Entry', 'Exit', 'Status'].map(h => (
                    <th key={h} className="pb-2 pr-4 text-[var(--text-muted)] font-medium text-xs">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {[
                  { name: 'Priya Reddy', flat: 'B-201', entry: '10:30 AM', exit: '12:15 PM', status: 'Exited' },
                  { name: 'Swiggy Delivery', flat: 'A-301', entry: '1:05 PM', exit: '1:10 PM', status: 'Exited' },
                  { name: 'Ramesh Gupta', flat: 'A-301', entry: '4:30 PM', exit: '—', status: 'Inside' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-[var(--bg-secondary)] transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-[var(--text-primary)]">{row.name}</td>
                    <td className="py-2.5 pr-4 text-[var(--text-muted)]">{row.flat}</td>
                    <td className="py-2.5 pr-4 text-emerald-600 font-medium">{row.entry}</td>
                    <td className="py-2.5 pr-4 text-red-500 font-medium">{row.exit}</td>
                    <td className="py-2.5">
                      <span className={row.status === 'Inside' ? 'badge-success' : 'badge text-gray-600 bg-gray-100 dark:bg-gray-800 dark:text-gray-400'}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <FortuneAssistant />
    </div>
  );
}
