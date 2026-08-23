import React, { useState } from 'react';
import {
  BookOpen,
  FileCheck,
  User,
  Bell,
  CheckCircle2,
  AlertTriangle,
  Send,
  Sparkles,
  Users,
  ShieldCheck,
  Check,
  X,
  MessageSquare
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DigitalIdCard } from '../components/DigitalIdCard';
import { ShovProfileSettingsView } from '../components/ShovProfileSettingsView';
import { EditPersonalDetailsDialog } from '../components/EditPersonalDetailsDialog';
import { CreateCircularDialog } from '../components/CreateCircularDialog';
import { HodTab } from '../components/InstagramBottomNavBar';

interface HodDashboardScreenProps {
  activeTab: HodTab;
  onSelectTab: (tab: HodTab) => void;
}

export const HodDashboardScreen: React.FC<HodDashboardScreenProps> = ({
  activeTab,
  onSelectTab
}) => {
  const {
    currentUser,
    allUsers,
    complaints,
    resolveComplaint,
    circulars,
    uploadPhoto,
    openChat
  } = useCollege();

  const [isEditDetailsOpen, setIsEditDetailsOpen] = useState(false);
  const [isCreateCircularOpen, setIsCreateCircularOpen] = useState(false);
  const [resolutionInput, setResolutionInput] = useState<{ [id: string]: string }>({});

  if (!currentUser) return null;

  // Department faculty
  const deptFaculty = allUsers.filter(
    (u) => u.role === 'STAFF' && u.department === currentUser.department
  );

  // Department students
  const deptStudents = allUsers.filter(
    (u) => u.role === 'STUDENT' && u.department === currentUser.department
  );

  // Department complaints forwarded by staff
  const deptComplaints = complaints.filter(
    (c) => c.department === currentUser.department
  );

  // Department circulars
  const deptCirculars = circulars.filter(
    (c) => c.senderRole === 'HOD' || c.targetDepartment === currentUser.department
  );

  const handleResolve = (complaintId: string) => {
    const note = resolutionInput[complaintId] || 'Reviewed by HOD. Corrective measures taken.';
    resolveComplaint(complaintId, note);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl neu-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Head of Department Directorate</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">{currentUser.name}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentUser.department} Department • ID: {currentUser.registerNumber} • Tenured Head
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsCreateCircularOpen(true)}
            className="neu-btn px-4 py-2.5 rounded-2xl text-amber-600 dark:text-amber-400 text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Publish Department Notice</span>
          </button>
        </div>
      </div>

      {/* Overview Tab */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: HOD Digital ID Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <DigitalIdCard
              user={currentUser}
              onEditDetailsClick={() => setIsEditDetailsOpen(true)}
              onUploadPhoto={uploadPhoto}
            />
          </div>

          {/* Right: Department Health Metrics & Grievance Alerts */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Department Faculty
                </span>
                <span className="text-xl font-black text-slate-800 dark:text-white font-mono">{deptFaculty.length} Staff</span>
                <span className="text-[10px] text-slate-500 block">Professors & TAs</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Total Students
                </span>
                <span className="text-xl font-black text-indigo-600 dark:text-indigo-400 font-mono">{deptStudents.length}</span>
                <span className="text-[10px] text-slate-500 block">Years 1 to 4</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Pending Grievances
                </span>
                <span className="text-xl font-black text-rose-600 dark:text-rose-400 font-mono">
                  {deptComplaints.filter((c) => c.status !== 'RESOLVED').length}
                </span>
                <span className="text-[10px] text-slate-500 block">Action required</span>
              </div>
            </div>

            {/* Department Summary Card */}
            <div className="p-5 rounded-3xl neu-card space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  Faculty Directory & Status
                </h3>
                <button
                  onClick={() => onSelectTab('FACULTY')}
                  className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  Manage Faculty →
                </button>
              </div>

              <div className="space-y-2.5">
                {deptFaculty.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-3.5 rounded-2xl neu-inset flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-2xl neu-pill text-amber-600 dark:text-amber-300 font-black text-xs flex items-center justify-center">
                        {fac.avatarInitials}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white">{fac.name}</h4>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          {fac.section} • {fac.phone}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => openChat(fac)}
                      className="neu-btn p-2 rounded-xl text-indigo-600 dark:text-indigo-300 transition-all cursor-pointer"
                      title="Direct Chat"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grievances Tab */}
      {activeTab === 'GRIEVANCES' && (
        <div className="p-6 rounded-3xl neu-card space-y-5">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Faculty Escalations & Student Grievances</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Official disciplinary, equipment damage, and class dispute records submitted by teaching faculty.
              </p>
            </div>
            <span className="px-3 py-1 rounded-2xl neu-pill text-rose-600 dark:text-rose-400 font-mono text-xs font-bold">
              {deptComplaints.filter((c) => c.status !== 'RESOLVED').length} Active Action Items
            </span>
          </div>

          <div className="space-y-4">
            {deptComplaints.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl neu-inset space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-white">
                        Student: {item.studentName} ({item.studentRollNo})
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400">
                        • Class: {item.classYear} ({item.section})
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Reported by: <strong className="text-slate-700 dark:text-slate-200">{item.staffName}</strong> • {item.complaintDate}
                    </p>
                  </div>

                  <span
                    className={`text-[10px] px-2.5 py-0.5 rounded-full neu-pill font-bold uppercase ${
                      item.status === 'RESOLVED'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed neu-card p-3 rounded-xl">
                  {item.reason}
                </p>

                {item.status !== 'RESOLVED' ? (
                  <div className="flex items-center space-x-2 pt-2 border-t border-slate-300/40 dark:border-slate-800/60">
                    <input
                      type="text"
                      placeholder="Add HOD resolution note / penalty / counseling memo..."
                      value={resolutionInput[item.id] || ''}
                      onChange={(e) =>
                        setResolutionInput({ ...resolutionInput, [item.id]: e.target.value })
                      }
                      className="flex-1 px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                    />
                    <button
                      onClick={() => handleResolve(item.id)}
                      className="neu-btn px-4 py-2.5 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Resolve</span>
                    </button>
                  </div>
                ) : (
                  <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold pt-1">
                    ✓ Resolved: {item.resolutionNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Faculty Directory Tab */}
      {activeTab === 'FACULTY' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Department Teaching Staff Roster</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">All registered professors, lecturers, and lab technicians in CSE.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {deptFaculty.map((fac) => (
              <div
                key={fac.id}
                className="p-4 rounded-2xl neu-inset flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-11 h-11 rounded-2xl neu-pill text-amber-600 dark:text-amber-400 font-black text-sm flex items-center justify-center">
                    {fac.avatarInitials}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">{fac.name}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">{fac.registerNumber}</p>
                    <span className="text-[10px] text-amber-600 dark:text-amber-300 font-bold">{fac.section}</span>
                  </div>
                </div>

                <button
                  onClick={() => openChat(fac)}
                  className="neu-btn px-3.5 py-2 rounded-2xl text-amber-600 dark:text-amber-300 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notices Tab */}
      {activeTab === 'NOTICES' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Department Circulars & Bulletins</h3>
            <button
              onClick={() => setIsCreateCircularOpen(true)}
              className="neu-btn px-3.5 py-2 rounded-2xl text-amber-600 dark:text-amber-400 text-xs font-bold cursor-pointer"
            >
              + Create Circular
            </button>
          </div>

          <div className="space-y-3">
            {deptCirculars.map((circ) => (
              <div
                key={circ.id}
                className="p-4 rounded-2xl neu-inset space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold">
                    {circ.circularNo}
                  </span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full neu-pill text-slate-600 dark:text-slate-300 font-bold">
                    {circ.priority}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white">{circ.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{circ.description}</p>
                <div className="flex justify-between text-[10px] text-slate-500 pt-1">
                  <span>Target: {circ.targetRole}</span>
                  <span>{circ.timestamp}</span>
                </div>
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
