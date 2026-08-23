import React from 'react';
import {
  IdCard,
  Calendar,
  MessageSquare,
  CreditCard,
  User,
  BookOpen,
  Bell,
  FileCheck,
  CheckCircle2,
  Award
} from 'lucide-react';
import { UserRole } from '../types';

export type StudentTab = 'ID_CARD' | 'ATTENDANCE' | 'TIMETABLE' | 'FINES' | 'PROFILE';
export type StaffTab = 'HOME' | 'ATTENDANCE' | 'TIMETABLE' | 'COMPLAINTS' | 'PROFILE';
export type HodTab = 'OVERVIEW' | 'GRIEVANCES' | 'FACULTY' | 'NOTICES' | 'PROFILE';
export type VpTab = 'ACADEMICS' | 'EXAMS' | 'SUPERVISION' | 'CIRCULARS' | 'PROFILE';
export type PrincipalTab = 'INSTITUTION' | 'DEPARTMENTS' | 'AUDIT' | 'ANNOUNCEMENTS' | 'PROFILE';

interface InstagramBottomNavBarProps {
  role: UserRole;
  activeTab: string;
  onSelectTab: (tab: any) => void;
  onOpenChat: () => void;
}

export const InstagramBottomNavBar: React.FC<InstagramBottomNavBarProps> = ({
  role,
  activeTab,
  onSelectTab,
  onOpenChat
}) => {
  // Define nav items tailored to each role
  let navItems: { id: string; label: string; icon: React.ReactNode }[] = [];

  if (role === 'STUDENT') {
    navItems = [
      { id: 'ID_CARD', label: 'Digital ID', icon: <IdCard className="w-4 h-4" /> },
      { id: 'ATTENDANCE', label: 'Attendance', icon: <CheckCircle2 className="w-4 h-4" /> },
      { id: 'TIMETABLE', label: 'Timetable', icon: <Calendar className="w-4 h-4" /> },
      { id: 'FINES', label: 'Bursar', icon: <CreditCard className="w-4 h-4" /> },
      { id: 'PROFILE', label: 'Profile', icon: <User className="w-4 h-4" /> }
    ];
  } else if (role === 'STAFF') {
    navItems = [
      { id: 'HOME', label: 'Dashboard', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'ATTENDANCE', label: 'Attendance', icon: <CheckCircle2 className="w-4 h-4" /> },
      { id: 'TIMETABLE', label: 'Classes', icon: <Calendar className="w-4 h-4" /> },
      { id: 'COMPLAINTS', label: 'Grievance', icon: <FileCheck className="w-4 h-4" /> },
      { id: 'PROFILE', label: 'Profile', icon: <User className="w-4 h-4" /> }
    ];
  } else if (role === 'HOD') {
    navItems = [
      { id: 'OVERVIEW', label: 'Dept Status', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'GRIEVANCES', label: 'Grievances', icon: <FileCheck className="w-4 h-4" /> },
      { id: 'FACULTY', label: 'Faculty', icon: <User className="w-4 h-4" /> },
      { id: 'NOTICES', label: 'Circulars', icon: <Bell className="w-4 h-4" /> },
      { id: 'PROFILE', label: 'Profile', icon: <User className="w-4 h-4" /> }
    ];
  } else if (role === 'VP') {
    navItems = [
      { id: 'ACADEMICS', label: 'Academics', icon: <Award className="w-4 h-4" /> },
      { id: 'EXAMS', label: 'Exams', icon: <Calendar className="w-4 h-4" /> },
      { id: 'SUPERVISION', label: 'Depts', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'CIRCULARS', label: 'Circulars', icon: <Bell className="w-4 h-4" /> },
      { id: 'PROFILE', label: 'Profile', icon: <User className="w-4 h-4" /> }
    ];
  } else {
    // PRINCIPAL
    navItems = [
      { id: 'INSTITUTION', label: 'Executive', icon: <Award className="w-4 h-4" /> },
      { id: 'DEPARTMENTS', label: 'Depts', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'AUDIT', label: 'Audit & ID', icon: <IdCard className="w-4 h-4" /> },
      { id: 'ANNOUNCEMENTS', label: 'Broadcast', icon: <Bell className="w-4 h-4" /> },
      { id: 'PROFILE', label: 'Profile', icon: <User className="w-4 h-4" /> }
    ];
  }

  return (
    <div className="fixed bottom-3 left-0 right-0 z-40 px-3 pointer-events-none flex justify-center">
      <div className="pointer-events-auto max-w-lg w-full neu-card rounded-3xl p-1.5 backdrop-blur-2xl flex items-center justify-around gap-1 border border-white/20 dark:border-white/5 transition-all duration-200">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'neu-inset text-indigo-600 dark:text-indigo-400 font-extrabold scale-102'
                  : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <div className="relative">
                {item.icon}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-500 rounded-full shadow-[0_0_6px_#6366f1]" />
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight font-medium truncate max-w-full">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Global Chat Launcher Trigger */}
        <button
          onClick={onOpenChat}
          className="flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-2xl text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 transition-all cursor-pointer"
          title="Open Connections Chat"
        >
          <div className="relative">
            <MessageSquare className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <span className="text-[10px] mt-0.5 font-bold">Chat</span>
        </button>
      </div>
    </div>
  );
};
