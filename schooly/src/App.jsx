import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import DashboardLayout from './components/DashboardLayout';
import { getTenantSlugFromHost } from './utils/tenant';
import { getSchoolBySlug } from './data/db';
import SchoolMicrosite from './pages/microsite/SchoolMicrosite';
import TenantSitePage, { TenantNotFound } from './pages/microsite/TenantSitePage';

import LandingPage from './pages/landing/LandingPage';
import TermsOfService from './pages/legal/TermsOfService';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import AuthPage from './pages/auth/AuthPage';
import RegisterWizard from './pages/register/RegisterWizard';
import Logout from './pages/Logout';

// Student
import StudentDash from './pages/dashboard/student/StudentDash';
import StudentProfile from './pages/dashboard/student/StudentProfile';
import StudentResults from './pages/dashboard/student/StudentResults';
import StudentAttendance from './pages/dashboard/student/StudentAttendance';
import StudentFees from './pages/dashboard/student/StudentFees';
import { Assignments, Resources } from './pages/dashboard/student/StudentExtras';

// Staff
import StaffDash from './pages/dashboard/staff/StaffDash';

// Admin (legacy super admin)
import AdminDash from './pages/dashboard/admin/AdminDash';
import { AcademicMgmt, Users, Roles } from './pages/dashboard/admin/AdminManagement';
import { SecurityLogs, SystemLogs, SystemConfig } from './pages/dashboard/admin/AdminSystem';
import { AdminBilling, AdminRevenue } from './pages/dashboard/admin/AdminBillingRevenue';

// School admin
import SchoolDash from './pages/dashboard/school/SchoolDash';
import { SchoolSettingsAdmin, SchoolBranding, SchoolPortalUsers, SchoolBilling } from './pages/dashboard/school/SchoolAdminViews';
import WebsiteBuilder from './pages/dashboard/school/WebsiteBuilder';
import JobPostings from './pages/dashboard/school/JobPostings';
import Applications from './pages/dashboard/school/Applications';
import Admissions from './pages/dashboard/school/Admissions';

// Platform admin
import PlatformDash from './pages/dashboard/platform/PlatformDash';
import PlatformSchools from './pages/dashboard/platform/PlatformSchools';
import { PlatformAddSchool, PlatformSchoolsByStatus, PlatformOverdue } from './pages/dashboard/platform/PlatformSchoolMgmt';
import { PlatformRevenue, PlatformPayments, PlatformInvoices, PlatformSubscriptions } from './pages/dashboard/platform/PlatformFinance';
import { PlatformWebsite, PlatformPricing, PlatformAnnouncements, PlatformSupport } from './pages/dashboard/platform/PlatformSite';

// Shared
import StudentList from './pages/dashboard/shared/StudentList';
import AddStudent from './pages/dashboard/shared/AddStudent';
import StaffList from './pages/dashboard/shared/StaffList';
import AddStaff from './pages/dashboard/shared/AddStaff';
import { TakeAttendance, AttendanceReport } from './pages/dashboard/shared/Attendance';
import StaffAttendance from './pages/dashboard/shared/StaffAttendance';
import SubmitLessonNote from './pages/dashboard/shared/SubmitLessonNote';
import ReviewLessonNotes from './pages/dashboard/shared/ReviewLessonNotes';
import { ResultAnalysis } from './pages/dashboard/shared/ResultViews';
import ComputeResult from './pages/dashboard/shared/results/ComputeResult';
import GetAssessmentSheet from './pages/dashboard/shared/results/GetAssessmentSheet';
import SetTermInfo from './pages/dashboard/shared/results/SetTermInfo';
import GetResultSheet from './pages/dashboard/shared/results/GetResultSheet';
import GetSpreadsheet from './pages/dashboard/shared/results/GetSpreadsheet';
import ResultSheetSettingsV2 from './pages/dashboard/shared/results/ResultSheetSettings';
import { ManageSubjects, ManagePsychomotor, ManageAffective, ManageRemarks, ManageClasses, ManageGrading, ManageAssignment } from './pages/dashboard/shared/results/ClassroomManagement';
import { FeeStructure, PaymentRecords, OutstandingFees, Receipts } from './pages/dashboard/shared/FeeViews';
import { LibraryBooks, LibraryBorrowed, LibraryReturned } from './pages/dashboard/shared/LibraryViews';
import Announcements from './pages/dashboard/shared/Announcements';
import Reports from './pages/dashboard/shared/Reports';
import Settings from './pages/dashboard/shared/Settings';
import SchoolSettings from './pages/dashboard/shared/SchoolSettings';
import Timetable from './pages/dashboard/shared/Timetable';
import { ExamTimetable, TimetableGenerator } from './pages/dashboard/shared/TimetableExtra';
import { StudentPromotion, StudentTransfer } from './pages/dashboard/shared/StudentTransferPromotion';

