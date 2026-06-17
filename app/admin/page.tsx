'use client';
import { Users, Wrench, CreditCard, UserCheck, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const kpis = [
  { icon: Building2, label: 'Total Units', value: '248', delta: '+3 new', trend: 'up', color: 'text-royal-700', bg: 'bg-royal-100 dark:bg-royal-900/30' },
  { icon: Users, label: 'Active Residents', value: '231', delta: '93.1% occupancy', trend: 'up', color: 'text-emerald-700', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
  { icon: Wrench, label: 'Open Complaints', value: '12', delta: '-4 from last week', trend: 'down', color: 'text-orange-700', bg: 'bg-orange-100 dark:bg-orange-900/30' },
  { icon: CreditCard, label: 'Collections (June)', value: formatCurrency(412500), delta: '82.5% collected', trend: 'up', color: 'text-purple-700', bg: 'bg-purple-100 dark:bg-purple-900/30' },
];

const recentResidents = [
  { name: 'Arun Sharma', flat: 'C-501', email: 'arun@email.com', status: 'Pending', date: 'Jun 15' },
  { name: 'Kavitha Rao', flat: 'A-204', email: 'kavitha@email.com', status: 'Approved', date: 'Jun 14' },
  { name: 'Sunil Gupta', flat: 'B-305', email: 'sunil@email.com', status: 'Pending', date: 'Jun 13' },
  { name: 'Meena Devi', flat: 'A-102', email: 'meena@email.com', status: 'Approved', date: 'Jun 12' },
];

const recentComplaints = [
  { id: 'MR-012', title: 'Water leakage in basement parking', category: 'Plumbing', priority: 'High', status: 'In Progress', flat: 'Common Area' },
  { id: 'MR-011', title: 'CCTV Camera 3B not working', category: 'Security', priority: 'Urgent', status: 'Assigned', flat: 'Tower B' },
  { id: 'MR-010', title: 'Garden lights not working', category: 'Electrical', priority: 'Low', status: 'Submitted', flat: 'Common Area' },
  { id: 'MR-009', title: 'Sewage smell near lift lobby', category: 'Housekeeping', priority: 'High', status: 'In Progress', flat: 'Tower A G/F' },
];

const monthlyStats = [
  { month: 'Jan', collections: 380000, complaints: 18 },
  { month: 'Feb', collections: 395000, complaints: 15 },
  { month: 'Mar', collections: 405000, complaints: 22 },
  { month: 'Apr', collections: 398000, complaints: 14 },
  { month: 'May', collections: 420000, complaints: 16 },
  { month: 'Jun', collections: 412500, complaints: 12 },
];

const maxCollections = Math.max(...monthlyStats.map(s => s.collections));

export default function AdminDashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <div key={i} className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              {kpi.trend === 'up'
                ? <TrendingUp className="w-4 h-4 text-emerald-500" />
                : <TrendingDown className="w-4 h-4 text-red-500" />
              }
            </div>
            <p className="text-xl font-bold text-[var(--text-primary)]">{kpi.value}</p>
            <p className="text-sm text-[var(--text-secondary)]">{kpi.label}</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">{kpi.delta}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Collections Chart */}
        <div className="card p-6">
          <h2 className="font-semibold text-[var(--text-primary)] mb-4">Monthly Collections (2025)</h2>
          <div className="flex items-end gap-3 h-40">
            {monthlyStats.map((s, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full relative flex flex-col justify-end" style={{ height: '128px' }}>
                  <div
                    className="w-full bg-royal-gradient rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${(s.collections / maxCollections) * 100}%` }}
                    title={formatCurrency(s.collections)}
                  />
                </div>
                <span className="text-xs text-[var(--text-muted)]">{s.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Complaint Categories */}
        <div className="card p-6">
          <h2 className="font-semibold text-[var(--text-primary)] mb-4">Complaint Status Overview</h2>
          <div className="space-y-4">
            {[
              { label: 'Resolved', count: 48, total: 60, color: 'bg-emerald-500' },
              { label: 'In Progress', count: 8, total: 60, color: 'bg-blue-500' },
              { label: 'Assigned', count: 3, total: 60, color: 'bg-amber-500' },
              { label: 'Submitted', count: 1, total: 60, color: 'bg-red-500' },
            ].map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--text-secondary)]">{s.label}</span>
                  <span className="font-semibold text-[var(--text-primary)]">{s.count}</span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full ${s.color} rounded-full transition-all`}
                    style={{ width: `${(s.count / s.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Registrations */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[var(--text-primary)]">Pending Approvals</h2>
            <span className="badge-warning">2 pending</span>
          </div>
          <div className="space-y-3">
            {recentResidents.map((r, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
                <div className="w-9 h-9 bg-royal-gradient rounded-full flex items-center justify-center text-white font-bold text-xs">
                  {r.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-sm text-[var(--text-primary)]">{r.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.flat} · {r.date}</p>
                </div>
                {r.status === 'Pending' ? (
                  <div className="flex gap-2">
                    <button className="w-7 h-7 bg-emerald-100 hover:bg-emerald-200 rounded-lg flex items-center justify-center transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </button>
                    <button className="w-7 h-7 bg-red-100 hover:bg-red-200 rounded-lg flex items-center justify-center transition-colors">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                ) : (
                  <span className="badge-success">Approved</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[var(--text-primary)]">Active Complaints</h2>
            <span className="badge-danger">12 open</span>
          </div>
          <div className="space-y-3">
            {recentComplaints.map((c, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                  c.priority === 'Urgent' ? 'bg-red-500' :
                  c.priority === 'High' ? 'bg-orange-500' : 'bg-green-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">{c.title}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="badge-royal">{c.category}</span>
                    <span className="text-xs text-[var(--text-muted)]">{c.flat}</span>
                  </div>
                </div>
                <button className="text-xs text-royal-800 dark:text-royal-300 hover:underline whitespace-nowrap">Assign</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
