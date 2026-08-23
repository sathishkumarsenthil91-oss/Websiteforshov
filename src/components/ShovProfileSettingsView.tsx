import React, { useRef } from 'react';
import {
  User,
  Shield,
  Camera,
  Image,
  LogOut,
  Mail,
  Phone,
  Droplet,
  MapPin,
  Calendar,
  Building,
  Sparkles,
  QrCode,
  Lock,
  ExternalLink
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DEPARTMENTS, USER_ROLES } from '../types';

interface ShovProfileSettingsViewProps {
  onOpenEditDetails: () => void;
}

export const ShovProfileSettingsView: React.FC<ShovProfileSettingsViewProps> = ({
  onOpenEditDetails
}) => {
  const { currentUser, logout, uploadPhoto, setPhotoSource, openQrScanner } = useCollege();
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!currentUser) return null;

  const deptInfo = DEPARTMENTS[currentUser.department] || DEPARTMENTS.CSE;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        uploadPhoto(url);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Profile Banner Card */}
      <div className="p-6 rounded-3xl neu-card relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 relative z-10">
          {/* Avatar Container */}
          <div className="relative group">
            <div className="w-28 h-28 rounded-2xl overflow-hidden neu-inset flex items-center justify-center p-1">
              {currentUser.photoUrl ? (
                <img
                  src={currentUser.photoUrl}
                  alt={currentUser.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />
              ) : (
                <div className="w-full h-full rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center font-black text-3xl text-white">
                  {currentUser.avatarInitials}
                </div>
              )}
            </div>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 p-2.5 rounded-2xl neu-btn-primary transition-transform active:scale-95 cursor-pointer shadow-md"
              title="Upload New Photo"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* Profile Identity */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="px-3 py-0.5 rounded-full neu-pill text-indigo-600 dark:text-indigo-300 font-bold text-xs">
                {USER_ROLES[currentUser.role]?.label || currentUser.role}
              </span>
              <span className="px-2.5 py-0.5 rounded-full neu-pill text-emerald-600 dark:text-emerald-400 font-semibold text-xs flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Verified Credential</span>
              </span>
            </div>

            <h2 className="text-2xl font-black text-slate-800 dark:text-white">{currentUser.name}</h2>
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{deptInfo.fullName}</p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono pt-1">
              <span>Reg: <strong className="text-slate-800 dark:text-white">{currentUser.registerNumber}</strong></span>
              <span>Roll: <strong className="text-slate-800 dark:text-white">{currentUser.rollNumber}</strong></span>
              <span>Class: <strong className="text-slate-800 dark:text-white">{currentUser.year} - {currentUser.section}</strong></span>
            </div>
          </div>
        </div>

        {/* Photo Source Controls */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
            <Image className="w-4 h-4 text-indigo-500" />
            <span>ID Photo Source:</span>
            <span className="font-bold text-indigo-600 dark:text-indigo-300">
              {currentUser.photoSource || 'GALLERY'}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPhotoSource('GALLERY')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentUser.photoSource !== 'GOOGLE'
                  ? 'neu-inset text-indigo-600 dark:text-indigo-300 font-bold'
                  : 'neu-btn text-slate-600 dark:text-slate-400'
              }`}
            >
              Custom Upload
            </button>
            <button
              onClick={() => setPhotoSource('GOOGLE')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                currentUser.photoSource === 'GOOGLE'
                  ? 'neu-inset text-indigo-600 dark:text-indigo-300 font-bold'
                  : 'neu-btn text-slate-600 dark:text-slate-400'
              }`}
            >
              Google Account Sync
            </button>
          </div>
        </div>
      </div>

      {/* Personal & Academic Details Grid */}
      <div className="p-6 rounded-3xl neu-card space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80 pb-3">
          <h3 className="font-bold text-slate-800 dark:text-white text-base">Verified Academic & Personal Information</h3>
          <button
            onClick={onOpenEditDetails}
            className="neu-btn px-3 py-1.5 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 cursor-pointer"
          >
            Edit Info
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="flex items-center space-x-3 p-3.5 rounded-2xl neu-inset">
            <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Official Email</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100 font-mono">{currentUser.email}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3.5 rounded-2xl neu-inset">
            <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Primary Contact</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100 font-mono">{currentUser.phone}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3.5 rounded-2xl neu-inset">
            <Droplet className="w-4 h-4 text-rose-500 shrink-0" />
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Blood Group</span>
              <span className="font-bold text-slate-800 dark:text-slate-100 font-mono">{currentUser.bloodGroup}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3.5 rounded-2xl neu-inset">
            <Calendar className="w-4 h-4 text-amber-500 shrink-0" />
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Credential Validity</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{currentUser.validUntil}</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3.5 rounded-2xl neu-inset sm:col-span-2">
            <Phone className="w-4 h-4 text-rose-500 shrink-0" />
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Emergency Contact</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100 font-mono">
                {currentUser.emergencyContact || '+91 94400 00000 (Parent/Guardian)'}
              </span>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3.5 rounded-2xl neu-inset sm:col-span-2">
            <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Permanent Residence Address</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                {currentUser.address || 'AVS Campus Hostels, Salem, Tamil Nadu - 636106'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Security & System Actions */}
      <div className="p-6 rounded-3xl neu-card space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-white text-base">Security & Academic System</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={openQrScanner}
            className="flex items-center justify-between p-4 rounded-2xl neu-btn text-left transition-all cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <QrCode className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">Campus Gate Scanner</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Verify digital badges & passes</p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={logout}
            className="flex items-center justify-between p-4 rounded-2xl neu-btn text-left transition-all cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <LogOut className="w-5 h-5 text-rose-500" />
              <div>
                <h4 className="text-xs font-bold text-rose-600 dark:text-rose-400">Log Out</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">End session securely</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
