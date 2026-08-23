import React, { useState } from 'react';
import {
  X,
  QrCode,
  CheckCircle2,
  AlertTriangle,
  Search,
  Sparkles,
  ShieldCheck,
  Building,
  User,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';

export const QrScannerModal: React.FC = () => {
  const {
    isQrScannerOpen,
    closeQrScanner,
    verifyQrCode,
    qrVerificationResult,
    allUsers
  } = useCollege();

  const [manualCode, setManualCode] = useState('');

  if (!isQrScannerOpen) return null;

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualCode.trim()) {
      verifyQrCode(manualCode.trim());
    }
  };

  const handleQuickSample = (roll: string) => {
    setManualCode(roll);
    verifyQrCode(roll);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="neu-card rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-2xl neu-pill flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <QrCode className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Campus Security & Gate Scanner</h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                Digital ID & Hall Ticket Verification System
              </p>
            </div>
          </div>
          <button
            onClick={closeQrScanner}
            className="neu-btn p-2 rounded-2xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 space-y-5 overflow-y-auto max-h-[80vh]">
          {/* Scanner Viewfinder Box */}
          <div className="relative w-full aspect-square max-w-[280px] mx-auto rounded-3xl neu-inset flex flex-col items-center justify-center overflow-hidden">
            {/* Viewfinder Target Corners */}
            <div className="absolute top-4 left-4 w-7 h-7 border-t-3 border-l-3 border-indigo-500 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-7 h-7 border-t-3 border-r-3 border-indigo-500 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-7 h-7 border-b-3 border-l-3 border-indigo-500 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-7 h-7 border-b-3 border-r-3 border-indigo-500 rounded-br-lg" />

            {/* Scanning Laser Animation Line */}
            <div className="absolute left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#38bdf8] animate-laser" />

            <QrCode className="w-20 h-20 text-indigo-500/30" />
            <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 mt-3 text-center px-4">
              Align Digital ID QR Code within frame
            </p>
          </div>

          {/* Quick Test Sample Students */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Quick Test Verification (Click to Scan):
            </p>
            <div className="flex flex-wrap gap-2">
              {allUsers.slice(0, 4).map((u) => (
                <button
                  key={u.id}
                  onClick={() => handleQuickSample(u.rollNumber)}
                  className="neu-btn px-3 py-1.5 rounded-xl text-indigo-600 dark:text-indigo-300 text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer"
                >
                  <span>{u.name.split(' ')[0]}</span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">({u.rollNumber})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Manual Input Form */}
          <form onSubmit={handleManualSubmit} className="space-y-2">
            <label className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
              Or enter Student Roll Number / Register ID:
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                placeholder="e.g. 24UCS099 or 610124104001"
                className="flex-1 px-4 py-2.5 rounded-2xl neu-input text-xs font-mono"
              />
              <button
                type="submit"
                className="neu-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-md"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Verify</span>
              </button>
            </div>
          </form>

          {/* Verification Result Card */}
          {qrVerificationResult && (
            <div
              className={`p-4 rounded-2xl neu-inset transition-all ${
                qrVerificationResult.isValid
                  ? 'border-l-4 border-emerald-500'
                  : 'border-l-4 border-rose-500'
              }`}
            >
              <div className="flex items-start space-x-3">
                {qrVerificationResult.isValid ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                      {qrVerificationResult.isValid
                        ? 'SECURITY PASS: VERIFIED'
                        : 'ACCESS DENIED'}
                    </h4>
                    <span
                      className={`text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase neu-pill ${
                        qrVerificationResult.isValid
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {qrVerificationResult.isValid ? 'AUTHORIZED' : 'FLAGGED'}
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-800 dark:text-white">
                    {qrVerificationResult.studentName}
                  </p>

                  <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-600 dark:text-slate-300 font-mono pt-1">
                    <div>Roll: <strong className="text-slate-800 dark:text-white">{qrVerificationResult.rollNumber}</strong></div>
                    <div>Dept: <strong className="text-slate-800 dark:text-white">{qrVerificationResult.department}</strong></div>
                    <div>Reg: <strong className="text-slate-800 dark:text-white">{qrVerificationResult.regNumber}</strong></div>
                    <div>Valid: <strong className="text-slate-800 dark:text-white">{qrVerificationResult.validUntil}</strong></div>
                  </div>

                  <p className="text-[10px] text-slate-500 dark:text-slate-400 pt-1 leading-normal">
                    {qrVerificationResult.message}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
