// Mock data layer — ported 1:1 from the original vanilla-JS app's DB object.
// Replace these with real API calls when wiring up a backend (see README).

import { getAllRegisteredSchools, getRegisteredSchool, getRegisteredSchoolBySlug } from './tenantStore';
export { PLATFORM_DOMAIN, slugify, suggestInitials } from './resultConfigDefaults';

function genAttendance() {
  const s = ['present', 'present', 'present', 'present', 'absent', 'late'];
  const out = {};
  for (let d = 1; d <= 30; d++) out[d] = s[Math.floor(Math.random() * s.length)];
  return out;
}

export const DB = {
  students: [
    { id: 'STU001', first: 'John', last: 'Doe', gender: 'Male', cls: 'SS3 Science', dob: '2007-05-12', phone: '08012345678', email: 'john.doe@smis.ng', addr: '12 Lagos Street, Ikeja, Lagos', parent: 'Mr. Emmanuel Doe', parentPhone: '08087654321', admitted: '2021-09-15', status: 'Active', photo: 'https://images.pexels.com/photos/28593051/pexels-photo-28593051.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200' },
    { id: 'STU002', first: 'Jane', last: 'Smith', gender: 'Female', cls: 'SS3 Science', dob: '2007-08-22', phone: '08023456789', email: 'jane.smith@smis.ng', addr: '45 Abuja Crescent, Garki', parent: 'Mrs. Grace Smith', parentPhone: '08098765432', admitted: '2021-09-15', status: 'Active', photo: 'https://images.pexels.com/photos/34328138/pexels-photo-34328138.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=200&w=200' },
    { id: 'STU003', first: 'Michael', last: 'Johnson', gender: 'Male', cls: 'SS2 Arts', dob: '2008-02-14', phone: '08034567890', email: 'michael.j@smis.ng', addr: '7 Kano Road, Sabon Gari', parent: 'Mr. James Johnson', parentPhone: '08034567891', admitted: '2022-09-12', status: 'Active', photo: '' },
    { id: 'STU004', first: 'Mary', last: 'Brown', gender: 'Female', cls: 'SS2 Science', dob: '2008-11-30', phone: '08045678901', email: 'mary.brown@smis.ng', addr: '23 Port Harcourt Ave', parent: 'Dr. Sarah Brown', parentPhone: '08045678902', admitted: '2022-09-12', status: 'Active', photo: '' },
    { id: 'STU005', first: 'David', last: 'Wilson', gender: 'Male', cls: 'SS1 Science', dob: '2009-04-18', phone: '08056789012', email: 'david.w@smis.ng', addr: '89 Enugu Lane, Independence Layout', parent: 'Mr. Peter Wilson', parentPhone: '08056789013', admitted: '2023-09-18', status: 'Active', photo: '' },
    { id: 'STU006', first: 'Sarah', last: 'Davis', gender: 'Female', cls: 'SS1 Arts', dob: '2009-07-25', phone: '08067890123', email: 'sarah.d@smis.ng', addr: '34 Ibadan Street, Bodija', parent: 'Mrs. Esther Davis', parentPhone: '08067890124', admitted: '2023-09-18', status: 'Active', photo: '' },
    { id: 'STU007', first: 'James', last: 'Anderson', gender: 'Male', cls: 'JSS3', dob: '2010-09-10', phone: '08078901234', email: 'james.a@smis.ng', addr: '56 Benin City Road, GRA', parent: 'Mr. Andrew Anderson', parentPhone: '08078901235', admitted: '2024-01-10', status: 'Active', photo: '' },
    { id: 'STU008', first: 'Emily', last: 'Thomas', gender: 'Female', cls: 'JSS2', dob: '2011-01-05', phone: '08089012345', email: 'emily.t@smis.ng', addr: '67 Calabar Street, Marian', parent: 'Mrs. Joy Thomas', parentPhone: '08089012346', admitted: '2024-01-10', status: 'Active', photo: '' },
    { id: 'STU009', first: 'Daniel', last: 'Okoro', gender: 'Male', cls: 'PRIMARY_5', dob: '2014-03-11', phone: '08090123456', email: 'daniel.o@smis.ng', addr: '14 Awolowo Road, Ikoyi', parent: 'Mr. Chidi Okoro', parentPhone: '08090123457', admitted: '2019-09-10', status: 'Active', photo: '' },
    { id: 'STU010', first: 'Faith', last: 'Nwachukwu', gender: 'Female', cls: 'PRIMARY_3', dob: '2016-06-02', phone: '08090123458', email: 'faith.n@smis.ng', addr: '9 Adeola Odeku Street, VI', parent: 'Mrs. Ijeoma Nwachukwu', parentPhone: '08090123459', admitted: '2021-09-08', status: 'Active', photo: '' },
    { id: 'STU011', first: 'Samuel', last: 'Bassey', gender: 'Male', cls: 'PRIMARY_1', dob: '2018-11-20', phone: '08090123460', email: 'samuel.b@smis.ng', addr: '3 Marina Road, Calabar', parent: 'Mr. Effiong Bassey', parentPhone: '08090123461', admitted: '2023-09-12', status: 'Active', photo: '' },
    { id: 'STU012', first: 'Blessing', last: 'Uche', gender: 'Female', cls: 'NURSERY_2', dob: '2020-02-14', phone: '08090123462', email: 'blessing.u@smis.ng', addr: '22 Zik Avenue, Awka', parent: 'Mrs. Nkechi Uche', parentPhone: '08090123463', admitted: '2024-09-09', status: 'Active', photo: '' },
  ],
  staff: [
    { id: 'STF001', first: 'John', last: 'Doe', role: 'Administrator', dept: 'Administration', phone: '08011112222', email: 'john.doe@smis.ng', status: 'Active', section: 'both' },
    { id: 'STF002', first: 'Amaka', last: 'Obi', role: 'Teacher', dept: 'Mathematics', phone: '08022223333', email: 'amaka.obi@smis.ng', status: 'Active', section: 'secondary' },
    { id: 'STF003', first: 'Babatunde', last: 'Ade', role: 'Teacher', dept: 'English Language', phone: '08033334444', email: 'babatunde.ade@smis.ng', status: 'Active', section: 'secondary' },
    { id: 'STF004', first: 'Ngozi', last: 'Eze', role: 'Teacher', dept: 'Sciences', phone: '08044445555', email: 'ngozi.eze@smis.ng', status: 'Active', section: 'secondary' },
    { id: 'STF005', first: 'Yusuf', last: 'Bello', role: 'Bursar', dept: 'Finance', phone: '08055556666', email: 'yusuf.bello@smis.ng', status: 'Active', section: 'both' },
    { id: 'STF006', first: 'Fatima', last: 'Ali', role: 'Librarian', dept: 'Library', phone: '08066667777', email: 'fatima.ali@smis.ng', status: 'Active', section: 'both' },
    { id: 'STF007', first: 'Grace', last: 'Adamu', role: 'Teacher', dept: 'Primary Education', phone: '08077778888', email: 'grace.adamu@smis.ng', status: 'Active', section: 'primary' },
    { id: 'STF008', first: 'Peter', last: 'Nnamdi', role: 'Teacher', dept: 'Early Years', phone: '08088889999', email: 'peter.nnamdi@smis.ng', status: 'Active', section: 'primary' },
  ],
  classes: [
    { name: 'SS3 Science', teacher: 'Mr. Babatunde Ade', students: 42, room: 'Lab 1' },
    { name: 'SS3 Arts', teacher: 'Mrs. Amaka Obi', students: 38, room: 'Room 12' },
    { name: 'SS2 Science', teacher: 'Mrs. Ngozi Eze', students: 45, room: 'Lab 2' },
    { name: 'SS2 Arts', teacher: 'Mr. Yusuf Bello', students: 40, room: 'Room 10' },
    { name: 'SS1 Science', teacher: 'Miss Fatima Ali', students: 48, room: 'Lab 3' },
    { name: 'SS1 Arts', teacher: 'Mr. John Doe', students: 35, room: 'Room 8' },
    { name: 'JSS3', teacher: 'Mrs. Amaka Obi', students: 50, room: 'Room 5' },
    { name: 'JSS2', teacher: 'Mr. Babatunde Ade', students: 46, room: 'Room 4' },
    { name: 'PRIMARY_5', teacher: 'Mrs. Grace Adamu', students: 32, room: 'Room P5' },
    { name: 'PRIMARY_3', teacher: 'Mrs. Grace Adamu', students: 30, room: 'Room P3' },
    { name: 'PRIMARY_1', teacher: 'Mr. Peter Nnamdi', students: 28, room: 'Room P1' },
    { name: 'NURSERY_2', teacher: 'Mr. Peter Nnamdi', students: 20, room: 'Room N2' },
  ],
  subjects: [
    { name: 'Mathematics', code: 'MTH', cat: 'Science', teacher: 'Mrs. Amaka Obi' },
    { name: 'English Language', code: 'ENG', cat: 'Arts', teacher: 'Mr. Babatunde Ade' },
    { name: 'Physics', code: 'PHY', cat: 'Science', teacher: 'Mrs. Ngozi Eze' },
    { name: 'Chemistry', code: 'CHM', cat: 'Science', teacher: 'Mr. Yusuf Bello' },
    { name: 'Biology', code: 'BIO', cat: 'Science', teacher: 'Mrs. Ngozi Eze' },
    { name: 'Further Mathematics', code: 'FMT', cat: 'Science', teacher: 'Mrs. Amaka Obi' },
    { name: 'Civic Education', code: 'CIV', cat: 'Arts', teacher: 'Miss Fatima Ali' },
    { name: 'Economics', code: 'ECO', cat: 'Arts', teacher: 'Mr. John Doe' },
  ],
  fees: [
    { sid: 'STU001', term: 'First Term', session: '2025/2026', total: 120000, paid: 120000, bal: 0, status: 'Paid', date: '2025-09-20', method: 'Bank Transfer' },
    { sid: 'STU002', term: 'First Term', session: '2025/2026', total: 120000, paid: 80000, bal: 40000, status: 'Partial', date: '2025-09-22', method: 'Cash' },
    { sid: 'STU003', term: 'First Term', session: '2025/2026', total: 110000, paid: 110000, bal: 0, status: 'Paid', date: '2025-09-18', method: 'Bank Transfer' },
    { sid: 'STU004', term: 'First Term', session: '2025/2026', total: 110000, paid: 50000, bal: 60000, status: 'Partial', date: '2025-09-25', method: 'Cash' },
    { sid: 'STU005', term: 'First Term', session: '2025/2026', total: 100000, paid: 0, bal: 100000, status: 'Unpaid', date: '-', method: '-' },
    { sid: 'STU006', term: 'First Term', session: '2025/2026', total: 100000, paid: 100000, bal: 0, status: 'Paid', date: '2025-09-15', method: 'Bank Transfer' },
    { sid: 'STU009', term: 'First Term', session: '2025/2026', total: 90000, paid: 90000, bal: 0, status: 'Paid', date: '2025-09-19', method: 'Bank Transfer' },
    { sid: 'STU010', term: 'First Term', session: '2025/2026', total: 85000, paid: 40000, bal: 45000, status: 'Partial', date: '2025-09-21', method: 'Cash' },
    { sid: 'STU011', term: 'First Term', session: '2025/2026', total: 80000, paid: 0, bal: 80000, status: 'Unpaid', date: '-', method: '-' },
    { sid: 'STU012', term: 'First Term', session: '2025/2026', total: 75000, paid: 75000, bal: 0, status: 'Paid', date: '2025-09-16', method: 'Bank Transfer' },
  ],
  results: {
    STU001: [
      { sub: 'Mathematics', ca: 18, exam: 72, total: 90, grade: 'A', remark: 'Excellent' },
      { sub: 'English Language', ca: 16, exam: 68, total: 84, grade: 'A', remark: 'Excellent' },
      { sub: 'Physics', ca: 15, exam: 65, total: 80, grade: 'A', remark: 'Excellent' },
      { sub: 'Chemistry', ca: 14, exam: 62, total: 76, grade: 'B', remark: 'Very Good' },
      { sub: 'Biology', ca: 15, exam: 60, total: 75, grade: 'B', remark: 'Very Good' },
      { sub: 'Further Mathematics', ca: 12, exam: 58, total: 70, grade: 'B', remark: 'Good' },
      { sub: 'Civic Education', ca: 18, exam: 70, total: 88, grade: 'A', remark: 'Excellent' },
      { sub: 'Economics', ca: 14, exam: 60, total: 74, grade: 'B', remark: 'Very Good' },
    ],
  },
  attendance: {
    STU001: genAttendance(),
  },
  schoolSettings: {
    name: 'Bright Horizon International Academy',
    logoIcon: 'graduation-cap',
    address: '123 Education Avenue, Lagos, Nigeria',
    email: 'info@smis.edu.ng',
    phone: '+234 801 234 5678',
    color: '#008753',
  },
  announcements: [
    { id: 1, type: 'event', title: 'Inter-House Sports Competition', body: "All students must participate in next week's inter-house sports. Students to wear house colours.", date: '2026-01-15', author: 'Admin', pinned: true, section: 'both' },
    { id: 2, type: 'notice', title: 'Midterm Break — June 12th to 16th', body: 'School will be closed for midterm break from June 12th to June 16th, 2026.', date: '2026-01-14', author: 'Principal', section: 'both' },
    { id: 3, type: 'news', title: 'New Library Books Available', body: 'Over 200 new textbooks and novels have been added to the school library. Visit today!', date: '2026-01-13', author: 'Librarian', section: 'both' },
    { id: 4, type: 'circular', title: 'End of Term Exam Timetable', body: 'The first term examination timetable is now published. Check the portal for your schedule.', date: '2026-01-12', author: 'Academic Office', section: 'both' },
    { id: 5, type: 'notice', title: 'WAEC/NECO Registration Deadline', body: 'All SS3 students must complete their WAEC and NECO registration by January 30th. See the exams office.', date: '2026-01-11', author: 'Exams Office', section: 'secondary' },
    { id: 6, type: 'event', title: 'Nursery & Primary Cultural Day', body: 'Pre-Nursery to Primary 5 pupils are invited to come dressed in traditional attire this Friday.', date: '2026-01-10', author: 'Primary Coordinator', section: 'primary' },
  ],
  notifications: [
    { id: 1, ico: 'chart-bar', txt: 'First term results are now published for your class.', time: '10 min ago', read: false },
    { id: 2, ico: 'wallet', txt: 'School fee payment of ₦120,000 confirmed.', time: '2 hours ago', read: false },
    { id: 3, ico: 'calendar-check', txt: 'Upcoming exam: Mathematics on Monday 25th Jan.', time: '5 hours ago', read: false },
  ],
  activities: [
    { ico: 'green', icon: 'user-plus', txt: 'New student enrolled: James Anderson (JSS3)', time: '2 hours ago' },
    { ico: 'blue', icon: 'file-chart-bar', txt: 'Results published for SS3 Science class', time: '4 hours ago' },
    { ico: 'amber', icon: 'calendar', txt: 'Staff meeting scheduled for Friday 10 AM', time: '6 hours ago' },
    { ico: 'green', icon: 'wallet', txt: 'Fee payment received from Jane Smith — ₦80,000', time: '8 hours ago' },
    { ico: 'purple', icon: 'bullhorn', txt: 'New announcement posted by the Principal', time: '1 day ago' },
  ],
  events: [
    { title: 'Parent-Teacher Conference', date: 'Jan 20, 2026', time: '10:00 AM', venue: 'School Hall' },
    { title: 'First Term Examinations Begin', date: 'Jan 25, 2026', time: '8:00 AM', venue: 'All Classes' },
    { title: 'Science & Technology Fair', date: 'Feb 5, 2026', time: '9:00 AM', venue: 'School Hall' },
  ],
  books: [
    { id: 'BK001', title: 'Things Fall Apart', author: 'Chinua Achebe', cat: 'Literature', copies: 12, borrowed: 3, status: 'Available' },
    { id: 'BK002', title: 'New School Chemistry', author: 'Osei Yaw Ababio', cat: 'Science', copies: 20, borrowed: 8, status: 'Available' },
    { id: 'BK003', title: 'Essential Biology', author: 'M.C. Michael', cat: 'Science', copies: 15, borrowed: 5, status: 'Available' },
    { id: 'BK004', title: 'Comprehensive Mathematics', author: 'David A. Okafor', cat: 'Mathematics', copies: 25, borrowed: 10, status: 'Low Stock' },
    { id: 'BK005', title: 'Government for Senior Secondary', author: 'J.U. Anyaele', cat: 'Social Studies', copies: 18, borrowed: 2, status: 'Available' },
  ],
  logs: [
    { type: 'login', txt: 'Admin logged in from Lagos — Chrome/Windows', time: '2026-01-15 08:30:22' },
    { type: 'update', txt: 'Fee structure updated for SS3 Science by Bursar', time: '2026-01-15 09:15:10' },
    { type: 'warning', txt: 'Failed login attempt for user STU005 (3 attempts)', time: '2026-01-15 10:05:45' },
    { type: 'logout', txt: 'Staff STF003 (Babatunde Ade) logged out', time: '2026-01-15 11:20:18' },
    { type: 'login', txt: 'Student STU001 (John Doe) logged in — Mobile', time: '2026-01-15 12:45:33' },
    { type: 'update', txt: 'Results published for SS3 Science — First Term', time: '2026-01-15 14:10:02' },
  ],
};

