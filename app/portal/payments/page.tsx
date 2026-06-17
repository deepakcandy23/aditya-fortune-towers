'use client';
import { useState } from 'react';
import { CreditCard, Download, CheckCircle2, Clock, AlertCircle, Smartphone, Building, X } from 'lucide-react';
import { cn, formatDate, formatCurrency } from '@/lib/utils';

const paymentHistory = [
  { id: 'PAY-2025-006', month: 'May 2025', amount: 2500, dueDate: '2025-05-20', paidDate: '2025-05-18', method: 'UPI', status: 'Paid', txnId: 'UPI202505181234' },
  { id: 'PAY-2025-005', month: 'April 2025', amount: 2500, dueDate: '2025-04-20', paidDate: '2025-04-19', method: 'Credit Card', status: 'Paid', txnId: 'CC202504191234' },
  { id: 'PAY-2025-004', month: 'March 2025', amount: 2500, dueDate: '2025-03-20', paidDate: '2025-03-25', method: 'Net Banking', status: 'Paid', txnId: 'NB202503251234' },
  { id: 'PAY-2025-003', month: 'February 2025', amount: 2500, dueDate: '2025-02-20', paidDate: '2025-02-21', method: 'UPI', status: 'Paid', txnId: 'UPI202502211234' },
];

export default function PaymentsPage() {
  const [showModal, setShowModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | null>(null);
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePay = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
    setPaid(true);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">Maintenance Payments</h1>
        <p className="text-[var(--text-muted)] text-sm mt-1">Pay your dues and track payment history</p>
      </div>

      {/* Due Card */}
      <div className="bg-royal-gradient rounded-2xl p-6 mb-6 text-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-royal-200 text-sm mb-1">Current Month Due – June 2025</p>
            <p className="font-display text-4xl font-bold">{formatCurrency(2500)}</p>
            <div className="flex items-center gap-2 mt-2">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              <p className="text-amber-300 text-sm">Due by <strong>June 20, 2025</strong></p>
            </div>
          </div>
          <button onClick={() => setShowModal(true)}
            className="bg-gold-gradient text-white font-bold px-8 py-3.5 rounded-xl hover:scale-105 transition-transform shadow-gold">
            Pay Now →
          </button>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
          {[
            { label: 'Maintenance', amount: '2,000' },
            { label: 'Sinking Fund', amount: '300' },
            { label: 'Water Charges', amount: '200' },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-royal-200 text-xs">{item.label}</p>
              <p className="font-bold text-sm">₹{item.amount}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowModal(false); setPaid(false); }} />
          <div className="relative bg-[var(--bg-card)] rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-xl text-[var(--text-primary)]">Pay ₹2,500</h2>
              <button onClick={() => { setShowModal(false); setPaid(false); }} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <X className="w-5 h-5 text-[var(--text-muted)]" />
              </button>
            </div>

            {paid ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                <p className="font-bold text-xl text-[var(--text-primary)]">Payment Successful!</p>
                <p className="text-[var(--text-muted)] mt-2">Transaction ID: AFT-TXN-{Date.now().toString().slice(-8)}</p>
                <p className="text-sm text-emerald-600 mt-1">Receipt sent to your email</p>
              </div>
            ) : (
              <>
                <div className="space-y-3 mb-6">
                  {[
                    { key: 'upi', icon: Smartphone, label: 'UPI Payment', desc: 'PhonePe, GPay, Paytm' },
                    { key: 'card', icon: CreditCard, label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                    { key: 'netbanking', icon: Building, label: 'Net Banking', desc: 'All major banks supported' },
                  ].map(method => (
                    <button key={method.key} onClick={() => setPaymentMethod(method.key as typeof paymentMethod)}
                      className={cn(
                        'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left',
                        paymentMethod === method.key
                          ? 'border-royal-800 bg-royal-50 dark:bg-royal-900/30'
                          : 'border-[var(--border)] hover:border-royal-300'
                      )}>
                      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center',
                        paymentMethod === method.key ? 'bg-royal-800 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                      )}>
                        <method.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-[var(--text-primary)]">{method.label}</p>
                        <p className="text-xs text-[var(--text-muted)]">{method.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">UPI ID</label>
                    <input className="input-field" placeholder="yourname@upi" value={upiId} onChange={e => setUpiId(e.target.value)} />
                  </div>
                )}

                <button onClick={handlePay} disabled={!paymentMethod || processing}
                  className={cn('w-full py-3 rounded-xl font-bold text-white transition-all',
                    paymentMethod ? 'bg-royal-800 hover:bg-royal-700' : 'bg-gray-300 cursor-not-allowed'
                  )}>
                  {processing ? 'Processing...' : `Pay ${formatCurrency(2500)}`}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* History */}
      <div className="card p-6">
        <h2 className="font-semibold text-[var(--text-primary)] mb-4">Payment History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-[var(--border)]">
                {['Month', 'Amount', 'Method', 'Paid On', 'Status', 'Receipt'].map(h => (
                  <th key={h} className="pb-3 pr-4 text-[var(--text-muted)] font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {paymentHistory.map(p => (
                <tr key={p.id} className="hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 pr-4 font-medium text-[var(--text-primary)]">{p.month}</td>
                  <td className="py-3 pr-4 font-semibold">{formatCurrency(p.amount)}</td>
                  <td className="py-3 pr-4 text-[var(--text-muted)]">{p.method}</td>
                  <td className="py-3 pr-4 text-[var(--text-muted)]">{p.paidDate}</td>
                  <td className="py-3 pr-4"><span className="badge-success">Paid</span></td>
                  <td className="py-3">
                    <button className="flex items-center gap-1 text-xs text-royal-800 dark:text-royal-300 hover:underline">
                      <Download className="w-3.5 h-3.5" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
