import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserEntity,
  UserRole,
  DepartmentCode,
  AttendanceEntity,
  TimetableEntity,
  ExamTimetableEntity,
  CircularEntity,
  StaffComplaintEntity,
  AchievementEntity,
  ChatMessageEntity,
  FineItemEntity,
  IdEditRequestEntity,
  VerificationResult
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_ATTENDANCE,
  INITIAL_TIMETABLES,
  INITIAL_EXAMS,
  INITIAL_CIRCULARS,
  INITIAL_COMPLAINTS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_MESSAGES,
  INITIAL_FINES
} from '../data/seedData';

interface ToastInfo {
  id: string;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'error';
}

interface CollegeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  currentUser: UserEntity | null;
  allUsers: UserEntity[];
  attendanceList: AttendanceEntity[];
  timetables: TimetableEntity[];
  examTimetables: ExamTimetableEntity[];
  circulars: CircularEntity[];
  complaints: StaffComplaintEntity[];
  achievements: AchievementEntity[];
  chatMessages: ChatMessageEntity[];
  fines: FineItemEntity[];
  idRequests: IdEditRequestEntity[];
  activeChatPartner: UserEntity | null;
  isQrScannerOpen: boolean;
  qrVerificationResult: VerificationResult | null;
  toasts: ToastInfo[];

  // Actions
  login: (email: string, role: UserRole) => boolean;
  loginWithGoogle: (googleEmail?: string, googleName?: string, role?: UserRole) => boolean;
  registerUser: (newUser: Omit<UserEntity, 'id' | 'avatarInitials'>) => void;
  logout: () => void;
  updatePersonalDetails: (details: {
    name?: string;
    phone?: string;
    bloodGroup?: string;
    emergencyContact?: string;
    address?: string;
    year?: string;
    section?: string;
    registerNumber?: string;
    rollNumber?: string;
    department?: DepartmentCode;
    validUntil?: string;
  }) => void;
  uploadPhoto: (photoUrl: string) => void;
  setPhotoSource: (source: 'GOOGLE' | 'GALLERY') => void;
  markAttendance: (studentId: string, subjectCode: string, isPresent: boolean) => void;
  saveTimetable: (period: TimetableEntity) => void;
  createCircular: (circular: Omit<CircularEntity, 'id' | 'timestamp' | 'circularNo'>) => void;
  createExamTimetable: (exam: Omit<ExamTimetableEntity, 'id' | 'status'>) => void;
  submitComplaint: (studentId: string, studentName: string, studentRollNo: string, reason: string) => void;
  resolveComplaint: (complaintId: string, resolutionNote?: string) => void;
  payFine: (fineId: string, method: string) => void;
  reviewIdRequest: (request: IdEditRequestEntity, approved: boolean) => void;
  openChat: (partner: UserEntity) => void;
  closeChat: () => void;
  sendMessage: (text: string) => void;
  openQrScanner: () => void;
  closeQrScanner: () => void;
  verifyQrCode: (code: string) => void;
  showToast: (message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const CollegeContext = createContext<CollegeContextType | undefined>(undefined);

export const CollegeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state: default to dark, support light / dark toggle
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('shov_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    localStorage.setItem('shov_theme', newTheme);
  };

  const toggleTheme = () => {
    setThemeState((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('shov_theme', next);
      return next;
    });
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Load state from localStorage or initialize from seed data
  const [allUsers, setAllUsers] = useState<UserEntity[]>(() => {
    const saved = localStorage.getItem('shov_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<UserEntity | null>(() => {
    const saved = localStorage.getItem('shov_current_user');
    if (saved) return JSON.parse(saved);
    // Default to student for instant preview
    return INITIAL_USERS[0];
  });

  const [attendanceList, setAttendanceList] = useState<AttendanceEntity[]>(() => {
    const saved = localStorage.getItem('shov_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [timetables, setTimetables] = useState<TimetableEntity[]>(() => {
    const saved = localStorage.getItem('shov_timetables');
    return saved ? JSON.parse(saved) : INITIAL_TIMETABLES;
  });

  const [examTimetables, setExamTimetables] = useState<ExamTimetableEntity[]>(() => {
    const saved = localStorage.getItem('shov_exams');
    return saved ? JSON.parse(saved) : INITIAL_EXAMS;
  });

  const [circulars, setCirculars] = useState<CircularEntity[]>(() => {
    const saved = localStorage.getItem('shov_circulars');
    return saved ? JSON.parse(saved) : INITIAL_CIRCULARS;
  });

  const [complaints, setComplaints] = useState<StaffComplaintEntity[]>(() => {
    const saved = localStorage.getItem('shov_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  const [achievements, setAchievements] = useState<AchievementEntity[]>(() => {
    const saved = localStorage.getItem('shov_achievements');
    return saved ? JSON.parse(saved) : INITIAL_ACHIEVEMENTS;
  });

  const [chatMessages, setChatMessages] = useState<ChatMessageEntity[]>(() => {
    const saved = localStorage.getItem('shov_messages');
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });

  const [fines, setFines] = useState<FineItemEntity[]>(() => {
    const saved = localStorage.getItem('shov_fines');
    return saved ? JSON.parse(saved) : INITIAL_FINES;
  });

  const [idRequests, setIdRequests] = useState<IdEditRequestEntity[]>([]);
  const [activeChatPartner, setActiveChatPartner] = useState<UserEntity | null>(null);
  const [isQrScannerOpen, setIsQrScannerOpen] = useState<boolean>(false);
  const [qrVerificationResult, setQrVerificationResult] = useState<VerificationResult | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('shov_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('shov_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('shov_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('shov_attendance', JSON.stringify(attendanceList));
  }, [attendanceList]);

  useEffect(() => {
    localStorage.setItem('shov_timetables', JSON.stringify(timetables));
  }, [timetables]);

  useEffect(() => {
    localStorage.setItem('shov_exams', JSON.stringify(examTimetables));
  }, [examTimetables]);

  useEffect(() => {
    localStorage.setItem('shov_circulars', JSON.stringify(circulars));
  }, [circulars]);

  useEffect(() => {
    localStorage.setItem('shov_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('shov_fines', JSON.stringify(fines));
  }, [fines]);

  useEffect(() => {
    localStorage.setItem('shov_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const login = (email: string, role: UserRole): boolean => {
    const found = allUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() || (u.role === role && email.includes(role.toLowerCase()))
    );

    if (found) {
      setCurrentUser(found);
      showToast(`Welcome back, ${found.name} (${found.role})!`, 'success');
      return true;
    }

    // Role-based fallback matching
    const roleFallback = allUsers.find((u) => u.role === role);
    if (roleFallback) {
      setCurrentUser(roleFallback);
      showToast(`Logged in as ${roleFallback.name}`, 'success');
      return true;
    }

    showToast('Invalid credentials. Please verify your role and email.', 'error');
    return false;
  };

  const loginWithGoogle = (googleEmail: string = 'onlyformyself137@gmail.com', googleName: string = 'Google Verified User', role: UserRole = 'STUDENT'): boolean => {
    // Check if user already exists with this google email
    const existing = allUsers.find(
      (u) => u.email.toLowerCase() === googleEmail.toLowerCase()
    );

    if (existing) {
      const updated = {
        ...existing,
        photoSource: 'GOOGLE' as const
      };
      setCurrentUser(updated);
      setAllUsers((prev) => prev.map((u) => (u.id === existing.id ? updated : u)));
      showToast(`Signed in with Google as ${existing.name}`, 'success');
      return true;
    }

    // Check if role matching default user exists
    const matchingRoleUser = allUsers.find((u) => u.role === role);
    if (matchingRoleUser) {
      const updated: UserEntity = {
        ...matchingRoleUser,
        email: googleEmail,
        photoSource: 'GOOGLE'
      };
      setCurrentUser(updated);
      setAllUsers((prev) => prev.map((u) => (u.id === matchingRoleUser.id ? updated : u)));
      showToast(`Authenticated via Google: ${updated.name} (${role})`, 'success');
      return true;
    }

    // Create a new Google authenticated profile
    const initials = googleName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('') || 'GU';

    const newUser: UserEntity = {
      id: `usr_g_${Date.now()}`,
      email: googleEmail,
      name: googleName,
      role: role,
      department: 'CSE',
      registerNumber: '610124104088',
      rollNumber: '24UCS088',
      year: '3rd Year',
      section: 'A',
      phone: '+91 98765 43210',
      bloodGroup: 'O+ve',
      validUntil: 'July 2028',
      avatarInitials: initials,
      photoSource: 'GOOGLE',
      address: 'AVS Campus Hostels, Salem, TN',
      emergencyContact: '+91 98765 00000'
    };

    setAllUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    showToast(`Google Account Connected! Welcome ${googleName}.`, 'success');
    return true;
  };

  const registerUser = (newUser: Omit<UserEntity, 'id' | 'avatarInitials'>) => {
    const initials = newUser.name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join('');

    const user: UserEntity = {
      ...newUser,
      id: `usr_${Date.now()}`,
      avatarInitials: initials || 'SH'
    };

    setAllUsers((prev) => [...prev, user]);
    setCurrentUser(user);
    showToast('Registration successful! Digital ID activated.', 'success');
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Logged out securely.', 'info');
  };

  const updatePersonalDetails = (details: {
    name?: string;
    phone?: string;
    bloodGroup?: string;
    emergencyContact?: string;
    address?: string;
    year?: string;
    section?: string;
    registerNumber?: string;
    rollNumber?: string;
    department?: DepartmentCode;
    validUntil?: string;
  }) => {
    if (!currentUser) return;

    const updatedUser: UserEntity = {
      ...currentUser,
      ...details,
      avatarInitials: details.name
        ? details.name
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((n) => n[0].toUpperCase())
            .join('')
        : currentUser.avatarInitials
    };

    setCurrentUser(updatedUser);
    setAllUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    showToast('Personal details updated on Digital ID', 'success');
  };

  const uploadPhoto = (photoUrl: string) => {
    if (!currentUser) return;
    const updated: UserEntity = {
      ...currentUser,
      photoUrl,
      photoSource: 'GALLERY'
    };
    setCurrentUser(updated);
    setAllUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    showToast('Photo uploaded and verified successfully', 'success');
  };

  const setPhotoSource = (source: 'GOOGLE' | 'GALLERY') => {
    if (!currentUser) return;
    const updated: UserEntity = {
      ...currentUser,
      photoSource: source
    };
    setCurrentUser(updated);
    setAllUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    showToast(`Profile photo source switched to ${source}`, 'info');
  };

  const markAttendance = (studentId: string, subjectCode: string, isPresent: boolean) => {
    setAttendanceList((prev) => {
      const student = allUsers.find((u) => u.id === studentId);
      const existingIndex = prev.findIndex(
        (a) => a.studentId === studentId && a.subjectCode === subjectCode
      );

      if (existingIndex >= 0) {
        const item = prev[existingIndex];
        const newAttended = isPresent ? item.attendedClasses + 1 : item.attendedClasses;
        const newTotal = item.totalClasses + 1;
        const newPct = parseFloat(((newAttended / newTotal) * 100).toFixed(1));

        const updated = [...prev];
        updated[existingIndex] = {
          ...item,
          attendedClasses: newAttended,
          totalClasses: newTotal,
          percentage: newPct
        };
        return updated;
      } else if (student) {
        const newRecord: AttendanceEntity = {
          id: `att_${Date.now()}`,
          studentId: student.id,
          studentName: student.name,
          registerNumber: student.registerNumber,
          department: student.department,
          section: student.section,
          subjectCode: subjectCode,
          subjectName: 'Core Engineering Subject',
          attendedClasses: isPresent ? 1 : 0,
          totalClasses: 1,
          percentage: isPresent ? 100 : 0
        };
        return [...prev, newRecord];
      }
      return prev;
    });
  };

  const saveTimetable = (updatedPeriod: TimetableEntity) => {
    setTimetables((prev) => {
      const idx = prev.findIndex((p) => p.id === updatedPeriod.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updatedPeriod;
        return next;
      }
      return [...prev, updatedPeriod];
    });
    showToast('Class timetable updated successfully', 'success');
  };

  const createCircular = (newCirc: Omit<CircularEntity, 'id' | 'timestamp' | 'circularNo'>) => {
    const circNo = `CIR/${newCirc.senderRole}/${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 900)}`;
    const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const item: CircularEntity = {
      ...newCirc,
      id: `cir_${Date.now()}`,
      timestamp: dateStr,
      circularNo: circNo
    };

    setCirculars((prev) => [item, ...prev]);
    showToast(`Notice published: "${newCirc.title}"`, 'success');
  };

  const createExamTimetable = (exam: Omit<ExamTimetableEntity, 'id' | 'status'>) => {
    const item: ExamTimetableEntity = {
      ...exam,
      id: `ex_${Date.now()}`,
      status: 'PUBLISHED'
    };
    setExamTimetables((prev) => [item, ...prev]);
    showToast(`University Exam Scheduled for ${exam.subjectCode}`, 'success');
  };

  const submitComplaint = (studentId: string, studentName: string, studentRollNo: string, reason: string) => {
    if (!currentUser) return;
    const complaint: StaffComplaintEntity = {
      id: `cmp_${Date.now()}`,
      staffId: currentUser.id,
      staffName: currentUser.name,
      department: currentUser.department,
      subjectCode: 'CS3501',
      subjectName: 'Core Class Lecture',
      classYear: '3rd Year',
      section: currentUser.section || 'A',
      studentId,
      studentName,
      studentRollNo,
      reason,
      complaintDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      status: 'PENDING',
      resolutionNote: ''
    };

    setComplaints((prev) => [complaint, ...prev]);
    showToast(`Grievance forwarded to HOD regarding ${studentName}`, 'warning');
  };

  const resolveComplaint = (complaintId: string, resolutionNote: string = 'Resolved by HOD') => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === complaintId
          ? { ...c, status: 'RESOLVED', resolutionNote }
          : c
      )
    );
    showToast('Student grievance marked as resolved', 'success');
  };

  const payFine = (fineId: string, method: string) => {
    const recNo = `AVS-REC-${Math.floor(10000 + Math.random() * 90000)}`;
    const dateStr = new Date().toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    setFines((prev) =>
      prev.map((f) =>
        f.id === fineId
          ? {
              ...f,
              isPaid: true,
              paidDate: dateStr,
              receiptNo: recNo,
              paymentMethod: method
            }
          : f
      )
    );
    showToast(`Payment of ₹${fines.find((f) => f.id === fineId)?.amount || 0} confirmed. Receipt: ${recNo}`, 'success');
  };

  const reviewIdRequest = (request: IdEditRequestEntity, approved: boolean) => {
    setIdRequests((prev) =>
      prev.map((r) => (r.id === request.id ? { ...r, status: approved ? 'APPROVED' : 'REJECTED' } : r))
    );
    showToast(`ID Change Request for ${request.userName} has been ${approved ? 'approved' : 'declined'}`, 'info');
  };

  const openChat = (partner: UserEntity) => {
    setActiveChatPartner(partner);
  };

  const closeChat = () => {
    setActiveChatPartner(null);
  };

  const sendMessage = (text: string) => {
    if (!currentUser || !activeChatPartner || !text.trim()) return;

    const newMsg: ChatMessageEntity = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      senderDepartment: currentUser.department,
      receiverId: activeChatPartner.id,
      receiverName: activeChatPartner.name,
      receiverRole: activeChatPartner.role,
      receiverDepartment: activeChatPartner.department,
      message: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false
    };

    setChatMessages((prev) => [...prev, newMsg]);
  };

  const openQrScanner = () => {
    setQrVerificationResult(null);
    setIsQrScannerOpen(true);
  };

  const closeQrScanner = () => {
    setIsQrScannerOpen(false);
    setQrVerificationResult(null);
  };

  const verifyQrCode = (code: string) => {
    if (!code) {
      setQrVerificationResult(null);
      return;
    }

    // Try finding student by roll number, register number, ID, or JSON parse
    let rollOrId = code;
    try {
      if (code.startsWith('{')) {
        const parsed = JSON.parse(code);
        rollOrId = parsed.rollNumber || parsed.regNumber || parsed.id || code;
      }
    } catch {
      // Not json, use direct string
    }

    const matchedUser = allUsers.find(
      (u) =>
        u.rollNumber.toLowerCase() === rollOrId.toLowerCase() ||
        u.registerNumber.toLowerCase() === rollOrId.toLowerCase() ||
        u.id.toLowerCase() === rollOrId.toLowerCase() ||
        u.name.toLowerCase().includes(rollOrId.toLowerCase())
    );

    if (matchedUser) {
      setQrVerificationResult({
        isValid: true,
        studentName: matchedUser.name,
        regNumber: matchedUser.registerNumber,
        rollNumber: matchedUser.rollNumber,
        department: matchedUser.department,
        year: matchedUser.year,
        validUntil: matchedUser.validUntil,
        message: `VALID ACTIVE CREDENTIAL: ${matchedUser.role} • Security clearance granted for Exam Block / Library / Campus Gate.`
      });
      showToast(`Verified: ${matchedUser.name} (${matchedUser.department})`, 'success');
    } else {
      setQrVerificationResult({
        isValid: false,
        studentName: 'Unknown or Inactive User',
        regNumber: code,
        rollNumber: 'N/A',
        department: 'N/A',
        year: 'N/A',
        validUntil: 'EXPIRED',
        message: 'WARNING: Unrecognized or tampered QR Code signature. Access denied.'
      });
      showToast('Scan Failed: Unrecognized digital ID', 'error');
    }
  };

  return (
    <CollegeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        currentUser,
        allUsers,
        attendanceList,
        timetables,
        examTimetables,
        circulars,
        complaints,
        achievements,
        chatMessages,
        fines,
        idRequests,
        activeChatPartner,
        isQrScannerOpen,
        qrVerificationResult,
        toasts,
        login,
        loginWithGoogle,
        registerUser,
        logout,
        updatePersonalDetails,
        uploadPhoto,
        setPhotoSource,
        markAttendance,
        saveTimetable,
        createCircular,
        createExamTimetable,
        submitComplaint,
        resolveComplaint,
        payFine,
        reviewIdRequest,
        openChat,
        closeChat,
        sendMessage,
        openQrScanner,
        closeQrScanner,
        verifyQrCode,
        showToast,
        removeToast
      }}
    >
      {children}
    </CollegeContext.Provider>
  );
};

export const useCollege = (): CollegeContextType => {
  const context = useContext(CollegeContext);
  if (!context) {
    throw new Error('useCollege must be used within a CollegeProvider');
  }
  return context;
};
