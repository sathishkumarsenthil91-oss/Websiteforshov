import React, { useState } from 'react';
import { useCollege } from './context/CollegeContext';
import { AuthScreen } from './screens/AuthScreen';
import { StudentDashboardScreen } from './screens/StudentDashboardScreen';
import { StaffDashboardScreen } from './screens/StaffDashboardScreen';
import { HodDashboardScreen } from './screens/HodDashboardScreen';
import { VpDashboardScreen } from './screens/VpDashboardScreen';
import { PrincipalDashboardScreen } from './screens/PrincipalDashboardScreen';
import { Navbar } from './components/Navbar';
import { InstagramBottomNavBar } from './components/InstagramBottomNavBar';
import { ConnectionsChatModal } from './components/ConnectionsChatModal';
import { QrScannerModal } from './components/QrScannerModal';
import { ToastContainer } from './components/ToastContainer';

export const AppContent: React.FC = () => {
  const { currentUser, activeChatPartner, openChat, allUsers } = useCollege();

  // Tab states for each role
  const [studentTab, setStudentTab] = useState<'ID_CARD' | 'ATTENDANCE' | 'TIMETABLE' | 'FINES' | 'PROFILE'>('ID_CARD');
  const [staffTab, setStaffTab] = useState<'HOME' | 'ATTENDANCE' | 'TIMETABLE' | 'COMPLAINTS' | 'PROFILE'>('HOME');
  const [hodTab, setHodTab] = useState<'OVERVIEW' | 'GRIEVANCES' | 'FACULTY' | 'NOTICES' | 'PROFILE'>('OVERVIEW');
  const [vpTab, setVpTab] = useState<'ACADEMICS' | 'EXAMS' | 'SUPERVISION' | 'CIRCULARS' | 'PROFILE'>('ACADEMICS');
  const [principalTab, setPrincipalTab] = useState<'INSTITUTION' | 'DEPARTMENTS' | 'AUDIT' | 'ANNOUNCEMENTS' | 'PROFILE'>('INSTITUTION');

  const [isConnectionsChatOpen, setIsConnectionsChatOpen] = useState(false);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#ebf0f7] dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 transition-colors duration-200">
        <AuthScreen />
        <ToastContainer />
      </div>
    );
  }

  const handleOpenGlobalChat = () => {
    // Pick the first available chat partner if none selected
    const partner = activeChatPartner || allUsers.find((u) => u.id !== currentUser.id) || allUsers[1];
    if (partner) {
      openChat(partner);
    }
    setIsConnectionsChatOpen(true);
  };

  const getActiveTab = () => {
    switch (currentUser.role) {
      case 'STUDENT':
        return studentTab;
      case 'STAFF':
        return staffTab;
      case 'HOD':
        return hodTab;
      case 'VP':
        return vpTab;
      case 'PRINCIPAL':
        return principalTab;
    }
  };

  const handleSelectTab = (tab: any) => {
    switch (currentUser.role) {
      case 'STUDENT':
        setStudentTab(tab);
        break;
      case 'STAFF':
        setStaffTab(tab);
        break;
      case 'HOD':
        setHodTab(tab);
        break;
      case 'VP':
        setVpTab(tab);
        break;
      case 'PRINCIPAL':
        setPrincipalTab(tab);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#ebf0f7] dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 flex flex-col pb-20 transition-colors duration-200">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentUser.role === 'STUDENT' && (
          <StudentDashboardScreen
            activeTab={studentTab}
            onSelectTab={setStudentTab}
          />
        )}

        {currentUser.role === 'STAFF' && (
          <StaffDashboardScreen
            activeTab={staffTab}
            onSelectTab={setStaffTab}
          />
        )}

        {currentUser.role === 'HOD' && (
          <HodDashboardScreen
            activeTab={hodTab}
            onSelectTab={setHodTab}
          />
        )}

        {currentUser.role === 'VP' && (
          <VpDashboardScreen
            activeTab={vpTab}
            onSelectTab={setVpTab}
          />
        )}

        {currentUser.role === 'PRINCIPAL' && (
          <PrincipalDashboardScreen
            activeTab={principalTab}
            onSelectTab={setPrincipalTab}
          />
        )}
      </main>

      {/* Floating Instagram-style Bottom Navigation Bar */}
      <InstagramBottomNavBar
        role={currentUser.role}
        activeTab={getActiveTab()}
        onSelectTab={handleSelectTab}
        onOpenChat={handleOpenGlobalChat}
      />

      {/* Direct Messaging Chat Modal */}
      {(activeChatPartner || isConnectionsChatOpen) && <ConnectionsChatModal />}

      {/* Security QR Scanner Viewfinder Modal */}
      <QrScannerModal />

      {/* Global Toast System */}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return <AppContent />;
}

export default App;
