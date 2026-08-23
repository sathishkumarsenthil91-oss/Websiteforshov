export type UserRole = 'STUDENT' | 'STAFF' | 'HOD' | 'VP' | 'PRINCIPAL';

export interface UserRoleInfo {
  role: UserRole;
  label: string;
  badgeColor: string;
  defaultEmail: string;
}

export const USER_ROLES: Record<UserRole, { label: string; tag: string }> = {
  STUDENT: { label: 'Student', tag: 'STUDENT' },
  STAFF: { label: 'Faculty / Staff', tag: 'STAFF' },
  HOD: { label: 'Head of Department', tag: 'HOD' },
  VP: { label: 'Vice Principal', tag: 'VP' },
  PRINCIPAL: { label: 'Principal & Dean', tag: 'PRINCIPAL' },
};

export type DepartmentCode = 'CSE' | 'ECE' | 'EEE' | 'MECH' | 'CIVIL';

export interface DepartmentInfo {
  code: DepartmentCode;
  name: string;
  fullName: string;
  color: string;
}

export const DEPARTMENTS: Record<DepartmentCode, DepartmentInfo> = {
  CSE: {
    code: 'CSE',
    name: 'CSE',
    fullName: 'Computer Science & Engineering',
    color: '#6366f1'
  },
  ECE: {
    code: 'ECE',
    name: 'ECE',
    fullName: 'Electronics & Communication',
    color: '#06b6d4'
  },
  EEE: {
    code: 'EEE',
    name: 'EEE',
    fullName: 'Electrical & Electronics',
    color: '#eab308'
  },
  MECH: {
    code: 'MECH',
    name: 'MECH',
    fullName: 'Mechanical Engineering',
    color: '#f97316'
  },
  CIVIL: {
    code: 'CIVIL',
    name: 'CIVIL',
    fullName: 'Civil Engineering',
    color: '#10b981'
  }
};

export interface UserEntity {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department: DepartmentCode;
  registerNumber: string;
  rollNumber: string;
  year: string;
  section: string;
  phone: string;
  bloodGroup: string;
  validUntil: string;
  avatarInitials: string;
  emergencyContact?: string;
  address?: string;
  photoUrl?: string;
  photoSource?: 'GOOGLE' | 'GALLERY';
}

export interface AttendanceEntity {
  id: string;
  studentId: string;
  studentName: string;
  registerNumber: string;
  department: DepartmentCode;
  section: string;
  subjectCode: string;
  subjectName: string;
  attendedClasses: number;
  totalClasses: number;
  percentage: number;
}

export interface TimetableEntity {
  id: string;
  department: DepartmentCode;
  year: string;
  section: string;
  dayOfWeek: string;
  period: number;
  subjectCode: string;
  subjectName: string;
  facultyName: string;
  roomNo: string;
  timeSlot: string;
}

export interface ExamTimetableEntity {
  id: string;
  department: DepartmentCode;
  year: string;
  semester: string;
  section: string;
  subjectCode: string;
  subjectName: string;
  examDate: string;
  examTime: string;
  examVenue: string;
  status: 'PUBLISHED' | 'DRAFT' | 'COMPLETED';
  createdByRole: UserRole;
}

export interface CircularEntity {
  id: string;
  title: string;
  description: string;
  priority: 'NORMAL' | 'URGENT' | 'EXAM' | 'ACADEMIC';
  senderRole: UserRole;
  senderName: string;
  senderDepartment: string;
  targetDepartment: string;
  targetRole: string;
  timestamp: string;
  circularNo: string;
}

export interface StaffComplaintEntity {
  id: string;
  staffId: string;
  staffName: string;
  department: DepartmentCode;
  subjectCode: string;
  subjectName: string;
  classYear: string;
  section: string;
  studentId?: string;
  studentName: string;
  studentRollNo?: string;
  reason: string;
  complaintDate: string;
  status: 'PENDING' | 'UNDER_REVIEW' | 'RESOLVED';
  resolutionNote?: string;
}

export interface AchievementEntity {
  id: string;
  studentName: string;
  registerNumber: string;
  department: DepartmentCode;
  achievementType: 'HACKATHON' | 'RESEARCH' | 'SPORTS' | 'ACADEMIC';
  title: string;
  award: string;
  awardLevel?: string;
  description: string;
  date: string;
}

export interface ChatMessageEntity {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderDepartment: DepartmentCode;
  receiverId: string;
  receiverName: string;
  receiverRole: UserRole;
  receiverDepartment: DepartmentCode;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface FineItemEntity {
  id: string;
  title: string;
  category: 'Library' | 'Lab Breakage' | 'Exam Fee' | 'Tuition' | 'Hostel' | 'Sports';
  amount: number;
  dueDate: string;
  isPaid: boolean;
  reason: string;
  paidDate?: string;
  receiptNo?: string;
  paymentMethod?: string;
}

export interface IdEditRequestEntity {
  id: string;
  userId: string;
  userName: string;
  rollNumber: string;
  department: DepartmentCode;
  requestedChanges: Record<string, string>;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  requestDate: string;
}

export interface VerificationResult {
  isValid: boolean;
  studentName: string;
  regNumber: string;
  rollNumber: string;
  department: string;
  year: string;
  validUntil: string;
  message: string;
}
