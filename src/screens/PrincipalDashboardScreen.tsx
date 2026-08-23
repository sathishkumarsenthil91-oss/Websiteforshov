import React, { useState } from 'react';
import {
  Award,
  Building,
  IdCard,
  Bell,
  User,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Users,
  CheckCircle2,
  FileText,
  QrCode,
  Lock
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DigitalIdCard } from '../components/DigitalIdCard';
import { ShovProfileSettingsView } from '../components/ShovProfileSettingsView';
import { EditPersonalDetailsDialog } from '../components/EditPersonalDetailsDialog';
import { CreateCircularDialog } from '../components/CreateCircularDialog';
import { PrincipalTab } from '../components/InstagramBottomNavBar';
import { DEPARTMENTS, DepartmentCode } from '../types';

interface PrincipalDashboardScreenProps {
  activeTab: PrincipalTab;
  onSelectTab: (tab: PrincipalTab) => void;
}

export const PrincipalDashboardScreen: React.FC<PrincipalDashboardScreenProps> = ({
  activeTab,
  onSelectTab
}) => {
  const {
    currentUser,
    allUsers,
    circulars,
    achievements,
    openQrScanner,
    uploadPhoto
  } = useCollege();

  const [isEditDetailsOpen, setIsEditDetailsOpen] = useState(false);
  const [isCreateCircularOpen, setIsCreateCircularOpen] = useState(false);

  if (!currentUser) return null;

  const totalStudents = allUsers.filter((u) => u.role === 'STUDENT').length;
  const totalStaff = allUsers.filter((u) => u.role === 'STAFF').length;
  const totalHods = allUsers.filter((u) => u.role === 'HOD').length;

  const deptCodes: DepartmentCode[] = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL'];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl neu-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Chief Executive Directorate & Dean</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">{currentUser.name}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            AVS College of Technology • Autonomous Institution • ISO 9001 & NAAC A+ Accredited
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsCreateCircularOpen(true)}
            className="neu-btn px-4 py-2.5 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Broadcast Institute Notice</span>
          </button>
        </div>
      </div>

      {/* Institutional Executive Tab */}
      {activeTab === 'INSTITUTION' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Principal Digital ID */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <DigitalIdCard
              user={currentUser}
              onEditDetailsClick={() => setIsEditDetailsOpen(true)}
              onUploadPhoto={uploadPhoto}
            />
          </div>

          {/* Right: Institutional KPIs, Accreditation & National Achievements */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Enrolled Students
                </span>
                <span className="text-xl font-black text-slate-800 dark:text-white font-mono">2,450+</span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">100% ID Verified</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Faculty Strength
                </span>
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 font-mono">168</span>
                <span className="text-[10px] text-slate-500 block">1:15 Ratio</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  NAAC Grade
                </span>
                <span className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono">A+ (3.62)</span>
                <span className="text-[10px] text-slate-500 block">Autonomous</span>
              </div>
            </div>

            {/* Recent Institutional Achievements */}
            <div className="p-5 rounded-3xl neu-card space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  College Achievements & Awards
                </h3>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">2026 Season</span>
              </div>

              <div className="space-y-2.5">
                {achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-3.5 rounded-2xl neu-inset flex items-start space-x-3"
                  >
                    <div className="w-9 h-9 rounded-2xl neu-pill text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white">{ach.title}</h4>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">({ach.department})</span>
                      </div>
                      <p className="text-[11px] text-slate-700 dark:text-slate-300">{ach.award}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">
                        Recipient: {ach.studentName} ({ach.registerNumber})
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Departments Tab */}
      {activeTab === 'DEPARTMENTS' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">All Academic Engineering Branches</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Department leadership, intake quotas, and accreditation status.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deptCodes.map((code) => {
              const dept = DEPARTMENTS[code];
              const hod = allUsers.find((u) => u.role === 'HOD' && u.department === code);

              return (
                <div
                  key={code}
                  className="p-5 rounded-2xl neu-inset space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-xl neu-pill"
                        style={{ color: dept.color }}
                      >
                        {dept.code}
                      </span>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-1">{dept.fullName}</h4>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 neu-pill px-2.5 py-1 rounded-full">
                      NBA Accredited
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300 font-mono pt-2 border-t border-slate-300/40 dark:border-slate-800/80">
                    <p>Head: <strong className="text-slate-800 dark:text-white">{hod ? hod.name : 'Dr. Senior Professor'}</strong></p>
                    <p>Contact: <strong className="text-slate-500 dark:text-slate-400">{hod ? hod.phone : '+91 94422 00000'}</strong></p>
                    <p>Intake: <strong className="text-slate-800 dark:text-white">180 Seats / Year</strong></p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Security & Audit Tab */}
      {activeTab === 'AUDIT' && (
        <div className="p-6 rounded-3xl neu-card space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Campus Security & Digital ID Verification Audit</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real-time cryptographic verification log across main gate, exam complex & labs.
              </p>
            </div>
            <button
              onClick={openQrScanner}
              className="neu-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-2 cursor-pointer shadow-md"
            >
              <QrCode className="w-4 h-4" />
              <span>Launch Gate Scanner</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="p-4 rounded-2xl neu-inset">
              <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                Total Badges Issued
              </span>
              <span className="text-xl font-black text-slate-800 dark:text-white font-mono">{allUsers.length}</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">100% Cryptographic QR</span>
            </div>
            <div className="p-4 rounded-2xl neu-inset">
              <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                Gate Scans Today
              </span>
              <span className="text-xl font-black text-cyan-600 dark:text-cyan-400 font-mono">1,894</span>
              <span className="text-[10px] text-slate-500 block">Main Arch & Library</span>
            </div>
            <div className="p-4 rounded-2xl neu-inset">
              <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                Security Flags
              </span>
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">0</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block">Zero Violations</span>
            </div>
          </div>
        </div>
      )}

      {/* Announcements Tab */}
      {activeTab === 'ANNOUNCEMENTS' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Executive Broadcasts & Policy Decrees</h3>
            <button
              onClick={() => setIsCreateCircularOpen(true)}
              className="neu-btn px-3.5 py-2 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-bold cursor-pointer"
            >
              + Create Announcement
            </button>
          </div>

          <div className="space-y-3">
            {circulars.map((circ) => (
              <div
                key={circ.id}
                className="p-4 rounded-2xl neu-inset space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                    {circ.circularNo}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">{circ.timestamp}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">{circ.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{circ.description}</p>
                <p className="text-[10px] text-slate-500 pt-1">
                  Issued By: {circ.senderName} • Target: {circ.targetDepartment} ({circ.targetRole})
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'PROFILE' && (
        <ShovProfileSettingsView
          onOpenEditDetails={() => setIsEditDetailsOpen(true)}
        />
      )}

      {/* Dialogs */}
      <EditPersonalDetailsDialog
        isOpen={isEditDetailsOpen}
        onClose={() => setIsEditDetailsOpen(false)}
      />
      <CreateCircularDialog
        isOpen={isCreateCircularOpen}
        onClose={() => setIsCreateCircularOpen(false)}
      />
    </div>
  );
};
