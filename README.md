# SHOV - Smart Digital ID & Academic Management System

SHOV is a comprehensive, multi-tiered digital campus management platform and smart ID credential system for students, faculty, heads of departments, vice principals, and the principal executive directorate.

## Architecture
- **Framework**: React 19 + Vite + TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **QR Code**: Cryptographic QR Generation & Simulation (`qrcode.react`)
- **Persistence**: LocalStorage with Seed Data fallback

## Core Features
1. **Interactive 3D Digital ID Card**:
   - 3D Flip capability showing front identification details and reverse encrypted QR code.
   - Profile photo upload and Google sync mode toggle.
   - Dynamic real-time editing of personal and academic details.
2. **Role-Based Portals**:
   - **Student**: Attendance metrics, class timetables, exam schedules, honors showcase, and fee/dues portal.
   - **Staff**: Single-tap daily attendance marking, lecture schedule management, student grievance escalation to HOD, and class announcements.
   - **HOD**: Department faculty roster, resolution of staff grievances, departmental metrics, and circulars.
   - **Vice Principal**: Examination timetable scheduler, academic audits, and multi-department supervision.
   - **Principal**: Executive institutional analytics, NBA/NAAC accreditation oversight, and campus-wide policy broadcasts.
3. **Connections & Real-time Chat**:
   - Multi-role messaging with quick replies and unread indicators.
4. **Bursar & Fine Settlement Portal**:
   - Bill payments with UPI/Card checkout simulation and downloadable official receipts.
5. **Campus Security & Gate Scanner**:
   - Viewfinder with animated laser line and real-time credential verification for exam halls and campus checkpoints.
