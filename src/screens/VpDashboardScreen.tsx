import React, { useState } from 'react';
import {
  Award,
  Calendar,
  BookOpen,
  Bell,
  User,
  Plus,
  TrendingUp,
  Building,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Layers
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DigitalIdCard } from '../components/DigitalIdCard';
import { ShovProfileSettingsView } from '../components/ShovProfileSettingsView';
import { EditPersonalDetailsDialog } from '../components/EditPersonalDetailsDialog';
import { CreateCircularDialog } from '../components/CreateCircularDialog';
import { CreateExamDialog } from '../components/CreateExamDialog';
import { VpTab } from '../components/InstagramBottomNavBar';
import { DEPARTMENTS, DepartmentCode } from '../types';

interface VpDashboardScreenProps {
  activeTab: VpTab;
  onSelectTab: (tab: VpTab) => void;
}

export const VpDashboardScreen: React.FC<VpDashboardScreenProps> = ({
  activeTab,
  onSelectTab
}) => {
  const {
    currentUser,
    allUsers,
    examTimetables,
    circulars,
    attendanceList,
    uploadPhoto
  } = useCollege();

  const [isEditDetailsOpen, setIsEditDetailsOpen] = useState(false);
  const [isCreateCircularOpen, setIsCreateCircularOpen] = useState(false);
  const [isCreateExamOpen, setIsCreateExamOpen] = useState(false);
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('ALL');

  if (!currentUser) return null;

  // Filter exams
  const filteredExams =
    selectedDeptFilter === 'ALL'
      ? examTimetables
      : examTimetables.filter((e) => e.department === selectedDeptFilter);

  // Department health breakdown
  const deptList: DepartmentCode[] = ['CSE', 'ECE', 'EEE', 'MECH', 'CIVIL'];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl neu-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Vice Principal • Academic Affairs & Examinations</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">{currentUser.name}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Executive Academic Council • Overall Supervision for Engineering Departments
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsCreateExamOpen(true)}
            className="neu-btn px-4 py-2.5 rounded-2xl text-purple-600 dark:text-purple-400 text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Schedule Exam</span>
          </button>

          <button
            onClick={() => setIsCreateCircularOpen(true)}
            className="neu-btn px-4 py-2.5 rounded-2xl text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Circular</span>
          </button>
        </div>
      </div>

      {/* Main Academics Tab */}
      {activeTab === 'ACADEMICS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: VP Digital ID */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <DigitalIdCard
              user={currentUser}
              onEditDetailsClick={() => setIsEditDetailsOpen(true)}
              onUploadPhoto={uploadPhoto}
            />
          </div>

          {/* Right: Academic Performance Indicators */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Scheduled Exams
                </span>
                <span className="text-xl font-black text-slate-800 dark:text-white font-mono">
                  {examTimetables.length} Papers
                </span>
                <span className="text-[10px] text-slate-500 block">Sem VI Regular</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Average Attendance
                </span>
                <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">92.4%</span>
                <span className="text-[10px] text-slate-500 block">Across 5 Depts</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Active Faculty
                </span>
                <span className="text-xl font-black text-purple-600 dark:text-purple-400 font-mono">
                  {allUsers.filter((u) => u.role === 'STAFF').length}
                </span>
                <span className="text-[10px] text-slate-500 block">On Duty</span>
              </div>
            </div>

            {/* Department Supervision Summary */}
            <div className="p-5 rounded-3xl neu-card space-y-4">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                Engineering Departments Overview
              </h3>

              <div className="space-y-2.5">
                {deptList.map((code) => {
                  const info = DEPARTMENTS[code];
                  const deptUsers = allUsers.filter((u) => u.department === code);
                  const hod = allUsers.find((u) => u.role === 'HOD' && u.department === code);

                  return (
                    <div
                      key={code}
                      className="p-3.5 rounded-2xl neu-inset flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 rounded-2xl neu-pill flex items-center justify-center font-black text-xs"
                          style={{ color: info.color }}
                        >
                          {code}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 dark:text-white">{info.fullName}</h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            HOD: {hod ? hod.name : 'Dr. Academic Head'}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold font-mono text-slate-800 dark:text-white block">
                          {deptUsers.length} Members
                        </span>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Good Standing</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Exam Timetable Engine Tab */}
      {activeTab === 'EXAMS' && (
        <div className="p-6 rounded-3xl neu-card space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Central Examination Timetable & Seating</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage university semester examinations, venue allocations, and hall ticket eligibility.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <select
                value={selectedDeptFilter}
                onChange={(e) => setSelectedDeptFilter(e.target.value)}
                className="px-3.5 py-2 rounded-2xl neu-input text-xs font-semibold"
              >
                <option value="ALL">All Departments</option>
                <option value="CSE">CSE Only</option>
                <option value="ECE">ECE Only</option>
                <option value="EEE">EEE Only</option>
                <option value="MECH">MECH Only</option>
                <option value="CIVIL">CIVIL Only</option>
              </select>

              <button
                onClick={() => setIsCreateExamOpen(true)}
                className="neu-btn px-4 py-2 rounded-2xl text-purple-600 dark:text-purple-400 text-xs font-bold cursor-pointer"
              >
                + Schedule Paper
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredExams.map((exam) => (
              <div
                key={exam.id}
                className="p-5 rounded-2xl neu-inset space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
                      {exam.subjectCode} • {exam.department}
                    </span>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full neu-pill text-emerald-600 dark:text-emerald-400 font-bold">
                      {exam.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">{exam.subjectName}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {exam.year} • {exam.semester} • Section {exam.section}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-300/40 dark:border-slate-800/80 space-y-1 font-mono text-[11px]">
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Date:</span>
                    <span className="text-slate-800 dark:text-white font-bold">{exam.examDate}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Time Slot:</span>
                    <span className="text-slate-800 dark:text-white">{exam.examTime}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>Venue Block:</span>
                    <span className="text-purple-600 dark:text-purple-300 truncate max-w-[200px]">{exam.examVenue}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Department Supervision Tab */}
      {activeTab === 'SUPERVISION' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Academic Audits & Departmental Oversight</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Review attendance benchmarks and curriculum completion.</p>
          </div>

          <div className="space-y-3">
            {deptList.map((d) => (
              <div
                key={d}
                className="p-4 rounded-2xl neu-inset flex items-center justify-between"
              >
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">{DEPARTMENTS[d].fullName}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Curriculum Progress: 88% completed</p>
                </div>
                <div className="px-3 py-1 rounded-2xl neu-pill text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold">
                  On Schedule
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Circulars Tab */}
      {activeTab === 'CIRCULARS' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Academic Circulars & Council Bulletins</h3>
            <button
              onClick={() => setIsCreateCircularOpen(true)}
              className="neu-btn px-3.5 py-2 rounded-2xl text-purple-600 dark:text-purple-400 text-xs font-bold cursor-pointer"
            >
              + Create Circular
            </button>
          </div>

          <div className="space-y-3">
            {circulars.map((circ) => (
              <div
                key={circ.id}
                className="p-4 rounded-2xl neu-inset space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 font-bold">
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
      <CreateExamDialog
        isOpen={isCreateExamOpen}
        onClose={() => setIsCreateExamOpen(false)}
      />
    </div>
  );
};
