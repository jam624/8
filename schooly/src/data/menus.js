// Sidebar navigation config per role. Ported from the original MENUS object.
export const MENUS = {
  student: [
    { id: 'student/dashboard', icon: 'tachometer-alt', label: 'Dashboard' },
    { id: 'student/profile', icon: 'user-circle', label: 'My Profile' },
    { id: 'student/results', icon: 'chart-bar', label: 'My Results' },
    { id: 'student/attendance', icon: 'calendar-check', label: 'Attendance' },
    { id: 'student/fees', icon: 'wallet', label: 'School Fees' },
    { id: 'student/timetable', icon: 'clock', label: 'Timetable' },
    { id: 'student/assignments', icon: 'book-open', label: 'Assignments' },
    { id: 'student/announcements', icon: 'bullhorn', label: 'Announcements' },
    { id: 'student/resources', icon: 'download', label: 'Learning Resources' },
    { id: 'student/settings', icon: 'cog', label: 'Settings' },
  ],
  platform_admin: [
    { id: 'platform/dashboard', icon: 'tachometer-alt', label: 'Dashboard' },
    { group: 'Schools', items: [
      { id: 'platform/schools', icon: 'school', label: 'All Schools' },
      { id: 'platform/schools-add', icon: 'plus-circle', label: 'Add School' },
      { id: 'platform/schools-trial', icon: 'clock', label: 'Trial Schools' },
      { id: 'platform/schools-expired', icon: 'exclamation-circle', label: 'Expired Schools' },
      { id: 'platform/schools-overdue', icon: 'bell', label: 'Overdue Alerts' },
    ]},
    { group: 'Revenue', items: [
      { id: 'platform/revenue', icon: 'chart-line', label: 'Revenue Dashboard' },
      { id: 'platform/payments', icon: 'credit-card', label: 'All Payments' },
      { id: 'platform/invoices', icon: 'file-invoice-dollar', label: 'Invoices' },
      { id: 'platform/subscriptions', icon: 'crown', label: 'Subscriptions' },
    ]},
    { group: 'Platform', items: [
      { id: 'platform/website', icon: 'globe', label: 'Website Settings' },
      { id: 'platform/pricing', icon: 'tags', label: 'Pricing & Plans' },
      { id: 'platform/announcements', icon: 'bullhorn', label: 'Announcements' },
      { id: 'platform/support', icon: 'headset', label: 'Support Tickets' },
    ]},
    { group: 'System', items: [
      { id: 'platform/users', icon: 'users', label: 'All Users' },
      { id: 'platform/security', icon: 'shield-alt', label: 'Security Logs' },
      { id: 'platform/system-logs', icon: 'terminal', label: 'System Logs' },
      { id: 'platform/config', icon: 'cogs', label: 'System Config' },
    ]},
  ],
  school_admin: [
    { id: 'school/dashboard', icon: 'tachometer-alt', label: 'Dashboard' },
    { group: 'Academic', items: [
      { id: 'school/students', icon: 'user-graduate', label: 'Student Management', sub: [
        { id: 'school/students', label: 'Student List' },
        { id: 'school/student-add', label: 'Add Student' },
        { id: 'school/student-promotion', label: 'Promotion' },
        { id: 'school/student-transfer', label: 'Transfer' },
      ]},
      { id: 'school/staff', icon: 'chalkboard-teacher', label: 'Staff Management', sub: [
        { id: 'school/staff', label: 'Staff List' },
        { id: 'school/staff-add', label: 'Add Staff' },
        { id: 'school/staff-attendance', label: 'Staff Attendance' },
      ]},
      { id: 'school/attendance', icon: 'calendar-check', label: 'Attendance', sub: [
        { id: 'school/attendance', label: 'Take Attendance' },
        { id: 'school/attendance-daily', label: 'Daily Report' },
        { id: 'school/attendance-weekly', label: 'Weekly Report' },
        { id: 'school/attendance-monthly', label: 'Monthly Report' },
      ]},
      { id: 'school/results', icon: 'chart-bar', label: 'Result Management', sub: [
        { id: 'school/assessment-sheet', label: 'Get Assessment Sheet' },
        { id: 'school/compute-result', label: 'Compute Result' },
        { id: 'school/result-term-info', label: 'Set Student Result Term Info' },
        { id: 'school/result-sheet', label: 'Get Result Sheet' },
        { id: 'school/spreadsheet', label: 'Get Spreadsheet' },
        { id: 'school/result-sheet-settings', label: 'Result Sheet Settings' },
      ]},
      { id: 'school/timetable', icon: 'clock', label: 'Timetable' },
      { id: 'school/lesson-notes-review', icon: 'file-signature', label: 'Lesson Notes Review' },
    ]},
    { group: 'Classroom Management', items: [
      { id: 'school/manage-assignment', icon: 'user-tag', label: 'Manage Assignment' },
      { id: 'school/manage-subjects', icon: 'book', label: 'Manage Subjects|Cognitive' },
      { id: 'school/manage-psychomotor', icon: 'hand-sparkles', label: 'Manage Psychomotor' },
      { id: 'school/manage-affective', icon: 'heart', label: 'Manage Affective' },
      { id: 'school/manage-classes', icon: 'chalkboard', label: 'Manage Classes' },
      { id: 'school/manage-grading', icon: 'percentage', label: 'Manage Grading' },
      { id: 'school/manage-remarks', icon: 'comment-dots', label: 'Manage Remarks' },
    ]},
    { group: 'Finance', items: [
      { id: 'school/fees', icon: 'wallet', label: 'Fees Management', sub: [
        { id: 'school/fees', label: 'Fee Structure' },
        { id: 'school/fee-payments', label: 'Payment Records' },
        { id: 'school/fee-outstanding', label: 'Outstanding Fees' },
        { id: 'school/fee-receipts', label: 'Receipts' },
      ]},
    ]},
    { group: 'Content', items: [
      { id: 'school/library', icon: 'book-reader', label: 'Library' },
      { id: 'school/announcements', icon: 'bullhorn', label: 'Announcements' },
      { id: 'school/reports', icon: 'file-alt', label: 'Reports' },
    ]},
    { group: 'Admissions', items: [
      { id: 'school/admissions', icon: 'door-open', label: 'Admissions' },
    ]},
    { group: 'Recruitment', items: [
      { id: 'school/job-postings', icon: 'briefcase', label: 'Job Postings' },
      { id: 'school/applications', icon: 'inbox', label: 'Applications' },
    ]},
    { group: 'Website', items: [
      { id: 'school/website', icon: 'globe', label: 'Website Builder' },
    ]},
    { group: 'Account', items: [
      { id: 'school/billing', icon: 'credit-card', label: 'Billing & Subscription' },
      { id: 'school/settings', icon: 'cog', label: 'School Settings' },
      { id: 'school/branding', icon: 'palette', label: 'Branding & Theme' },
      { id: 'school/users', icon: 'users', label: 'Portal Users' },
    ]},
  ],
  staff: [
    { id: 'staff/dashboard', icon: 'tachometer-alt', label: 'Dashboard' },
    { group: 'Academic', items: [
      { id: 'staff/students', icon: 'user-graduate', label: 'Student Management', sub: [
        { id: 'staff/students', label: 'Student List' },
        { id: 'staff/student-add', label: 'Add Student' },
        { id: 'staff/student-promotion', label: 'Promotion' },
        { id: 'staff/student-transfer', label: 'Transfer' },
      ]},
      { id: 'staff/attendance', icon: 'calendar-check', label: 'Attendance', sub: [
        { id: 'staff/attendance', label: 'Take Attendance' },
        { id: 'staff/attendance-daily', label: 'Daily Report' },
        { id: 'staff/attendance-weekly', label: 'Weekly Report' },
        { id: 'staff/attendance-monthly', label: 'Monthly Report' },
      ]},
      { id: 'staff/results', icon: 'chart-bar', label: 'Result Management', sub: [
        { id: 'staff/assessment-sheet', label: 'Get Assessment Sheet' },
        { id: 'staff/compute-result', label: 'Compute Result' },
        { id: 'staff/result-term-info', label: 'Set Student Result Term Info' },
        { id: 'staff/result-sheet', label: 'Get Result Sheet' },
        { id: 'staff/spreadsheet', label: 'Get Spreadsheet' },
        { id: 'staff/result-sheet-settings', label: 'Result Sheet Settings' },
      ]},
      { id: 'staff/timetable-class', icon: 'clock', label: 'Timetable', sub: [
        { id: 'staff/timetable-class', label: 'Class Timetable' },
        { id: 'staff/timetable-exam', label: 'Exam Timetable' },
        { id: 'staff/timetable-generator', label: 'Generator' },
      ]},
      { id: 'staff/lesson-notes', icon: 'file-signature', label: 'Lesson Notes' },
    ]},
    { group: 'Classroom Management', items: [
      { id: 'staff/manage-assignment', icon: 'user-tag', label: 'Manage Assignment' },
      { id: 'staff/manage-subjects', icon: 'book', label: 'Manage Subjects|Cognitive' },
      { id: 'staff/manage-psychomotor', icon: 'hand-sparkles', label: 'Manage Psychomotor' },
      { id: 'staff/manage-affective', icon: 'heart', label: 'Manage Affective' },
      { id: 'staff/manage-classes', icon: 'chalkboard', label: 'Manage Classes' },
      { id: 'staff/manage-grading', icon: 'percentage', label: 'Manage Grading' },
      { id: 'staff/manage-remarks', icon: 'comment-dots', label: 'Manage Remarks' },
    ]},
    { group: 'Finance', items: [
      { id: 'staff/fees', icon: 'wallet', label: 'Fees Management', sub: [
        { id: 'staff/fees', label: 'Fee Structure' },
        { id: 'staff/payments', label: 'Payment Records' },
        { id: 'staff/outstanding', label: 'Outstanding Fees' },
        { id: 'staff/receipts', label: 'Receipts' },
      ]},
    ]},
    { group: 'Others', items: [
      { id: 'staff/library-books', icon: 'book-reader', label: 'Library', sub: [
        { id: 'staff/library-books', label: 'Books' },
        { id: 'staff/library-borrowed', label: 'Borrowed Books' },
        { id: 'staff/library-returned', label: 'Returned Books' },
      ]},
      { id: 'staff/announcements-news', icon: 'bullhorn', label: 'Announcements', sub: [
        { id: 'staff/announcements-news', label: 'News & Events' },
        { id: 'staff/announcements-notices', label: 'Notices & Circulars' },
      ]},
      { id: 'staff/reports', icon: 'file-alt', label: 'Reports' },
      { id: 'staff/settings', icon: 'cog', label: 'Settings' },
    ]},
  ],
  admin: [
    { id: 'admin/dashboard', icon: 'tachometer-alt', label: 'Dashboard' },
    { group: 'Management', items: [
      { id: 'admin/students', icon: 'user-graduate', label: 'Students' },
      { id: 'admin/staff', icon: 'chalkboard-teacher', label: 'Staff' },
      { id: 'admin/academic', icon: 'graduation-cap', label: 'Academic' },
    ]},
    { group: 'Operations', items: [
      { id: 'admin/attendance', icon: 'calendar-check', label: 'Attendance' },
      { id: 'admin/fees', icon: 'wallet', label: 'Fees' },
      { id: 'admin/results', icon: 'chart-bar', label: 'Results' },
      { id: 'admin/reports', icon: 'file-alt', label: 'Reports' },
    ]},
    { group: 'System', items: [
      { id: 'admin/settings', icon: 'school', label: 'School Settings' },
      { id: 'admin/users', icon: 'users', label: 'Users' },
      { id: 'admin/roles', icon: 'user-lock', label: 'Roles & Permissions' },
      { id: 'admin/security-logs', icon: 'shield-alt', label: 'Security Logs' },
      { id: 'admin/system-logs', icon: 'terminal', label: 'System Logs' },
      { id: 'admin/system-config', icon: 'cogs', label: 'System Config' },
    ]},
    { group: 'Billing', items: [
      { id: 'admin/billing', icon: 'credit-card', label: 'Subscription & Billing' },
      { id: 'admin/revenue', icon: 'chart-line', label: 'Revenue Dashboard' },
    ]},
  ],
};

export const ROLE_LABELS = {
  student: 'Student', staff: 'Staff', admin: 'Admin',
  platform_admin: 'Platform Owner', school_admin: 'School Admin',
};
