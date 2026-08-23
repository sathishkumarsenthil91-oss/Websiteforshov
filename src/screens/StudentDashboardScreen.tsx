import React, { useState } from 'react';
import {
  IdCard,
  CheckCircle2,
  Calendar,
  CreditCard,
  User,
  Bell,
  Award,
  BookOpen,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Clock,
  MapPin,
  FileText
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DigitalIdCard } from '../components/DigitalIdCard';
import { FinePaymentSection } from '../components/FinePaymentSection';
import { ShovProfileSettingsView } from '../components/ShovProfileSettingsView';
import { EditPersonalDetailsDialog } from '../components/EditPersonalDetailsDialog';
import { StudentTab } from '../components/InstagramBottomNavBar';

interface StudentDashboardScreenProps {
  activeTab: StudentTab;
  onSelectTab: (tab: StudentTab) => void;
}

export const StudentDashboardScreen: React.FC<StudentDashboardScreenProps> = ({
  activeTab,
  onSelectTab
}) => {
  const {
    currentUser,
    attendanceList,
    timetables,
    examTimetables,
    circulars,
    achievements,
    uploadPhoto
  } = useCollege();

  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isEditDetailsOpen, setIsEditDetailsOpen] = useState(false);

  if (!currentUser) return null;

  // Filter attendance for current student
  const studentAttendance = attendanceList.filter(
    (a) => a.studentId === currentUser.id || a.registerNumber === currentUser.registerNumber
  );

  const overallAttended = studentAttendance.reduce((acc, curr) => acc + curr.attendedClasses, 0);
  const overallTotal = studentAttendance.reduce((acc, curr) => acc + curr.totalClasses, 0);
  const overallPct = overallTotal > 0 ? ((overallAttended / overallTotal) * 100).toFixed(1) : '91.2';

  // Filter timetables for student department & selected day
  const dayTimetable = timetables.filter(
    (t) =>
      t.department === currentUser.department &&
      t.dayOfWeek.toLowerCase() === selectedDay.toLowerCase()
  );

  // Student achievements
  const studentAchievements = achievements.filter(
    (a) => a.registerNumber === currentUser.registerNumber || a.department === currentUser.department
  );

  // Filter circulars relevant to students
  const studentCirculars = circulars.filter(
    (c) =>
      c.targetRole === 'ALL' ||
      c.targetRole === 'STUDENT' ||
      c.targetDepartment === 'ALL' ||
      c.targetDepartment === currentUser.department
  );

  return (
    <div className="space-y-6">
      {/* Top Welcome Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-3xl neu-card">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Student Academic Terminal</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            Hello, {currentUser.name}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentUser.year} • Section {currentUser.section} • Roll No: {currentUser.rollNumber}
          </p>
        </div>

        <div className="flex items-center space-x-3 neu-inset px-4 py-2.5 rounded-2xl">
          <div className="text-right">
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase font-bold">
              Overall Attendance
            </span>
            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-mono">
              {overallPct}%
            </span>
          </div>
          <div className="w-10 h-10 rounded-2xl neu-pill flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'ID_CARD' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: 3D Flip Digital ID Card */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <DigitalIdCard
              user={currentUser}
              onEditDetailsClick={() => setIsEditDetailsOpen(true)}
              onUploadPhoto={uploadPhoto}
            />
          </div>

          {/* Right Column: Key Academic Metrics, Announcements & Achievements */}
          <div className="lg:col-span-6 space-y-6">
            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl neu-card flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl neu-pill text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                    CGPA / Rank
                  </span>
                  <p className="text-lg font-black text-slate-800 dark:text-white font-mono">9.24 / 1st</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl neu-card flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl neu-pill text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">
                    Enrolled Courses
                  </span>
                  <p className="text-lg font-black text-slate-800 dark:text-white font-mono">6 Theory + 2 Lab</p>
                </div>
              </div>
            </div>

            {/* Official Notices & Circulars */}
            <div className="p-5 rounded-3xl neu-card space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <div className="flex items-center space-x-2">
                  <Bell className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                    Recent Campus Notices ({studentCirculars.length})
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {studentCirculars.map((circ) => (
                  <div
                    key={circ.id}
                    className="p-3.5 rounded-2xl neu-inset hover:brightness-105 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                        {circ.circularNo}
                      </span>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          circ.priority === 'URGENT'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30'
                            : circ.priority === 'EXAM'
                            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30'
                            : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30'
                        }`}
                      >
                        {circ.priority}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white mt-1">{circ.title}</h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2 leading-relaxed">
                      {circ.description}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-500 mt-2 pt-1 border-t border-slate-300/40 dark:border-slate-800/60">
                      <span>By: {circ.senderName}</span>
                      <span>{circ.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Showcase */}
            <div className="p-5 rounded-3xl neu-card space-y-3">
              <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
                <Award className="w-4 h-4 text-amber-500" />
                <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  Honors & Accomplishments
                </h3>
              </div>

              <div className="space-y-2.5">
                {studentAchievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="p-3.5 rounded-2xl neu-inset flex items-start space-x-3"
                  >
                    <div className="p-2 rounded-2xl neu-pill text-amber-500 shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{ach.title}</h4>
                        <span className="text-[9px] px-2 py-0.5 rounded-full neu-pill text-amber-600 dark:text-amber-300 font-bold shrink-0">
                          {ach.awardLevel || 'National'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{ach.award}</p>
                      <p className="text-[10px] text-slate-500 mt-1">{ach.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Tab */}
      {activeTab === 'ATTENDANCE' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl neu-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Subject-Wise Attendance Breakdown</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Minimum 75% aggregate required for University End-Semester Examination clearance.
                </p>
              </div>
              <div className="px-4 py-2 rounded-2xl neu-pill text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                Status: Regular & Eligible
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {studentAttendance.map((item) => {
                const isHigh = item.percentage >= 85;
                const isWarning = item.percentage < 75;

                return (
                  <div
                    key={item.id}
                    className="p-5 rounded-2xl neu-inset flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {item.subjectCode}
                        </span>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-white">{item.subjectName}</h4>
                      </div>
                      <span
                        className={`text-sm font-black font-mono px-3 py-1 rounded-2xl neu-pill ${
                          isHigh
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : isWarning
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {item.percentage}%
                      </span>
                    </div>

                    {/* Progress Bar (Sunken Track) */}
                    <div className="w-full bg-slate-300 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5 neu-inset">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isHigh
                            ? 'bg-emerald-500 shadow-sm'
                            : isWarning
                            ? 'bg-rose-500 shadow-sm'
                            : 'bg-amber-500 shadow-sm'
                        }`}
                        style={{ width: `${Math.min(item.percentage, 100)}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                      <span>Attended: {item.attendedClasses} classes</span>
                      <span>Total: {item.totalClasses} classes</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Timetable Tab */}
      {activeTab === 'TIMETABLE' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl neu-card space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Class Schedule & Timetable</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {currentUser.department} Department • {currentUser.year} Section {currentUser.section}
                </p>
              </div>

              {/* Day Selector */}
              <div className="flex items-center space-x-1.5 overflow-x-auto p-1.5 neu-inset rounded-2xl">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedDay === day
                        ? 'neu-btn-primary shadow-md font-black'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            {/* Daily Periods Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {dayTimetable.length === 0 ? (
                <div className="col-span-2 text-center py-10 text-slate-500 text-xs">
                  No scheduled lecture periods recorded for {selectedDay}.
                </div>
              ) : (
                dayTimetable.map((period) => (
                  <div
                    key={period.id}
                    className="p-4 rounded-2xl neu-inset flex items-start space-x-3"
                  >
                    <div className="w-10 h-10 rounded-2xl neu-pill text-indigo-600 dark:text-indigo-300 font-mono font-black text-sm flex items-center justify-center shrink-0">
                      P{period.period}
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                          {period.subjectCode}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{period.timeSlot}</span>
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{period.subjectName}</h4>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                        <span>Faculty: {period.facultyName}</span>
                        <span className="font-mono text-indigo-600 dark:text-indigo-300 font-bold">Room {period.roomNo}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Scheduled University Exams */}
          <div className="p-6 rounded-3xl neu-card space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-base font-bold text-slate-800 dark:text-white">Upcoming University Exams</h3>
              </div>
              <span className="text-[10px] px-3 py-1 rounded-full neu-pill text-indigo-600 dark:text-indigo-300 font-bold">
                Semester VI End-Term
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {examTimetables
                .filter((ex) => ex.department === currentUser.department)
                .map((exam) => (
                  <div
                    key={exam.id}
                    className="p-4 rounded-2xl neu-inset space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                        {exam.subjectCode}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 rounded-full neu-pill">
                        {exam.examDate}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">{exam.subjectName}</h4>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-300/40 dark:border-slate-800/60 font-mono">
                      <span>{exam.examTime}</span>
                      <span className="truncate max-w-[180px]">{exam.examVenue}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Fines / Bursar Tab */}
      {activeTab === 'FINES' && <FinePaymentSection />}

      {/* Profile Tab */}
      {activeTab === 'PROFILE' && (
        <ShovProfileSettingsView
          onOpenEditDetails={() => setIsEditDetailsOpen(true)}
        />
      )}

      {/* Edit Details Dialog */}
      <EditPersonalDetailsDialog
        isOpen={isEditDetailsOpen}
        onClose={() => setIsEditDetailsOpen(false)}
      />
    </div>
  );
};
