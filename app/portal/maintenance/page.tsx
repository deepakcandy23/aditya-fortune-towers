'use client';
import { useState } from 'react';
import {
  Wrench, Plus, Clock, CheckCircle2, AlertCircle, X,
  Camera, ChevronRight, MessageSquare, Star, Search, Filter,
  Droplets, Zap, Wind, Shield, Package, Wifi
} from 'lucide-react';
import { cn, formatDate } from '@/lib/utils';

const categoryConfig = [
  { key: 'Plumbing', icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-950/40' },
  { key: 'Electrical', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-950/40' },
  { key: 'AC/HVAC', icon: Wind, color: 'text-cyan-600', bg: 'bg-cyan-100 dark:bg-cyan-950/40' },
  { key: 'Security', icon: Shield, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-950/40' },
  { key: 'Housekeeping', icon: Package, color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-950/40' },
  { key: 'Internet/TV', icon: Wifi, color: 'text-purple-600', bg: 'bg-purple-100 dark:bg-purple-950/40' },
  { key: 'Carpentry', icon: Wrench, color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-950/40' },
  { key: 'Other', icon: Wrench, color: 'text-gray-600', bg: 'bg-gray-100 dark:bg-gray-800' },
];

const statusConfig: Record<string, { label: string; color: string; icon: typeof Clock }> = {
  'Submitted':   { label: 'Submitted',   color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',     icon: Clock },
  'Assigned':    { label: 'Assigned',    color: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300', icon: AlertCircle },
  'In Progress': { label: 'In Progress', color: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300', icon: Wrench },
  'Resolved':    { label: 'Resolved',    color: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',  icon: CheckCircle2 },
  'Closed':      { label: 'Closed',      color: 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400',      icon: CheckCircle2 },
};

const priorityConfig: Record<string, { label: string; color: string; dot: string }> = {
  'Urgent': { label: 'Urgent', color: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300', dot: 'bg-red-500' },
  'High':   { label: 'High',   color: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300', dot: 'bg-orange-500' },
  'Normal': { label: 'Normal', color: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300', dot: 'bg-blue-500' },
  'Low':    { label: 'Low',    color: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400', dot: 'bg-gray-400' },
};

const timelineSteps = [
  { key: 'Submitted', label: 'Request Submitted' },
  { key: 'Assigned', label: 'Assigned to Team' },
  { key: 'In Progress', label: 'Work In Progress' },
  { key: 'Resolved', label: 'Issue Resolved' },
];

const initialRequests = [
  { id: 'MR-2025-045', title: 'Bathroom Tap Dripping Constantly', category: 'Plumbing', priority: 'High', status: 'In Progress', date: new Date('2025-06-10'), flat: 'A-301', description: 'The hot water tap in the master bathroom has been dripping non-stop for 3 days. Also the pressure seems low in the shower.', assignedTo: 'Ramaiah (Plumber)', eta: 'June 17', rating: null, updates: [
    { time: '10 Jun, 10:15 AM', text: 'Request submitted successfully.' },
    { time: '10 Jun, 12:30 PM', text: 'Request reviewed and assigned to Ramaiah (plumber).' },
    { time: '11 Jun, 9:00 AM', text: 'Plumber visited and assessed issue. Spare parts ordered.' },
    { time: '13 Jun, 2:00 PM', text: 'Parts received. Repair scheduled for June 17.' },
  ]},
  { id: 'MR-2025-038', title: 'Lift B2 Making Loud Noise', category: 'Electrical', priority: 'Urgent', status: 'Assigned', date: new Date('2025-06-08'), flat: 'A-301', description: 'Lift B2 is making a loud grinding noise while operating. Please inspect immediately as it might be a safety hazard.', assignedTo: 'Srinivas (Elevator Tech)', eta: 'June 16', rating: null, updates: [
    { time: '8 Jun, 4:45 PM', text: 'Request submitted successfully.' },
    { time: '8 Jun, 6:00 PM', text: 'Escalated to elevator technician team due to urgent priority.' },
    { time: '9 Jun, 11:00 AM', text: 'Srinivas (Elevator Tech) assigned. Inspection scheduled.' },
  ]},
  { id: 'MR-2025-029', title: 'AC Not Cooling – Bedroom Unit', category: 'AC/HVAC', priority: 'Normal', status: 'Resolved', date: new Date('2025-05-28'), flat: 'A-301', description: 'Bedroom Hitachi AC is running but not cooling. Temperature reads 30°C even on max setting.', assignedTo: 'Kumar (AC Tech)', eta: 'Completed', rating: 4, updates: [
    { time: '28 May, 2:00 PM', text: 'Request submitted.' },
    { time: '29 May, 10:00 AM', text: 'Assigned to Kumar (AC technician).' },
    { time: '30 May, 3:00 PM', text: 'AC serviced and gas refilled. Unit now cooling normally.' },
    { time: '30 May, 4:00 PM', text: 'Request marked as resolved. Please rate this service.' },
  ]},
  { id: 'MR-2025-018', title: 'Light Not Working in Parking P1', category: 'Electrical', priority: 'Low', status: 'Closed', date: new Date('2025-05-10'), flat: 'A-301', description: 'Parking slot P1 tube light has been fused for a week. Very dark and unsafe at night.', assignedTo: 'Ravi (Electrician)', eta: 'Completed', rating: 5, updates: [
    { time: '10 May, 9:00 AM', text: 'Request submitted.' },
    { time: '11 May, 11:00 AM', text: 'Assigned to Ravi.' },
    { time: '12 May, 2:00 PM', text: 'Tube light replaced. Issue resolved.' },
  ]},
];

export default function MaintenancePage() {
  const [requests, setRequests] = useState(initialRequests);
  const [showForm, setShowForm] = useState(false);
  const [selectedReq, setSelectedReq] = useState<any | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [form, setForm] = useState({ title: '', category: 'Plumbing', priority: 'Normal', description: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState<Record<string, number>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1300));
    const id = 'MR-2025-' + (Math.floor(Math.random() * 900) + 100);
    const newReq = { id, title: form.title, category: form.category, priority: form.priority, status: 'Submitted', date: new Date(), flat: 'A-301', description: form.description, assignedTo: null, eta: 'TBD', rating: null, updates: [{ time: new Date().toLocaleString('en-IN'), text: 'Request submitted successfully.' }] };
    setRequests(prev => [newReq as any, ...prev]);
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setShowForm(false); setForm({ title: '', category: 'Plumbing', priority: 'Normal', description: '' }); }, 2500);
  };

  const filtered = requests.filter(r =>
    (statusFilter === 'All' || r.status === statusFilter) &&
    (r.title.toLowerCase().includes(search.toLowerCase()) || r.category.toLowerCase().includes(search.toLowerCase()))
  );

  const counts = { total: requests.length, open: requests.filter(r => !['Resolved','Closed'].includes(r.status)).length, resolved: requests.filter(r => ['Resolved','Closed'].includes(r.status)).length };

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)]">
      {/* Header */}
      <div className="bg-royal-gradient px-6 py-7">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Maintenance Requests</h1>
              <p className="text-royal-200 text-sm mt-1">Submit and track repair requests</p>
            </div>
            <button onClick={() => setShowForm(true)} className="btn-gold text-sm py-2 flex items-center gap-2">
              <Plus className="w-4 h-4" /> New Request
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Total Requests', value: counts.total, emoji: '📋' },
              { label: 'Open / Active', value: counts.open, emoji: '🔧' },
              { label: 'Resolved', value: counts.resolved, emoji: '✅' },
            ].map((s, i) => (
              <div key={i} className="glass rounded-xl p-3 text-center">
                <p className="text-lg mb-0.5">{s.emoji}</p>
                <p className="font-bold text-white text-xl">{s.value}</p>
                <p className="text-royal-200 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Search + Filter */}
        <div className="flex gap-3 mb-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search requests…" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field max-w-[160px]">
            <option value="All">All Status</option>
            {Object.keys(statusConfig).map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Request Cards */}
        <div className="space-y-3 mb-8">
          {filtered.map(req => {
            const sc = statusConfig[req.status];
            const pc = priorityConfig[req.priority];
            const catCfg = categoryConfig.find(c => c.key === req.category) || categoryConfig[0];
            const CatIcon = catCfg.icon;
            return (
              <div key={req.id} className="card p-5 cursor-pointer hover:shadow-card-hover" onClick={() => setSelectedReq(req)}>
                <div className="flex items-start gap-4">
                  <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0', catCfg.bg)}>
                    <CatIcon className={cn('w-5 h-5', catCfg.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-[var(--text-muted)] font-mono mb-0.5">{req.id}</p>
                        <h3 className="font-semibold text-[var(--text-primary)]">{req.title}</h3>
                      </div>
                      <ChevronRight className="w-5 h-5 text-[var(--text-muted)] flex-shrink-0 mt-1" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className={cn('badge text-xs', sc.color)}>{sc.label}</span>
                      <span className={cn('badge text-xs', pc.color)}>{pc.label}</span>
                      <span className="badge-royal text-xs">{req.category}</span>
                      <span className="text-xs text-[var(--text-muted)]">{formatDate(req.date)}</span>
                    </div>
                    {req.assignedTo && (
                      <p className="text-xs text-[var(--text-muted)] mt-1.5">👷 Assigned to: <span className="font-medium text-[var(--text-secondary)]">{req.assignedTo}</span> · ETA: {req.eta}</p>
                    )}
                    {req.rating && (
                      <div className="flex items-center gap-1 mt-1.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={cn('w-3.5 h-3.5', i < req.rating! ? 'text-gold-500 fill-gold-500' : 'text-gray-300')} />
                        ))}
                        <span className="text-xs text-[var(--text-muted)] ml-1">Rated</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="card p-16 text-center">
              <Wrench className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-3" />
              <p className="text-[var(--text-muted)]">No requests found</p>
            </div>
          )}
        </div>
      </div>

      {/* New Request Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative bg-[var(--bg-card)] rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="bg-royal-gradient p-5 rounded-t-2xl flex items-center justify-between">
              <div>
                <p className="text-white/70 text-xs font-medium">NEW REQUEST</p>
                <h2 className="font-display font-bold text-white text-lg">Submit Maintenance Request</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              {submitted ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
                  <p className="font-bold text-xl text-[var(--text-primary)]">Request Submitted!</p>
                  <p className="text-sm text-[var(--text-muted)] mt-1">You'll receive updates as your request is processed.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Issue Title *</label>
                    <input className="input-field" placeholder="e.g. Bathroom tap dripping" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Category *</label>
                      <select className="input-field" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                        {categoryConfig.map(c => <option key={c.key}>{c.key}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Priority *</label>
                      <select className="input-field" value={form.priority} onChange={e => setForm(p => ({ ...p, priority: e.target.value }))}>
                        {Object.keys(priorityConfig).map(p => <option key={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Detailed Description *</label>
                    <textarea className="input-field" rows={4} placeholder="Describe the issue in detail — when it started, how severe it is, any safety concerns…" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Attach Photos (Optional)</label>
                    <div className="border-2 border-dashed border-[var(--border)] rounded-xl p-6 text-center hover:border-royal-400 transition-colors cursor-pointer">
                      <Camera className="w-8 h-8 text-[var(--text-muted)] mx-auto mb-2" />
                      <p className="text-sm text-[var(--text-muted)]">Click to upload photos of the issue</p>
                      <p className="text-xs text-[var(--text-muted)] mt-1">JPG, PNG up to 5MB each</p>
                    </div>
                  </div>
                  <button type="submit" disabled={submitting} className="btn-primary w-full justify-center py-3">
                    {submitting ? '⏳ Submitting Request…' : '📤 Submit Maintenance Request'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Request Detail Modal */}
      {selectedReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedReq(null)} />
          <div className="relative bg-[var(--bg-card)] rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="bg-royal-gradient p-5 rounded-t-2xl flex items-center justify-between">
              <div>
                <p className="text-white/70 text-xs font-mono">{selectedReq.id}</p>
                <h2 className="font-display font-bold text-white text-base leading-tight">{selectedReq.title}</h2>
              </div>
              <button onClick={() => setSelectedReq(null)} className="p-1.5 rounded-lg bg-white/20 text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              {/* Status badges */}
              <div className="flex flex-wrap gap-2">
                <span className={cn('badge', statusConfig[selectedReq.status]?.color)}>{selectedReq.status}</span>
                <span className={cn('badge', priorityConfig[selectedReq.priority]?.color)}>{selectedReq.priority} Priority</span>
                <span className="badge-royal">{selectedReq.category}</span>
              </div>

              {/* Description */}
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-1.5">Description</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedReq.description}</p>
              </div>

              {/* Details */}
              {selectedReq.assignedTo && (
                <div className="bg-[var(--bg-secondary)] rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-muted)]">Assigned To</span>
                    <span className="font-medium text-[var(--text-primary)]">{selectedReq.assignedTo}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-muted)]">Expected ETA</span>
                    <span className="font-medium text-[var(--text-primary)]">{selectedReq.eta}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[var(--text-muted)]">Submitted</span>
                    <span className="font-medium text-[var(--text-primary)]">{formatDate(selectedReq.date)}</span>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">Progress Timeline</p>
                <div className="space-y-3">
                  {timelineSteps.map((step, i) => {
                    const statusOrder = ['Submitted','Assigned','In Progress','Resolved'];
                    const currentIdx = statusOrder.indexOf(selectedReq.status);
                    const stepIdx = statusOrder.indexOf(step.key);
                    const isDone = stepIdx <= currentIdx;
                    const isCurrent = stepIdx === currentIdx;
                    return (
                      <div key={step.key} className="flex items-start gap-3">
                        <div className={cn('w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                          isDone ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-700'
                        )}>
                          {isDone ? <CheckCircle2 className="w-3.5 h-3.5 text-white" /> : <div className="w-2 h-2 bg-gray-400 rounded-full" />}
                        </div>
                        <div className="flex-1">
                          <p className={cn('text-sm font-medium', isDone ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]')}>{step.label}</p>
                          {isCurrent && selectedReq.updates.slice(-1).map((u: any, j: number) => (
                            <p key={j} className="text-xs text-[var(--text-muted)] mt-0.5">{u.time} – {u.text}</p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Updates */}
              <div>
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3">All Updates</p>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {selectedReq.updates.map((u: any, i: number) => (
                    <div key={i} className="bg-[var(--bg-secondary)] rounded-lg p-3">
                      <p className="text-xs text-[var(--text-muted)] mb-0.5">{u.time}</p>
                      <p className="text-sm text-[var(--text-secondary)]">{u.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rate if Resolved */}
              {selectedReq.status === 'Resolved' && !selectedReq.rating && (
                <div className="bg-gold-50 dark:bg-gold-950/20 rounded-xl p-4">
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-3">Rate this Service</p>
                  <div className="flex gap-2">
                    {[1,2,3,4,5].map(star => (
                      <button key={star} onClick={() => setRating(p => ({ ...p, [selectedReq.id]: star }))}
                        className={cn('p-2 rounded-lg transition-all', (rating[selectedReq.id] || 0) >= star ? 'text-gold-500' : 'text-gray-300 hover:text-gold-400')}>
                        <Star className={cn('w-7 h-7', (rating[selectedReq.id] || 0) >= star && 'fill-gold-500')} />
                      </button>
                    ))}
                  </div>
                  {rating[selectedReq.id] && (
                    <button className="btn-gold text-sm py-2 mt-3">Submit Rating</button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
