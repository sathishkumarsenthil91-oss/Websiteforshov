import React, { useState } from 'react';
import {
  ShieldCheck,
  User,
  Mail,
  Lock,
  ArrowRight,
  GraduationCap,
  Sparkles,
  Award,
  BookOpen,
  Briefcase,
  Layers,
  Sun,
  Moon,
  CheckCircle2,
  X
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { UserRole, DepartmentCode, USER_ROLES, DEPARTMENTS } from '../types';

// Official multi-color Google Logo SVG component
const GoogleLogo = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

export const AuthScreen: React.FC = () => {
  const { login, loginWithGoogle, registerUser, allUsers, theme, toggleTheme } = useCollege();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('STUDENT');
  const [email, setEmail] = useState('student@college.edu');
  const [password, setPassword] = useState('password123');

  // Google Modal Custom Account Prompt
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleCustomEmail, setGoogleCustomEmail] = useState('onlyformyself137@gmail.com');
  const [googleCustomName, setGoogleCustomName] = useState('Chou Tzuyu');

  // Register state
  const [name, setName] = useState('');
  const [department, setDepartment] = useState<DepartmentCode>('CSE');
  const [registerNumber, setRegisterNumber] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [year, setYear] = useState('3rd Year');
  const [section, setSection] = useState('A');
  const [phone, setPhone] = useState('+91 ');
  const [bloodGroup, setBloodGroup] = useState('B+ve');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    const sampleUser = allUsers.find((u) => u.role === role);
    if (sampleUser) {
      setEmail(sampleUser.email);
    } else {
      setEmail(`${role.toLowerCase()}@college.edu`);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, selectedRole);
  };

  const handleGoogleQuickLogin = () => {
    loginWithGoogle('onlyformyself137@gmail.com', 'Chou Tzuyu', selectedRole);
  };

  const handleGoogleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleCustomEmail.trim()) return;
    loginWithGoogle(googleCustomEmail.trim(), googleCustomName.trim() || 'Google User', selectedRole);
    setShowGoogleModal(false);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    registerUser({
      email,
      name,
      role: selectedRole,
      department,
      registerNumber: registerNumber || `61012410400${Math.floor(10 + Math.random() * 90)}`,
      rollNumber: rollNumber || `24UCS0${Math.floor(10 + Math.random() * 90)}`,
      year,
      section,
      phone,
      bloodGroup,
      validUntil: 'July 2028',
      photoSource: 'GALLERY'
    });
  };

  return (
    <div className="min-h-screen bg-[#ebf0f7] dark:bg-[#0f1420] text-slate-800 dark:text-slate-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-200">
      {/* Top Bar Floating Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <button
          onClick={toggleTheme}
          className="neu-inset-sm p-1 rounded-full flex items-center space-x-1 transition-all duration-300 cursor-pointer shadow-inner border border-slate-300/40 dark:border-white/5 group"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          aria-label="Toggle Theme"
        >
          {/* Light Mode Indicator */}
          <div
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
              theme === 'light'
                ? 'neu-card text-amber-600 shadow-sm'
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-amber-500 fill-amber-500/20' : ''}`} />
            <span className="text-[10px] uppercase font-bold tracking-wider">
              Light
            </span>
          </div>

          {/* Dark Mode Indicator */}
          <div
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
              theme === 'dark'
                ? 'neu-card text-indigo-300 shadow-sm'
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
          >
            <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-indigo-400 fill-indigo-400/20' : ''}`} />
            <span className="text-[10px] uppercase font-bold tracking-wider">
              Dark
            </span>
          </div>
        </button>
      </div>

      {/* Ambient background glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/10 dark:bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-600/10 dark:bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4 relative z-10">
        <div className="mx-auto w-16 h-16 rounded-3xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-xl shadow-indigo-600/30 ring-4 ring-indigo-500/20 mb-4 neu-btn">
          <ShieldCheck className="w-9 h-9 text-white" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          SHOV DIGITAL ID
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
          Smart ID & Academic Management Ecosystem • AVS College
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg px-4 relative z-10">
        <div className="neu-card rounded-3xl p-6 sm:p-10 space-y-6">
          {/* Role Selection Tabs */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2.5 text-center">
              Select Your Academic Role
            </label>
            <div className="grid grid-cols-5 gap-1.5 p-1.5 neu-inset rounded-2xl">
              {(['STUDENT', 'STAFF', 'HOD', 'VP', 'PRINCIPAL'] as UserRole[]).map((r) => {
                const isSelected = selectedRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => handleRoleSelect(r)}
                    className={`py-2 px-1 rounded-xl text-[11px] font-black transition-all cursor-pointer ${
                      isSelected
                        ? 'neu-btn-primary shadow-lg scale-102 font-black'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
            <p className="text-center text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold mt-2.5">
              Logging in as: <strong className="text-slate-800 dark:text-white">{USER_ROLES[selectedRole].label}</strong>
            </p>
          </div>

          {/* GOOGLE ACCOUNT AUTHENTICATION BUTTON */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={handleGoogleQuickLogin}
              className="w-full py-3 px-4 rounded-2xl neu-btn-google flex items-center justify-center space-x-3 cursor-pointer group transition-all"
            >
              <GoogleLogo />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                Continue with Google
              </span>
              <span className="text-[10px] py-0.5 px-2 rounded-full neu-pill font-mono text-slate-500 dark:text-slate-400">
                SSO
              </span>
            </button>

            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                onClick={() => setShowGoogleModal(true)}
                className="text-[10px] text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium underline underline-offset-2 cursor-pointer"
              >
                Sign in with a different Google Account
              </button>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>Google Sync Enabled</span>
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-300 dark:border-slate-800 w-full" />
            <span className="bg-[#ebf0f7] dark:bg-[#141b2b] px-3 text-[10px] uppercase tracking-wider font-bold text-slate-400 shrink-0">
              Or use institutional credentials
            </span>
            <div className="border-t border-slate-300 dark:border-slate-800 w-full" />
          </div>

          {!isRegisterMode ? (
            /* Login Form */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Institutional Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl neu-input text-xs"
                    placeholder="name@college.edu"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl neu-input text-xs"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-2xl neu-btn-primary font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer mt-3"
              >
                <span>Access Digital Campus</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Instant One-Click Demo Logins */}
              <div className="pt-4 border-t border-slate-300 dark:border-slate-800">
                <p className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 tracking-wider text-center mb-2.5">
                  Quick Role Switch:
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('STUDENT');
                      login('student@college.edu', 'STUDENT');
                    }}
                    className="neu-btn p-2 rounded-2xl text-[11px] font-bold text-indigo-600 dark:text-indigo-300 cursor-pointer"
                  >
                    Student Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('STAFF');
                      login('staff@college.edu', 'STAFF');
                    }}
                    className="neu-btn p-2 rounded-2xl text-[11px] font-bold text-cyan-600 dark:text-cyan-300 cursor-pointer"
                  >
                    Faculty Demo
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole('HOD');
                      login('hod@college.edu', 'HOD');
                    }}
                    className="neu-btn p-2 rounded-2xl text-[11px] font-bold text-amber-600 dark:text-amber-300 cursor-pointer"
                  >
                    HOD Demo
                  </button>
                </div>
              </div>

              {selectedRole === 'STUDENT' && (
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
                  New Student?{' '}
                  <button
                    type="button"
                    onClick={() => setIsRegisterMode(true)}
                    className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline cursor-pointer"
                  >
                    Register New Digital ID
                  </button>
                </p>
              )}
            </form>
          ) : (
            /* Student Registration Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Full Student Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Chou Tzuyu"
                  required
                  className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@college.edu"
                  required
                  className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-2xl neu-input text-xs"
                  >
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="MECH">MECH</option>
                    <option value="CIVIL">CIVIL</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Roll Number
                  </label>
                  <input
                    type="text"
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder="24UCS099"
                    className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Year / Section
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="3rd Year"
                      className="w-2/3 px-3 py-2.5 rounded-2xl neu-input text-xs"
                    />
                    <input
                      type="text"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      placeholder="A"
                      className="w-1/3 px-3 py-2.5 rounded-2xl neu-input text-xs text-center"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Blood Group
                  </label>
                  <input
                    type="text"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    placeholder="B+ve"
                    className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-2xl neu-btn-primary font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer mt-3"
              >
                <span>Create & Activate ID</span>
                <Sparkles className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsRegisterMode(false)}
                className="w-full text-center text-xs text-slate-500 dark:text-slate-400 pt-2 hover:text-slate-800 dark:hover:text-white"
              >
                Already have an account? Sign In
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Google Account Picker Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
          <div className="neu-card rounded-3xl w-full max-w-md overflow-hidden shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800/80 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-xl neu-pill flex items-center justify-center">
                  <GoogleLogo />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">Sign in with Google</h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Choose or enter Google Account</p>
                </div>
              </div>
              <button
                onClick={() => setShowGoogleModal(false)}
                className="neu-btn p-1.5 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Presets */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                Suggested Accounts:
              </p>
              <button
                type="button"
                onClick={() => {
                  loginWithGoogle('onlyformyself137@gmail.com', 'Chou Tzuyu', selectedRole);
                  setShowGoogleModal(false);
                }}
                className="w-full p-3 rounded-2xl neu-btn text-left flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
                    CT
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">Chou Tzuyu</h4>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">onlyformyself137@gmail.com</p>
                  </div>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded-full neu-pill font-bold text-indigo-600 dark:text-indigo-400">
                  {selectedRole}
                </span>
              </button>
            </div>

            {/* Custom Google Email Form */}
            <form onSubmit={handleGoogleCustomSubmit} className="space-y-3 pt-2">
              <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                Or enter your Google Address:
              </p>
              <div>
                <input
                  type="email"
                  value={googleCustomEmail}
                  onChange={(e) => setGoogleCustomEmail(e.target.value)}
                  placeholder="your.name@gmail.com"
                  required
                  className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                />
              </div>
              <div>
                <input
                  type="text"
                  value={googleCustomName}
                  onChange={(e) => setGoogleCustomName(e.target.value)}
                  placeholder="Display Name"
                  className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                />
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGoogleModal(false)}
                  className="neu-btn flex-1 py-2.5 rounded-2xl text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="neu-btn-primary flex-1 py-2.5 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2"
                >
                  <GoogleLogo />
                  <span>Authenticate</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
