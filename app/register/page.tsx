'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, ChevronRight, ChevronLeft, CheckCircle2, User, Home, FileText, Eye } from 'lucide-react';

const towers = ['Tower A', 'Tower B', 'Tower C'];
const flats = Array.from({ length: 20 }, (_, i) => `${String.fromCharCode(65 + Math.floor(i/4))}-${(i % 4 + 1) * 100 + Math.floor(Math.random() * 4) + 1}`);
const ownershipTypes = ['Owner', 'Tenant', 'Co-Owner'];

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    tower: '', flatNo: '', ownershipType: 'Owner', moveInDate: '',
    idType: 'Aadhaar', idNumber: '',
  });
  const router = useRouter();

  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const steps = [
    { icon: User, label: 'Personal Info' },
    { icon: Home, label: 'Apartment' },
    { icon: FileText, label: 'Documents' },
    { icon: Eye, label: 'Review' },
  ];

  const handleSubmit = async () => {
    await new Promise(r => setTimeout(r, 1500));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-3">Registration Submitted!</h2>
          <p className="text-[var(--text-muted)] mb-8">Your registration is pending admin approval. You'll receive a confirmation email within 24 hours.</p>
          <Link href="/login" className="btn-primary justify-center">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-secondary)] flex flex-col">
      {/* Header */}
      <div className="bg-royal-gradient py-6 px-4">
        <div className="max-w-2xl mx-auto">
          <Link href="/" className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gold-gradient rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-white">Aditya Fortune Towers</span>
          </Link>
          <h1 className="font-display text-2xl font-bold text-white mb-1">Create Account</h1>
          <p className="text-royal-200 text-sm">Register as a resident of our community</p>
        </div>
      </div>

      {/* Stepper */}
      <div className="bg-white dark:bg-gray-900 border-b border-[var(--border)]">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center">
                <div className={`flex items-center gap-2 ${i < steps.length - 1 ? 'flex-1' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    step > i + 1 ? 'bg-emerald-500 text-white' :
                    step === i + 1 ? 'bg-royal-800 text-white' :
                    'bg-gray-100 dark:bg-gray-800 text-gray-400'
                  }`}>
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span className={`hidden sm:block text-xs font-medium ${
                    step === i + 1 ? 'text-royal-800 dark:text-royal-300' : 'text-[var(--text-muted)]'
                  }`}>{s.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors ${
                    step > i + 1 ? 'bg-emerald-400' : 'bg-gray-200 dark:bg-gray-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-start justify-center p-6">
        <div className="w-full max-w-2xl">
          <div className="card p-8">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-6">Personal Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">First Name *</label>
                    <input className="input-field" placeholder="Rajesh" value={form.firstName} onChange={e => update('firstName', e.target.value)} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Last Name *</label>
                    <input className="input-field" placeholder="Kumar" value={form.lastName} onChange={e => update('lastName', e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Email Address *</label>
                  <input className="input-field" type="email" placeholder="you@email.com" value={form.email} onChange={e => update('email', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Phone Number *</label>
                  <input className="input-field" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => update('phone', e.target.value)} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-6">Apartment Details</h2>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Tower *</label>
                  <select className="input-field" value={form.tower} onChange={e => update('tower', e.target.value)}>
                    <option value="">Select Tower</option>
                    {towers.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Flat Number *</label>
                  <input className="input-field" placeholder="e.g. A-301" value={form.flatNo} onChange={e => update('flatNo', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Ownership Type *</label>
                  <div className="grid grid-cols-3 gap-3">
                    {ownershipTypes.map(type => (
                      <button key={type} type="button" onClick={() => update('ownershipType', type)}
                        className={`p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                          form.ownershipType === type
                            ? 'border-royal-800 bg-royal-50 dark:bg-royal-900/30 text-royal-800 dark:text-royal-300'
                            : 'border-[var(--border)] text-[var(--text-secondary)]'
                        }`}>{type}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Move-in Date</label>
                  <input className="input-field" type="date" value={form.moveInDate} onChange={e => update('moveInDate', e.target.value)} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-6">Identity Verification</h2>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">ID Type *</label>
                  <select className="input-field" value={form.idType} onChange={e => update('idType', e.target.value)}>
                    {['Aadhaar Card', 'PAN Card', 'Passport', 'Voter ID', 'Driving License'].map(id => <option key={id}>{id}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">ID Number *</label>
                  <input className="input-field" placeholder="Enter ID number" value={form.idNumber} onChange={e => update('idNumber', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">Upload ID Proof</label>
                  <div className="border-2 border-dashed border-[var(--border)] rounded-xl p-8 text-center hover:border-royal-400 transition-colors cursor-pointer">
                    <FileText className="w-10 h-10 text-[var(--text-muted)] mx-auto mb-3" />
                    <p className="text-sm text-[var(--text-muted)]">Click to upload or drag & drop</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">PDF, PNG, JPG up to 5MB</p>
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--text-primary)] mb-6">Review & Submit</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Name', value: `${form.firstName} ${form.lastName}` },
                    { label: 'Email', value: form.email },
                    { label: 'Phone', value: form.phone },
                    { label: 'Tower', value: form.tower },
                    { label: 'Flat No.', value: form.flatNo },
                    { label: 'Ownership', value: form.ownershipType },
                    { label: 'ID Type', value: form.idType },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-2 border-b border-[var(--border)]">
                      <span className="text-sm text-[var(--text-muted)]">{label}</span>
                      <span className="text-sm font-medium text-[var(--text-primary)]">{value || '—'}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl">
                  <p className="text-sm text-amber-700 dark:text-amber-400">⚠️ Your registration will be reviewed by the admin team within 24 hours.</p>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button onClick={() => setStep(s => s - 1)} className="btn-ghost">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <Link href="/login" className="btn-ghost">Back to Login</Link>
              )}
              {step < 4 ? (
                <button onClick={() => setStep(s => s + 1)} className="btn-primary">
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={handleSubmit} className="btn-gold">
                  Submit Registration <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