export default function App() {
  // Real subdomain deployment (e.g. greenfield-academy.smartschoolmis.ng):
  // the whole site becomes that school's public microsite at "/".
  // Locally / in preview, this is always null — use /site/:slug instead (see route below).
  const tenantSlug = getTenantSlugFromHost();
  const tenantSchool = tenantSlug ? getSchoolBySlug(tenantSlug) : null;

  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={
              tenantSlug
                ? (tenantSchool ? <SchoolMicrosite school={tenantSchool} /> : <TenantNotFound slug={tenantSlug} />)
                : <LandingPage />
            } />
            {/* Path-based preview of a tenant's microsite — works in any environment,
                including this sandbox where real wildcard subdomains can't be tested. */}
            <Route path="/site/:slug" element={<TenantSitePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/auth/:role" element={<AuthPage />} />
            <Route path="/register" element={<RegisterWizard />} />
            <Route path="/terms" element={<TermsOfService />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/logout" element={<Logout />} />

            {/* Dashboard shell (protected) */}
            <Route element={<DashboardLayout />}>
              {/* ---- Student ---- */}
              <Route path="/student/dashboard" element={<StudentDash />} />
              <Route path="/student/profile" element={<StudentProfile />} />
              <Route path="/student/results" element={<StudentResults />} />
              <Route path="/student/attendance" element={<StudentAttendance />} />
              <Route path="/student/fees" element={<StudentFees />} />
              <Route path="/student/timetable" element={<Timetable role="student" />} />
              <Route path="/student/assignments" element={<Assignments />} />
              <Route path="/student/announcements" element={<Announcements />} />
              <Route path="/student/resources" element={<Resources />} />
              <Route path="/student/settings" element={<Settings />} />

              {/* ---- Staff ---- */}
              <Route path="/staff/dashboard" element={<StaffDash />} />
              <Route path="/staff/students" element={<StudentList basePath="staff" />} />
              <Route path="/staff/student-add" element={<AddStudent basePath="staff" />} />
              <Route path="/staff/student-promotion" element={<StudentPromotion />} />
              <Route path="/staff/student-transfer" element={<StudentTransfer />} />
              <Route path="/staff/attendance" element={<TakeAttendance />} />
              <Route path="/staff/attendance-daily" element={<AttendanceReport period="Daily" />} />
              <Route path="/staff/attendance-weekly" element={<AttendanceReport period="Weekly" />} />
              <Route path="/staff/attendance-monthly" element={<AttendanceReport period="Monthly" />} />
              <Route path="/staff/assessment-sheet" element={<GetAssessmentSheet />} />
              <Route path="/staff/compute-result" element={<ComputeResult />} />
              <Route path="/staff/result-term-info" element={<SetTermInfo />} />
              <Route path="/staff/result-sheet" element={<GetResultSheet />} />
              <Route path="/staff/spreadsheet" element={<GetSpreadsheet />} />
              <Route path="/staff/result-sheet-settings" element={<ResultSheetSettingsV2 />} />
              <Route path="/staff/manage-assignment" element={<ManageAssignment />} />
              <Route path="/staff/manage-subjects" element={<ManageSubjects />} />
              <Route path="/staff/manage-psychomotor" element={<ManagePsychomotor />} />
              <Route path="/staff/manage-affective" element={<ManageAffective />} />
              <Route path="/staff/manage-classes" element={<ManageClasses />} />
              <Route path="/staff/manage-grading" element={<ManageGrading />} />
              <Route path="/staff/manage-remarks" element={<ManageRemarks />} />
              <Route path="/staff/timetable-class" element={<Timetable role="staff" />} />
              <Route path="/staff/timetable-exam" element={<ExamTimetable />} />
              <Route path="/staff/timetable-generator" element={<TimetableGenerator />} />
              <Route path="/staff/lesson-notes" element={<SubmitLessonNote />} />
              <Route path="/staff/fees" element={<FeeStructure />} />
              <Route path="/staff/payments" element={<PaymentRecords />} />
              <Route path="/staff/outstanding" element={<OutstandingFees />} />
              <Route path="/staff/receipts" element={<Receipts />} />
              <Route path="/staff/library-books" element={<LibraryBooks />} />
              <Route path="/staff/library-borrowed" element={<LibraryBorrowed />} />
              <Route path="/staff/library-returned" element={<LibraryReturned />} />
              <Route path="/staff/announcements-news" element={<Announcements filter="news" />} />
              <Route path="/staff/announcements-notices" element={<Announcements filter="notices" />} />
              <Route path="/staff/reports" element={<Reports role="staff" />} />
              <Route path="/staff/settings" element={<Settings />} />
              <Route path="/staff/staff-attendance" element={<StaffAttendance />} />

              {/* ---- Legacy Admin (super admin) ---- */}
              <Route path="/admin/dashboard" element={<AdminDash />} />
              <Route path="/admin/students" element={<StudentList basePath="admin" />} />
              <Route path="/admin/staff" element={<StaffList basePath="admin" />} />
              <Route path="/admin/academic" element={<AcademicMgmt />} />
              <Route path="/admin/attendance" element={<AttendanceReport period="Monthly" />} />
              <Route path="/admin/fees" element={<FeeStructure />} />
              <Route path="/admin/results" element={<ResultAnalysis />} />
              <Route path="/admin/reports" element={<Reports role="admin" />} />
              <Route path="/admin/settings" element={<SchoolSettings />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/roles" element={<Roles />} />
              <Route path="/admin/security-logs" element={<SecurityLogs />} />
              <Route path="/admin/system-logs" element={<SystemLogs />} />
              <Route path="/admin/system-config" element={<SystemConfig />} />
              <Route path="/admin/billing" element={<AdminBilling />} />
              <Route path="/admin/revenue" element={<AdminRevenue />} />

              {/* ---- School Admin ---- */}
              <Route path="/school/dashboard" element={<SchoolDash />} />
              <Route path="/school/students" element={<StudentList basePath="school" />} />
              <Route path="/school/student-add" element={<AddStudent basePath="school" />} />
              <Route path="/school/student-promotion" element={<StudentPromotion />} />
              <Route path="/school/student-transfer" element={<StudentTransfer />} />
              <Route path="/school/staff" element={<StaffList basePath="school" addPath="school/staff-add" />} />
              <Route path="/school/staff-add" element={<AddStaff basePath="school" />} />
              <Route path="/school/staff-attendance" element={<StaffAttendance />} />
              <Route path="/school/attendance" element={<TakeAttendance />} />
              <Route path="/school/attendance-daily" element={<AttendanceReport period="Daily" />} />
              <Route path="/school/attendance-weekly" element={<AttendanceReport period="Weekly" />} />
              <Route path="/school/attendance-monthly" element={<AttendanceReport period="Monthly" />} />
              <Route path="/school/assessment-sheet" element={<GetAssessmentSheet />} />
              <Route path="/school/compute-result" element={<ComputeResult />} />
              <Route path="/school/result-term-info" element={<SetTermInfo />} />
              <Route path="/school/result-sheet" element={<GetResultSheet />} />
              <Route path="/school/spreadsheet" element={<GetSpreadsheet />} />
              <Route path="/school/result-sheet-settings" element={<ResultSheetSettingsV2 />} />
              <Route path="/school/manage-assignment" element={<ManageAssignment />} />
              <Route path="/school/manage-subjects" element={<ManageSubjects />} />
              <Route path="/school/manage-psychomotor" element={<ManagePsychomotor />} />
              <Route path="/school/manage-affective" element={<ManageAffective />} />
              <Route path="/school/manage-classes" element={<ManageClasses />} />
              <Route path="/school/manage-grading" element={<ManageGrading />} />
              <Route path="/school/manage-remarks" element={<ManageRemarks />} />
              <Route path="/school/timetable" element={<Timetable role="school_admin" />} />
              <Route path="/school/lesson-notes-review" element={<ReviewLessonNotes />} />
              <Route path="/school/fees" element={<FeeStructure />} />
              <Route path="/school/fee-payments" element={<PaymentRecords />} />
              <Route path="/school/fee-outstanding" element={<OutstandingFees />} />
              <Route path="/school/fee-receipts" element={<Receipts />} />
              <Route path="/school/library" element={<LibraryBooks />} />
              <Route path="/school/announcements" element={<Announcements />} />
              <Route path="/school/reports" element={<Reports role="school_admin" />} />
              <Route path="/school/billing" element={<SchoolBilling />} />
              <Route path="/school/website" element={<WebsiteBuilder />} />
              <Route path="/school/job-postings" element={<JobPostings />} />
              <Route path="/school/applications" element={<Applications />} />
              <Route path="/school/admissions" element={<Admissions />} />
              <Route path="/school/settings" element={<SchoolSettingsAdmin />} />
              <Route path="/school/branding" element={<SchoolBranding />} />
              <Route path="/school/users" element={<SchoolPortalUsers />} />

              {/* ---- Platform Admin ---- */}
              <Route path="/platform/dashboard" element={<PlatformDash />} />
              <Route path="/platform/schools" element={<PlatformSchools />} />
              <Route path="/platform/schools-add" element={<PlatformAddSchool />} />
              <Route path="/platform/schools-trial" element={<PlatformSchoolsByStatus status="trial" />} />
              <Route path="/platform/schools-expired" element={<PlatformSchoolsByStatus status="expired" />} />
              <Route path="/platform/schools-overdue" element={<PlatformOverdue />} />
              <Route path="/platform/revenue" element={<PlatformRevenue />} />
              <Route path="/platform/payments" element={<PlatformPayments />} />
              <Route path="/platform/invoices" element={<PlatformInvoices />} />
              <Route path="/platform/subscriptions" element={<PlatformSubscriptions />} />
              <Route path="/platform/website" element={<PlatformWebsite />} />
              <Route path="/platform/pricing" element={<PlatformPricing />} />
              <Route path="/platform/announcements" element={<PlatformAnnouncements />} />
              <Route path="/platform/support" element={<PlatformSupport />} />
              <Route path="/platform/users" element={<Users />} />
              <Route path="/platform/security" element={<SecurityLogs />} />
              <Route path="/platform/system-logs" element={<SystemLogs />} />
              <Route path="/platform/config" element={<SystemConfig />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