export const SCHOOL_DB = {
  'SCH001': {
    info: { id: 'SCH001', name: 'Bright Horizon International Academy', slug: 'bright-horizon-international', city: 'Lagos', email: 'admin@brighthorizon.ng', phone: '08011112222', address: '123 Education Ave, Lagos', type: 'Secondary', status: 'active', matricInitials: 'BH' },
    sectionsOffered: ['primary', 'secondary'],
    students: [
      { id: 'STU-S1-001', first: 'Chidera', last: 'Okafor', gender: 'Male', cls: 'SS3 Science', dob: '2007-03-15', phone: '08012340001', email: 'chidera.o@smis.ng', parent: 'Mr. Emeka Okafor', parentPhone: '08087650001', admitted: '2021-09-10', status: 'Active' },
      { id: 'STU-S1-002', first: 'Amara', last: 'Nwosu', gender: 'Female', cls: 'SS3 Science', dob: '2007-06-22', phone: '08012340002', email: 'amara.n@smis.ng', parent: 'Mrs. Ngozi Nwosu', parentPhone: '08087650002', admitted: '2021-09-10', status: 'Active' },
      { id: 'STU-S1-003', first: 'Tunde', last: 'Badmus', gender: 'Male', cls: 'SS2 Arts', dob: '2008-11-08', phone: '08012340003', email: 'tunde.b@smis.ng', parent: 'Mr. Rasheed Badmus', parentPhone: '08087650003', admitted: '2022-09-15', status: 'Active' },
      { id: 'STU-S1-004', first: 'Fatima', last: 'Yusuf', gender: 'Female', cls: 'SS2 Science', dob: '2008-04-30', phone: '08012340004', email: 'fatima.y@smis.ng', parent: 'Alhaji Yusuf', parentPhone: '08087650004', admitted: '2022-09-15', status: 'Active' },
      { id: 'STU-S1-005', first: 'Emeka', last: 'Eze', gender: 'Male', cls: 'SS1 Science', dob: '2009-07-19', phone: '08012340005', email: 'emeka.e@smis.ng', parent: 'Chief Eze', parentPhone: '08087650005', admitted: '2023-09-12', status: 'Active' },
    ],
    staff: [
      { id: 'STF-S1-001', first: 'Adaeze', last: 'Okoro', role: 'Principal', dept: 'Administration', phone: '08011110001', email: 'adaeze.o@smartschool.ng', status: 'Active' },
      { id: 'STF-S1-002', first: 'Bolu', last: 'Ajayi', role: 'Teacher', dept: 'Mathematics', phone: '08011110002', email: 'bolu.a@smartschool.ng', status: 'Active' },
      { id: 'STF-S1-003', first: 'Chibuzor', last: 'Nwachukwu', role: 'Teacher', dept: 'English', phone: '08011110003', email: 'chibuzor.n@smartschool.ng', status: 'Active' },
      { id: 'STF-S1-004', first: 'Damilola', last: 'Fasanya', role: 'Bursar', dept: 'Finance', phone: '08011110004', email: 'damilola.f@smartschool.ng', status: 'Active' },
    ],
    subscription: { status: 'active', plan: 'School Management Pro (Termly)', price: 50000, billingCycle: 'per term (5 months)', renewDate: '2026-02-15', startDate: '2025-09-01' },
    settings: { name: 'Bright Horizon International Academy', color: '#008753', logo: 'graduation-cap', motto: 'Excellence in Education' },
    publicPage: {
      heroTitle: 'Welcome to Bright Horizon International Academy',
      heroSubtitle: 'Nurturing tomorrow\'s leaders through excellence in academics, character, and innovation.',
      heroImage: 'https://images.pexels.com/photos/8617843/pexels-photo-8617843.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=700&w=1100',
      aboutText: 'Founded in 2009, Bright Horizon International Academy has grown into one of Lagos\'s most respected secondary schools. We combine a rigorous academic curriculum with strong pastoral care, sports, and the arts — preparing students not just for exams, but for life.',
      stats: [['1,200+', 'Students'], ['86', 'Teaching Staff'], ['98%', 'WAEC Pass Rate'], ['16', 'Years of Excellence']],
      programs: [
        { icon: 'flask', title: 'Science Track', desc: 'Physics, Chemistry, Biology & Further Mathematics for future engineers, doctors and scientists.' },
        { icon: 'landmark', title: 'Arts & Humanities', desc: 'Literature, Government, Economics & Languages for tomorrow\'s thinkers and leaders.' },
        { icon: 'laptop-code', title: 'Digital Skills', desc: 'Computer Science, coding and digital literacy woven into every student\'s journey.' },
        { icon: 'futbol', title: 'Sports & Arts', desc: 'Football, athletics, music and drama — a well-rounded education beyond the classroom.' },
      ],
      gallery: [
        'https://images.pexels.com/photos/8617779/pexels-photo-8617779.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600',
        'https://images.pexels.com/photos/8617588/pexels-photo-8617588.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600',
        'https://images.pexels.com/photos/5905445/pexels-photo-5905445.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600',
        'https://images.pexels.com/photos/8471887/pexels-photo-8471887.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600',
      ],
      testimonials: [
        { name: 'Mrs. Folake Adeyemi', role: 'Parent, SS2 Student', quote: 'The teachers genuinely care. My daughter has grown so much in confidence since she joined.', avatar: '' },
        { name: 'Chukwuemeka O.', role: 'Alumnus, Class of 2022', quote: 'Bright Horizon gave me the discipline and academic foundation I needed to get into university.', avatar: '' },
      ],
      announcementsVisible: true,
      contact: { phone: '+234 801 111 2222', email: 'admin@brighthorizon.ng', address: '123 Education Avenue, Lagos, Nigeria', mapUrl: '' },
      socials: { facebook: '', instagram: '', twitter: '' },
      sections: { hero: true, about: true, programs: true, gallery: true, testimonials: true, announcements: true, careers: true, admissions: true, contact: true },
    },
  },
  'SCH002': {
    info: { id: 'SCH002', name: 'Greenfield Academy', slug: 'greenfield-academy', city: 'Abuja', email: 'admin@greenfield.ng', phone: '08022223333', address: '45 Greenfield Road, Abuja', type: 'Secondary', status: 'active', matricInitials: 'GA' },
    sectionsOffered: ['primary', 'secondary'],
    students: [
      { id: 'STU-S2-001', first: 'Yemi', last: 'Adeyemi', gender: 'Male', cls: 'SS3 Science', dob: '2007-01-10', phone: '08022340001', email: 'yemi.a@greenfield.ng', parent: 'Dr. Adeyemi', parentPhone: '08077650001', admitted: '2021-09-08', status: 'Active' },
      { id: 'STU-S2-002', first: 'Blessing', last: 'Obi', gender: 'Female', cls: 'JSS3', dob: '2010-05-14', phone: '08022340002', email: 'blessing.o@greenfield.ng', parent: 'Mrs. Obi', parentPhone: '08077650002', admitted: '2023-09-10', status: 'Active' },
    ],
    staff: [
      { id: 'STF-S2-001', first: 'Emmanuel', last: 'Okonkwo', role: 'Principal', dept: 'Administration', phone: '08022110001', email: 'e.okonkwo@greenfield.ng', status: 'Active' },
      { id: 'STF-S2-002', first: 'Grace', last: 'Adeleke', role: 'Teacher', dept: 'Biology', phone: '08022110002', email: 'g.adeleke@greenfield.ng', status: 'Active' },
    ],
    subscription: { status: 'active', plan: 'School Management Pro (Termly)', price: 50000, billingCycle: 'per term (5 months)', renewDate: '2026-02-20', startDate: '2025-10-12' },
    settings: { name: 'Greenfield Academy', color: '#2563eb', logo: 'leaf', motto: 'Growing Great Minds' },
    publicPage: {
      heroTitle: 'Welcome to Greenfield Academy',
      heroSubtitle: 'Growing great minds in the heart of Abuja — where curiosity meets character.',
      heroImage: 'https://images.pexels.com/photos/8471928/pexels-photo-8471928.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=700&w=1100',
      aboutText: 'Greenfield Academy is a modern co-educational secondary school in Abuja dedicated to holistic development — strong academics, character formation, and a nurturing environment for every learner.',
      stats: [['600+', 'Students'], ['42', 'Teaching Staff'], ['95%', 'WAEC Pass Rate'], ['9', 'Years of Excellence']],
      programs: [
        { icon: 'flask', title: 'Science Track', desc: 'A well-equipped science lab and dedicated faculty for future STEM leaders.' },
        { icon: 'palette', title: 'Creative Arts', desc: 'Music, drama and visual arts programs that let every child express themselves.' },
        { icon: 'globe', title: 'Global Curriculum', desc: 'Nigerian curriculum enriched with global perspectives and languages.' },
      ],
      gallery: [
        'https://images.pexels.com/photos/8617779/pexels-photo-8617779.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600',
        'https://images.pexels.com/photos/5905445/pexels-photo-5905445.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600',
      ],
      testimonials: [
        { name: 'Ibrahim Suleiman', role: 'Parent', quote: 'A warm, safe environment where my son has thrived academically and socially.', avatar: '' },
      ],
      announcementsVisible: true,
      contact: { phone: '+234 802 222 3333', email: 'admin@greenfield.ng', address: '45 Greenfield Road, Abuja, Nigeria', mapUrl: '' },
      socials: { facebook: '', instagram: '', twitter: '' },
      sections: { hero: true, about: true, programs: true, gallery: true, testimonials: true, announcements: true, careers: true, admissions: true, contact: true },
    },
  },
};

