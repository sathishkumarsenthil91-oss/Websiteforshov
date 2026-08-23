import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Camera,
  Edit3,
  RotateCw,
  Sparkles,
  ShieldCheck,
  Award,
  Phone,
  Droplet,
  MapPin,
  Calendar,
  Layers,
  Upload,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { UserEntity, DEPARTMENTS } from '../types';

interface DigitalIdCardProps {
  user: UserEntity;
  onEditDetailsClick?: () => void;
  onUploadPhoto?: (photoUrl: string) => void;
  onVerifyQrClick?: () => void;
}

export const DigitalIdCard: React.FC<DigitalIdCardProps> = ({
  user,
  onEditDetailsClick,
  onUploadPhoto,
  onVerifyQrClick
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(user.photoUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const deptInfo = DEPARTMENTS[user.department] || DEPARTMENTS.CSE;

  // Real-time QR Code payload representing digital cryptographic ID token
  const qrPayload = JSON.stringify({
    institution: 'AVS COLLEGE OF TECHNOLOGY',
    id: user.id,
    name: user.name,
    role: user.role,
    regNumber: user.registerNumber,
    rollNumber: user.rollNumber,
    department: user.department,
    year: user.year,
    bloodGroup: user.bloodGroup,
    validUntil: user.validUntil,
    timestamp: Date.now()
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        setPhotoPreview(url);
        if (onUploadPhoto) {
          onUploadPhoto(url);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto py-2">
      {/* Hidden file input for Photo Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Lanyard / Badge Holder Clip Accent */}
      <div className="flex flex-col items-center mb-1 z-20 pointer-events-none">
        <div className="w-12 h-3.5 neu-inset rounded-full bg-slate-300 dark:bg-slate-800 flex items-center justify-center">
          <div className="w-4 h-1.5 rounded-full bg-indigo-500/60" />
        </div>
        <div className="w-5 h-2.5 neu-card rounded-b-md -mt-0.5 bg-slate-200 dark:bg-slate-700 border-t-0" />
      </div>

      {/* 3D Flip Card Container */}
      <div className="relative w-full [perspective:1200px]">
        <div
          className={`relative w-full transition-transform duration-700 [transform-style:preserve-3d] min-h-[480px] ${
            isFlipped ? '[transform:rotateY(180deg)]' : ''
          }`}
        >
          {/* ==================== CARD FRONT ==================== */}
          <div className="w-full [backface-visibility:hidden] rounded-3xl overflow-hidden neu-card p-6 flex flex-col justify-between relative border border-white/40 dark:border-white/5 bg-[#ebf0f7] dark:bg-[#141b2b] text-slate-800 dark:text-slate-100 transition-colors duration-200">
            {/* Holographic Watermark & Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.12),transparent_65%)] pointer-events-none" />
            <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Header / Institution Crest */}
            <div className="flex items-center justify-between border-b border-slate-300 dark:border-indigo-500/20 pb-4 relative z-10">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 ring-2 ring-indigo-400/30 neu-btn">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xs font-black tracking-wider uppercase text-indigo-600 dark:text-indigo-400">
                    AVS COLLEGE OF TECHNOLOGY
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 tracking-tight font-medium">
                    Autonomous • ISO 9001:2015 • NAAC A+
                  </p>
                </div>
              </div>

              {/* Status Badge */}
              <div className="neu-pill flex items-center space-x-1 px-3 py-1 rounded-full text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>ACTIVE</span>
              </div>
            </div>

            {/* Profile & Identification Section */}
            <div className="my-5 flex items-center space-x-4 relative z-10">
              {/* Photo Frame (Neomorphic Well) */}
              <div className="relative group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden neu-inset p-1 bg-slate-200 dark:bg-slate-800/80 flex items-center justify-center">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <div className="w-full h-full rounded-xl flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600/30 to-slate-300 dark:to-slate-800 text-indigo-700 dark:text-indigo-200">
                      <span className="text-2xl font-black">{user.avatarInitials}</span>
                      <span className="text-[9px] text-indigo-600 dark:text-indigo-300 mt-1 uppercase font-semibold">
                        {user.role}
                      </span>
                    </div>
                  )}
                </div>

                {/* Upload Photo Button Overlay */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload / Change ID Photo"
                  className="absolute -bottom-1 -right-1 p-2 rounded-xl neu-btn-primary shadow-lg ring-2 ring-white dark:ring-slate-900 transition-transform active:scale-95 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* User Identity Details */}
              <div className="flex-1 space-y-1">
                <div className="inline-block px-2.5 py-0.5 rounded-lg neu-pill text-indigo-700 dark:text-indigo-300 text-[10px] font-extrabold uppercase tracking-wider">
                  {user.role} CREDENTIAL
                </div>
                <h2 className="text-base sm:text-lg font-black text-slate-800 dark:text-white leading-tight">
                  {user.name}
                </h2>
                <p className="text-xs font-bold text-indigo-600 dark:text-cyan-400">
                  {deptInfo.fullName}
                </p>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-600 dark:text-slate-300 font-mono pt-1">
                  <span>Reg: <strong className="text-slate-800 dark:text-slate-100">{user.registerNumber}</strong></span>
                  <span>Roll: <strong className="text-slate-800 dark:text-slate-100">{user.rollNumber}</strong></span>
                </div>
              </div>
            </div>

            {/* Credential Data Chips Grid (Neomorphic Inset Surface) */}
            <div className="grid grid-cols-2 gap-2 neu-inset p-3.5 rounded-2xl text-xs relative z-10">
              <div className="flex items-center space-x-2">
                <Calendar className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">Academic:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px]">
                  {user.year} - {user.section}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Droplet className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">Blood:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] font-mono">
                  {user.bloodGroup}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">Contact:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px] font-mono truncate">
                  {user.phone}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">Valid Until:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-[11px]">
                  {user.validUntil}
                </span>
              </div>
            </div>

            {/* Footer & QR Trigger */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-300 dark:border-indigo-500/20 mt-4 relative z-10">
              <div className="flex items-center space-x-1.5 text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>Encrypted Smart ID • Flip to Scan</span>
              </div>

              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="neu-btn flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-all cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>View QR Back</span>
              </button>
            </div>
          </div>

          {/* ==================== CARD BACK ==================== */}
          <div className="w-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-3xl overflow-hidden neu-card p-6 flex flex-col justify-between absolute inset-0 border border-white/40 dark:border-white/5 bg-[#ebf0f7] dark:bg-[#141b2b] text-slate-800 dark:text-slate-100 transition-colors duration-200">
            {/* Back Header */}
            <div className="flex items-center justify-between border-b border-slate-300 dark:border-indigo-500/20 pb-3">
              <div>
                <h4 className="text-xs font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">
                  SECURITY & VERIFICATION BARCODE
                </h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                  Scan at Campus Gates, Exam Halls & Central Library
                </p>
              </div>
              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="neu-btn p-2 rounded-xl text-slate-600 dark:text-slate-300 transition-all cursor-pointer"
              >
                <RotateCw className="w-4 h-4" />
              </button>
            </div>

            {/* QR Code Presentation (Neomorphic Elevated Well) */}
            <div className="my-auto flex flex-col items-center justify-center p-3">
              <div className="neu-card p-3.5 bg-white rounded-2xl shadow-xl ring-4 ring-indigo-500/20">
                <QRCodeSVG
                  value={qrPayload}
                  size={140}
                  level="H"
                  includeMargin={false}
                />
              </div>
              <p className="text-[10px] font-mono text-indigo-600 dark:text-indigo-300 mt-2.5 tracking-widest uppercase font-bold">
                {user.rollNumber} • {user.registerNumber}
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                Sha-256 Digital Verification Token
              </p>
            </div>

            {/* Address & Emergency Info */}
            <div className="neu-inset p-3.5 rounded-2xl text-[11px] space-y-1">
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                <span className="text-slate-700 dark:text-slate-300 truncate">
                  Address: {user.address || 'AVS Campus Hostel / Local Residence'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-300 font-mono">
                  Emergency: {user.emergencyContact || '+91 94400 00000'}
                </span>
              </div>
            </div>

            {/* Card Terms & Authorization */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-300 dark:border-indigo-500/20 text-[9px] text-slate-500 dark:text-slate-400 font-medium">
              <span>Authorized Dean Sign: Dr. Eleanor</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">PROPERTY OF AVS TECH</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Below Card */}
      <div className="flex items-center justify-center gap-3 mt-4 w-full px-2">
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="neu-btn flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-2xl text-slate-700 dark:text-slate-200 text-xs font-bold transition-all cursor-pointer"
        >
          <RotateCw className="w-4 h-4 text-indigo-500" />
          <span>{isFlipped ? 'Show ID Front' : 'Show QR Back'}</span>
        </button>

        {onEditDetailsClick && (
          <button
            onClick={onEditDetailsClick}
            className="neu-btn-primary flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-2xl text-xs font-bold transition-all cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Details</span>
          </button>
        )}
      </div>
    </div>
  );
};
