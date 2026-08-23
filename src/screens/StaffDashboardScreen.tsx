import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Calendar,
  FileCheck,
  User,
  Plus,
  Send,
  AlertTriangle,
  UserCheck,
  UserX,
  Sparkles,
  Search,
  Bell
} from 'lucide-react';
import { useCollege } from '../context/CollegeContext';
import { DigitalIdCard } from '../components/DigitalIdCard';
import { ShovProfileSettingsView } from '../components/ShovProfileSettingsView';
import { EditPersonalDetailsDialog } from '../components/EditPersonalDetailsDialog';
import { CreateCircularDialog } from '../components/CreateCircularDialog';
import { StaffTab } from '../components/InstagramBottomNavBar';

interface StaffDashboardScreenProps {
  activeTab: StaffTab;
  onSelectTab: (tab: StaffTab) => void;
}

export const StaffDashboardScreen: React.FC<StaffDashboardScreenProps> = ({
  activeTab,
  onSelectTab
}) => {
  const {
    currentUser,
    allUsers,
    attendanceList,
    timetables,
    complaints,
    markAttendance,
    submitComplaint,
    uploadPhoto
  } = useCollege();

  const [selectedSubject, setSelectedSubject] = useState('CS3501');
  const [isEditDetailsOpen, setIsEditDetailsOpen] = useState(false);
  const [isCreateCircularOpen, setIsCreateCircularOpen] = useState(false);

  // Grievance form state
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [complaintReason, setComplaintReason] = useState('');

  if (!currentUser) return null;

  // Filter students in staff department
  const students = allUsers.filter(
    (u) => u.role === 'STUDENT' && u.department === currentUser.department
  );

  // Filter staff timetable
  const staffTimetable = timetables.filter(
    (t) =>
      t.department === currentUser.department &&
      (t.facultyName.includes(currentUser.name) || t.facultyName.includes('Ryan') || t.facultyName.includes('Prof'))
  );

  // Complaints submitted by this staff
  const staffComplaints = complaints.filter((c) => c.staffId === currentUser.id);

  const handleAttendanceToggle = (studentId: string, isPresent: boolean) => {
    markAttendance(studentId, selectedSubject, isPresent);
  };

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !complaintReason.trim()) return;

    const student = allUsers.find((u) => u.id === selectedStudentId);
    if (student) {
      submitComplaint(student.id, student.name, student.rollNumber, complaintReason.trim());
      setComplaintReason('');
      setSelectedStudentId('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl neu-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Faculty & Class Coordinator Console</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">{currentUser.name}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentUser.department} Department • {currentUser.section} • EMP ID: {currentUser.registerNumber}
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsCreateCircularOpen(true)}
            className="neu-btn-primary px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-2 cursor-pointer shadow-md"
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Post Class Notice</span>
          </button>
        </div>
      </div>

      {/* Overview / Home Tab */}
      {activeTab === 'HOME' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Staff Digital Credential */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <DigitalIdCard
              user={currentUser}
              onEditDetailsClick={() => setIsEditDetailsOpen(true)}
              onUploadPhoto={uploadPhoto}
            />
          </div>

          {/* Right: Quick Stats, Class 3-A Summary & Pending Complaints */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-3 gap-3.5">
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Assigned Students
                </span>
                <span className="text-xl font-black text-slate-800 dark:text-white font-mono">{students.length}</span>
                <span className="text-[10px] text-slate-500 block">Section 3-A</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Weekly Lectures
                </span>
                <span className="text-xl font-black text-cyan-600 dark:text-cyan-400 font-mono">18 Hrs</span>
                <span className="text-[10px] text-slate-500 block">Theory & Labs</span>
              </div>
              <div className="p-4 rounded-2xl neu-card">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 block">
                  Grievances Sent
                </span>
                <span className="text-xl font-black text-rose-600 dark:text-rose-400 font-mono">
                  {staffComplaints.length}
                </span>
                <span className="text-[10px] text-slate-500 block">To HOD Office</span>
              </div>
            </div>

            {/* Class Students Roster */}
            <div className="p-5 rounded-3xl neu-card space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  Class 3-A Student Roster ({students.length})
                </h3>
                <button
                  onClick={() => onSelectTab('ATTENDANCE')}
                  className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Mark Daily Attendance →
                </button>
              </div>

              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {students.map((stu) => {
                  const stuAtt = attendanceList.find((a) => a.studentId === stu.id);
                  return (
                    <div
                      key={stu.id}
                      className="p-3.5 rounded-2xl neu-inset flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-2xl neu-pill text-indigo-600 dark:text-indigo-300 font-black text-xs flex items-center justify-center">
                          {stu.avatarInitials}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 dark:text-white">{stu.name}</h4>
                          <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                            {stu.rollNumber} • {stu.registerNumber}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-black font-mono text-emerald-600 dark:text-emerald-400 block">
                          {stuAtt ? `${stuAtt.percentage}%` : '93.3%'}
                        </span>
                        <span className="text-[10px] text-slate-500">Attendance</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Marking Tab */}
      {activeTab === 'ATTENDANCE' && (
        <div className="p-6 rounded-3xl neu-card space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daily Attendance Register & Marking</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Direct single-tap attendance logging for lecture sessions and lab batches.
              </p>
            </div>

            {/* Subject Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Subject:</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-3.5 py-2 rounded-2xl neu-input text-xs font-mono"
              >
                <option value="CS3501">CS3501 - Cloud Computing</option>
                <option value="CS3502">CS3502 - Distributed AI</option>
                <option value="CS3503">CS3503 - Cyber Security</option>
                <option value="CS3505">CS3505 - Full Stack Mobile Lab</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {students.map((stu) => {
              const record = attendanceList.find(
                (a) => a.studentId === stu.id && a.subjectCode === selectedSubject
              );
              const pct = record ? record.percentage : 90.0;
              const isHigh = pct >= 85;

              return (
                <div
                  key={stu.id}
                  className="p-4 rounded-2xl neu-inset flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl neu-pill text-indigo-600 dark:text-indigo-300 font-black text-xs flex items-center justify-center">
                      {stu.avatarInitials}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-white">{stu.name}</h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                        Roll: {stu.rollNumber} • {stu.bloodGroup} • Phone: {stu.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">Current:</span>
                      <span
                        className={`text-xs font-black font-mono ${
                          isHigh ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {pct}% ({record?.attendedClasses || 42}/{record?.totalClasses || 45})
                      </span>
                    </div>

                    {/* Present / Absent Action Buttons */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAttendanceToggle(stu.id, true)}
                        className="neu-btn px-3 py-2 rounded-2xl text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer"
                        title="Mark Present"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span className="hidden sm:inline">Present</span>
                      </button>

                      <button
                        onClick={() => handleAttendanceToggle(stu.id, false)}
                        className="neu-btn px-3 py-2 rounded-2xl text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer"
                        title="Mark Absent"
                      >
                        <UserX className="w-4 h-4" />
                        <span className="hidden sm:inline">Absent</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Class Schedule Tab */}
      {activeTab === 'TIMETABLE' && (
        <div className="p-6 rounded-3xl neu-card space-y-4">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Faculty Teaching Schedule</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Assigned theory and laboratory slots for the current week.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {staffTimetable.map((period) => (
              <div
                key={period.id}
                className="p-4 rounded-2xl neu-inset flex items-start space-x-3"
              >
                <div className="w-10 h-10 rounded-2xl neu-pill text-indigo-600 dark:text-indigo-300 font-mono font-black text-xs flex items-center justify-center shrink-0">
                  {period.dayOfWeek.slice(0, 3)} P{period.period}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                      {period.subjectCode}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{period.timeSlot}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white">{period.subjectName}</h4>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-1 font-mono">
                    <span>Class 3-A ({period.department})</span>
                    <span className="text-indigo-600 dark:text-indigo-300 font-bold">Room {period.roomNo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Grievances & Disciplinary Forwarding Tab */}
      {activeTab === 'COMPLAINTS' && (
        <div className="space-y-6">
          {/* Submit New Grievance to HOD */}
          <div className="p-6 rounded-3xl neu-card space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Forward Student Grievance / Misconduct to HOD</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Official disciplinary or lab damage reports will be escalated to Dr. Robert Vance (HOD CSE).
              </p>
            </div>

            <form onSubmit={handleGrievanceSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Select Student
                  </label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                    required
                  >
                    <option value="">-- Choose Student --</option>
                    {students.map((stu) => (
                      <option key={stu.id} value={stu.id}>
                        {stu.name} ({stu.rollNumber} - {stu.registerNumber})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    Department Destination
                  </label>
                  <input
                    type="text"
                    disabled
                    value="HOD Office - Computer Science Dept"
                    className="w-full px-3.5 py-2.5 rounded-2xl neu-inset text-slate-500 dark:text-slate-400 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  Reason / Incident Details
                </label>
                <textarea
                  value={complaintReason}
                  onChange={(e) => setComplaintReason(e.target.value)}
                  placeholder="Describe the incident, lab breakage, or attendance default..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-2xl neu-input text-xs"
                  required
                />
              </div>

              <button
                type="submit"
                className="neu-btn px-5 py-2.5 rounded-2xl text-rose-600 dark:text-rose-400 font-bold text-xs flex items-center space-x-2 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Grievance to HOD</span>
              </button>
            </form>
          </div>

          {/* Submitted Grievances Log */}
          <div className="p-6 rounded-3xl neu-card space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Your Submitted Escalation History</h3>
            <div className="space-y-3">
              {staffComplaints.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl neu-inset space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-white">
                      Student: {item.studentName} ({item.studentRollNo})
                    </span>
                    <span
                      className={`text-[9px] px-2.5 py-0.5 rounded-full neu-pill font-bold uppercase ${
                        item.status === 'RESOLVED'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : item.status === 'UNDER_REVIEW'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-rose-600 dark:text-rose-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{item.reason}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-300/40 dark:border-slate-800/60">
                    <span>Forwarded on: {item.complaintDate}</span>
                    {item.resolutionNote && (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        HOD Note: {item.resolutionNote}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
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
