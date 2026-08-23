import React, { useState } from 'react';
import {
  CreditCard,
  Receipt,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  Download,
  X,
  FileText,
  DollarSign
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { FineItemEntity } from '../types';

export const FinePaymentSection: React.FC = () => {
  const { fines, payFine, currentUser } = useCollege();
  const [selectedFine, setSelectedFine] = useState<FineItemEntity | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'NET_BANKING'>('UPI');
  const [receiptToView, setReceiptToView] = useState<FineItemEntity | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'PAID'>('ALL');

  const pendingFines = fines.filter((f) => !f.isPaid);
  const paidFines = fines.filter((f) => f.isPaid);
  const totalPendingAmount = pendingFines.reduce((sum, f) => sum + f.amount, 0);

  const filteredFines =
    filter === 'PENDING'
      ? pendingFines
      : filter === 'PAID'
      ? paidFines
      : fines;

  const handleConfirmPayment = () => {
    if (selectedFine) {
      payFine(selectedFine.id, paymentMethod === 'UPI' ? 'UPI (Google Pay / PhonePe)' : paymentMethod === 'CARD' ? 'Credit/Debit Card' : 'Net Banking (SBI/HDFC)');
      setSelectedFine(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Banner */}
      <div className="p-6 rounded-3xl neu-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <CreditCard className="w-4 h-4" />
            <span>Digital Bursar & Fees Portal</span>
          </div>
          <h3 className="text-xl font-bold text-slate-800 dark:text-white">Student Academic Dues & Fines</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">
            Direct online settlement for Library late fees, laboratory equipment breakage, and examination registrations.
          </p>
        </div>

        <div className="neu-inset p-4 rounded-2xl text-right min-w-[180px]">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">
            Outstanding Balance
          </span>
          <span className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            ₹{totalPendingAmount.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">
            {pendingFines.length} pending bill(s)
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        {(['ALL', 'PENDING', 'PAID'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
              filter === tab
                ? 'neu-btn-primary shadow-md'
                : 'neu-btn text-slate-600 dark:text-slate-400'
            }`}
          >
            {tab === 'ALL' ? `All Records (${fines.length})` : tab === 'PENDING' ? `Pending Dues (${pendingFines.length})` : `Paid Receipts (${paidFines.length})`}
          </button>
        ))}
      </div>

      {/* Fines & Dues Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredFines.map((item) => (
          <div
            key={item.id}
            className={`p-5 rounded-3xl transition-all flex flex-col justify-between ${
              item.isPaid
                ? 'neu-card opacity-90'
                : 'neu-card shadow-lg ring-1 ring-indigo-500/20'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    {item.id}
                  </span>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">{item.title}</h4>
                </div>
                <span
                  className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase neu-pill ${
                    item.isPaid
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {item.isPaid ? 'PAID' : 'DUE'}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.reason}</p>

              <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-200 dark:border-slate-800/60 font-mono">
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">Due Date: {item.dueDate}</span>
                <span className="text-base font-bold text-slate-800 dark:text-white">
                  ₹{item.amount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 flex items-center justify-between">
              {item.isPaid ? (
                <button
                  onClick={() => setReceiptToView(item)}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-2xl neu-btn text-indigo-600 dark:text-indigo-300 text-xs font-semibold cursor-pointer"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>View Official Receipt ({item.receiptNo})</span>
                </button>
              ) : (
                <button
                  onClick={() => setSelectedFine(item)}
                  className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-2xl neu-btn-primary text-xs font-bold shadow-md cursor-pointer"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Pay ₹{item.amount} via UPI / Card</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Payment Checkout Modal */}
      {selectedFine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="neu-card rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Online Fee Payment</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">AVS Gateway • 256-bit Encrypted</p>
              </div>
              <button
                onClick={() => setSelectedFine(null)}
                className="neu-btn p-2 rounded-2xl text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="neu-inset p-4 rounded-2xl space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Item:</span>
                <span className="font-semibold text-slate-800 dark:text-white">{selectedFine.title}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 dark:text-slate-400">Student:</span>
                <span className="font-semibold text-slate-800 dark:text-white">{currentUser?.name} ({currentUser?.rollNumber})</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-indigo-600 dark:text-indigo-400">Total Payable:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-mono text-base">₹{selectedFine.amount}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Choose Payment Method:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'UPI', label: 'UPI / QR' },
                  { id: 'CARD', label: 'Debit Card' },
                  { id: 'NET_BANKING', label: 'Net Banking' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`py-2 px-3 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                      paymentMethod === m.id
                        ? 'neu-inset text-indigo-600 dark:text-indigo-300 font-bold'
                        : 'neu-btn text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedFine(null)}
                className="neu-btn flex-1 py-2.5 rounded-2xl text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="flex-1 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Pay ₹{selectedFine.amount}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Receipt Modal */}
      {receiptToView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="neu-card rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4 text-slate-800 dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Payment Receipt</h4>
              </div>
              <button
                onClick={() => setReceiptToView(null)}
                className="neu-btn p-2 rounded-2xl text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 neu-inset rounded-2xl space-y-3 text-xs">
              <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-3">
                <h5 className="font-bold text-slate-900 dark:text-white text-sm uppercase">AVS COLLEGE OF TECHNOLOGY</h5>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Office of Finance & Accounts • Salem</p>
                <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full neu-pill text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                  RECEIPT #{receiptToView.receiptNo}
                </span>
              </div>

              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Student Name:</span>
                  <span className="text-slate-900 dark:text-white font-bold">{currentUser?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Roll Number:</span>
                  <span className="text-slate-900 dark:text-white font-bold">{currentUser?.rollNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Description:</span>
                  <span className="text-slate-900 dark:text-white">{receiptToView.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Payment Date:</span>
                  <span className="text-slate-900 dark:text-white">{receiptToView.paidDate || 'Aug 2026'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Payment Method:</span>
                  <span className="text-slate-900 dark:text-white">{receiptToView.paymentMethod || 'Online UPI'}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-800 font-bold text-sm">
                  <span className="text-emerald-600 dark:text-emerald-400">Amount Paid:</span>
                  <span className="text-emerald-600 dark:text-emerald-400">₹{receiptToView.amount}</span>
                </div>
              </div>

              <div className="text-center pt-2 text-[10px] text-slate-500 dark:text-slate-400">
                Authorized Digital Signature • System Verified
              </div>
            </div>

            <button
              onClick={() => setReceiptToView(null)}
              className="w-full py-2.5 rounded-2xl neu-btn-primary text-xs font-bold shadow-md cursor-pointer"
            >
              Done & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