export const DEMO_SCHOOLS = [
  { id: 'SCH001', name: 'Bright Horizon International Academy', slug: 'bright-horizon-international', city: 'Lagos', status: 'active', plan: 'Pro', amount: 50000, renewDate: '2026-02-15', regDate: '2025-09-01', color: '#008753' },
  { id: 'SCH002', name: 'Greenfield Academy', slug: 'greenfield-academy', city: 'Abuja', status: 'active', plan: 'Pro', amount: 50000, renewDate: '2026-02-20', regDate: '2025-10-12', color: '#2563eb' },
  { id: 'SCH003', name: 'Excellence College', slug: 'excellence-college', city: 'Port Harcourt', status: 'trial', plan: 'Pro', amount: 0, renewDate: '2026-01-22', regDate: '2026-01-15', color: '#7c3aed' },
  { id: 'SCH004', name: 'Bright Minds School', slug: 'bright-minds-school', city: 'Kano', status: 'active', plan: 'Pro', amount: 50000, renewDate: '2026-03-01', regDate: '2025-08-05', color: '#d97706' },
  { id: 'SCH005', name: 'Heritage International', slug: 'heritage-international', city: 'Enugu', status: 'expired', plan: 'Pro', amount: 0, renewDate: '2025-12-31', regDate: '2025-07-10', color: '#dc2626' },
  { id: 'SCH006', name: 'Sunshine Academy', slug: 'sunshine-academy', city: 'Ibadan', status: 'active', plan: 'Pro', amount: 50000, renewDate: '2026-02-28', regDate: '2025-11-01', color: '#0891b2' },
  { id: 'SCH007', name: 'Noble Kings College', slug: 'noble-kings-college', city: 'Benin City', status: 'trial', plan: 'Pro', amount: 0, renewDate: '2026-01-20', regDate: '2026-01-13', color: '#059669' },
  { id: 'SCH008', name: 'Faith Academy', slug: 'faith-academy', city: 'Owerri', status: 'active', plan: 'Pro', amount: 50000, renewDate: '2026-01-30', regDate: '2025-09-20', color: '#be185d' },
  { id: 'SCH009', name: 'Royal Stars School', slug: 'royal-stars-school', city: 'Calabar', status: 'pending', plan: 'Pro', amount: 0, renewDate: '—', regDate: '2026-01-14', color: '#78716c' },
  { id: 'SCH010', name: 'Pioneer Academy', slug: 'pioneer-academy', city: 'Jos', status: 'active', plan: 'Pro', amount: 50000, renewDate: '2026-02-10', regDate: '2025-08-18', color: '#008753' },
];

