'use client';
import { Phone, Shield, Wrench, Siren, Flame, AlertCircle, Heart } from 'lucide-react';

const emergency = [
  { icon: Shield, label: 'Security Office', number: '+91 98765 00002', desc: 'Gate & Community Security', color: 'bg-blue-600', pulse: true },
  { icon: Wrench, label: 'Maintenance Team', number: '+91 98765 00003', desc: 'Plumbing, Electrical, General', color: 'bg-orange-600', pulse: false },
  { icon: Heart, label: 'Ambulance', number: '108', desc: 'Emergency Medical Services', color: 'bg-red-600', pulse: true },
  { icon: Flame, label: 'Fire Department', number: '101', desc: 'Fire & Rescue Services', color: 'bg-orange-500', pulse: true },
  { icon: Shield, label: 'Police Station', number: '100', desc: 'Madhurawada Police Station', color: 'bg-indigo-600', pulse: false },
  { icon: Heart, label: 'Anil Neerukonda Hospital', number: '+91 891 285 7777', desc: '10 min away • 24/7 Emergency', color: 'bg-green-600', pulse: false },
];

export default function EmergencyPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-950/50 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">Emergency Center</h1>
        <p className="text-[var(--text-muted)] text-sm mt-2">One-tap access to all emergency contacts</p>
      </div>

      {/* SOS Button */}
      <div className="text-center mb-10">
        <a href="tel:+919876500002"
          className="inline-flex flex-col items-center justify-center w-36 h-36 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-500/40 transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse-gold"
          style={{ boxShadow: '0 0 0 0 rgba(220, 38, 38, 0.4)', animation: 'pulseGold 2s ease-in-out infinite' }}>
          <Phone className="w-10 h-10 mb-2" />
          <span className="font-bold text-lg tracking-wide">SOS</span>
          <span className="text-xs opacity-80">Call Security</span>
        </a>
        <p className="text-sm text-[var(--text-muted)] mt-4">Tap the SOS button to instantly call security</p>
      </div>

      {/* Emergency Contacts Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {emergency.map((contact, i) => (
          <a key={i} href={`tel:${contact.number}`}
            className="card p-5 flex items-center gap-4 hover:shadow-card-hover active:scale-98 transition-all cursor-pointer group">
            <div className={`w-14 h-14 ${contact.color} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${contact.pulse ? 'animate-pulse' : ''}`}>
              <contact.icon className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-[var(--text-primary)]">{contact.label}</p>
              <p className="text-xs text-[var(--text-muted)] mb-1">{contact.desc}</p>
              <p className="font-bold text-royal-800 dark:text-royal-300 text-lg">{contact.number}</p>
            </div>
            <Phone className="w-5 h-5 text-[var(--text-muted)] group-hover:text-royal-800 transition-colors" />
          </a>
        ))}
      </div>

      <div className="mt-8 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl">
        <p className="text-sm text-amber-700 dark:text-amber-400 text-center">
          ⚠️ In case of life-threatening emergency, call <strong>112</strong> (National Emergency Number) immediately.
        </p>
      </div>
    </div>
  );
}
