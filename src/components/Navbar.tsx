import React from 'react';
import {
  ShieldCheck,
  QrCode,
  LogOut,
  UserCheck,
  Sparkles,
  MessageSquare,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { UserRole, USER_ROLES } from '../types';

export const Navbar: React.FC = () => {
  const { currentUser, login, logout, openQrScanner, theme, toggleTheme } = useCollege();

  if (!currentUser) return null;

  const handleRoleQuickSwitch = (role: UserRole) => {
    login(`${role.toLowerCase()}@college.edu`, role);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#ebf0f7]/95 dark:bg-[#0f1420]/95 backdrop-blur-xl border-b border-slate-300/60 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand / Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-2 ring-indigo-500/20 neu-btn">
            <span className="font-black text-lg tracking-wider text-white">S</span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-black text-lg text-slate-800 dark:text-white tracking-wider">SHOV</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-indigo-600/15 dark:bg-indigo-600/30 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
              Smart Digital ID & Academic Management System
            </p>
          </div>
        </div>

        {/* Center: Fast Role Switcher (Neomorphic Soft Inset Well) */}
        <div className="hidden lg:flex items-center space-x-1 neu-inset rounded-2xl p-1.5">
          <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 px-2">
            Role Switch:
          </span>
          {(['STUDENT', 'STAFF', 'HOD', 'VP', 'PRINCIPAL'] as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => handleRoleQuickSwitch(r)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                currentUser.role === r
                  ? 'neu-btn-primary shadow-md scale-102 font-black'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Right: Actions (Theme Switcher, Scanner, Profile & Logout) */}
        <div className="flex items-center space-x-2.5">
          {/* Floating Theme Toggle Switch */}
          <div className="relative">
            <button
              onClick={toggleTheme}
              className="neu-inset-sm p-1 rounded-full flex items-center space-x-1 transition-all duration-300 cursor-pointer shadow-inner border border-slate-300/40 dark:border-white/5 group"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode (toggles .dark on body)`}
              aria-label="Toggle Theme"
            >
              {/* Light Mode Indicator */}
              <div
                className={`flex items-center space-x-1 px-2 py-1 rounded-full text-[11px] font-bold transition-all duration-300 ${
                  theme === 'light'
                    ? 'neu-card text-amber-600 shadow-sm'
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-amber-500 fill-amber-500/20' : ''}`} />
                <span className={`text-[10px] uppercase font-bold tracking-wider ${theme === 'light' ? 'inline' : 'hidden sm:inline'}`}>
                  Light
                </span>
              </div>

              {/* Dark Mode Indicator */}
              <div
                className={`flex items-center space-x-1 px-2 py-1 rounded-full text-[11px] font-bold transition-all duration-300 ${
                  theme === 'dark'
                    ? 'neu-card text-indigo-300 shadow-sm'
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-indigo-400 fill-indigo-400/20' : ''}`} />
                <span className={`text-[10px] uppercase font-bold tracking-wider ${theme === 'dark' ? 'inline' : 'hidden sm:inline'}`}>
                  Dark
                </span>
              </div>
            </button>
          </div>

          {/* Gate Scanner Button */}
          <button
            onClick={openQrScanner}
            className="neu-btn flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-indigo-600 dark:text-indigo-300 text-xs font-bold transition-all cursor-pointer"
            title="Scan ID QR Code"
          >
            <QrCode className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="hidden md:inline">Scan ID</span>
          </button>

          {/* Current User Badge */}
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-300 dark:border-slate-800">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center font-black text-xs text-white shadow-sm">
              {currentUser.avatarInitials}
            </div>
            <div className="hidden sm:block text-left">
              <span className="text-xs font-bold text-slate-800 dark:text-white block leading-tight">
                {currentUser.name.split(' ')[0]}
              </span>
              <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 block uppercase">
                {currentUser.role}
              </span>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="neu-btn p-2 rounded-xl text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400 transition-colors cursor-pointer"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