// All schools for platform-admin views: seeded demo schools + anything
// registered live through the sign-up wizard in this session/browser.
export const getAllSchoolsForPlatform = () => [
  ...DEMO_SCHOOLS,
  ...getAllRegisteredSchools().map((s) => ({
    id: s.info.id, name: s.info.name, slug: s.info.slug, city: s.info.city,
    status: s.info.status, plan: s.subscription.plan, amount: s.subscription.status === 'active' ? s.subscription.price : 0,
    renewDate: s.subscription.renewDate, regDate: s.subscription.startDate, color: s.settings.color,
  })),
];

export const MONTHLY_REVENUE = [180000, 350000, 500000, 400000, 600000, 800000, 750000, 900000, 1000000, 1200000, 1100000, 1500000];
export const REVENUE_MONTHS = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];

// Looks up a school by id, checking schools registered live through the
// sign-up wizard first, then the seeded demo schools. This is the function
// every dashboard/settings page should use instead of `SCHOOL_DB[sid] || SCHOOL_DB.SCH001`
// — that fallback pattern was the bug where a newly registered school's
// dashboard silently showed the seeded demo school's data instead.
export function getSchoolById(id) {
  const registered = id ? getRegisteredSchool(id) : null;
  if (registered) return registered;
  return SCHOOL_DB[id] || null;
}

export const getSchoolBySlug = (slug) => {
  const registered = getRegisteredSchoolBySlug(slug);
  if (registered) return registered;
  return Object.values(SCHOOL_DB).find((s) => s.info.slug === slug) || null;
};

/* ---- HELPERS ---- */
export const naira = (n) => '₦' + Number(n || 0).toLocaleString();
export const initials = (n = '') => n.split(' ').map((p) => p[0]).join('').toUpperCase().slice(0, 2);
export const gradeColor = (g) => ({ A: 'green', B: 'blue', C: 'cyan', D: 'amber', E: 'amber', F: 'red' }[g] || 'gray');
export const gpa = (rs) => {
  if (!rs || !rs.length) return '0.00';
  const pts = { A: 5, B: 4, C: 3, D: 2, E: 1, F: 0 };
  return (rs.reduce((s, r) => s + (pts[r.grade] || 0), 0) / rs.length).toFixed(2);
};
export const statusColor = (s) => ({
  Paid: 'green', Partial: 'amber', Unpaid: 'red', Active: 'green', Inactive: 'red',
  Available: 'green', 'Low Stock': 'amber', active: 'green', trial: 'blue', expired: 'red', pending: 'amber',
}[s] || 'gray');
