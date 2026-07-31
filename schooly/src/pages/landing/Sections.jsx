import { useNavigate } from 'react-router-dom';

export function About() {
  const navigate = useNavigate();
  const points = [
    'Localized for Nigerian schools — WAEC/NECO-ready result formats',
    'Multi-campus support with role-based access control',
    'Real-time analytics and powerful reporting tools',
    'Works offline — syncs when connection is restored',
    'Bank-grade security with encrypted data storage',
  ];
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative">
          <img src="https://images.pexels.com/photos/5905923/pexels-photo-5905923.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Teacher and student in classroom" className="rounded-2xl w-full h-[380px] object-cover shadow-lg" />
          <div className="absolute -bottom-5 -right-5 bg-green text-white rounded-xl px-5 py-4 shadow-lg text-center">
            <span className="block text-2xl font-extrabold">12+</span>
            <span className="block text-xs opacity-80">Years Experience</span>
          </div>
        </div>
        <div>
          <span className="inline-flex items-center gap-2 bg-green-light text-green-dark text-xs font-bold px-3 py-1.5 rounded-full"><i className="fas fa-info-circle"></i> About Us</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-4 mb-4">Transforming Education Through Technology</h2>
          <p className="text-gray-500 leading-relaxed mb-4">
            We provide Nigerian schools with the digital tools they need to manage students, staff, finances, and academic records efficiently — so educators can focus on what matters: <strong className="text-gray-800">teaching</strong>.
          </p>
          <ul className="space-y-2.5 mb-7">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-gray-600"><i className="fas fa-check-circle text-green mt-0.5"></i>{p}</li>
            ))}
          </ul>
          <button onClick={() => navigate('/auth/student')} className="px-5 py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition">
            <i className="fas fa-play mr-2"></i>Get Started Free
          </button>
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  ['user-graduate', 'Student Management', 'Admissions, profiles, promotions, transfers & complete academic records in one place.'],
  ['calendar-check', 'Attendance Tracking', 'Daily, weekly & monthly attendance with smart analytics, calendar views and reports.'],
  ['chart-bar', 'Results & Reports', 'Upload results, calculate GPA, publish report cards and analyze class performance.'],
  ['wallet', 'Fees Management', 'Fee structures, online payments, receipts, outstanding tracking and revenue reports.'],
  ['book-reader', 'Library Management', 'Catalog books, track borrowing, manage returns and generate detailed library reports.'],
  ['clock', 'Timetable Generator', 'Create class and exam timetables automatically with our intelligent generator.'],
  ['bullhorn', 'Announcement Center', 'Share news, events, notices and circulars with students and staff instantly.'],
  ['shield-alt', 'Security & Roles', 'Role-based permissions, security logs, two-factor auth and complete audit trails.'],
];

export function Features() {
  return (
    <section id="features" className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 bg-green/15 text-green text-xs font-bold px-3 py-1.5 rounded-full"><i className="fas fa-bolt"></i> Features</span>
          <h2 className="text-3xl font-extrabold text-white mt-4">Everything Your School Needs</h2>
          <p className="text-gray-400 mt-3 text-sm">A complete suite of modules built for modern Nigerian educational institutions.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map(([icon, title, body]) => (
            <div key={title} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition">
              <div className="w-11 h-11 rounded-lg bg-green/20 text-green flex items-center justify-center text-lg mb-4"><i className={`fas fa-${icon}`}></i></div>
              <h3 className="text-white font-bold text-sm mb-2">{title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STATS = [
  ['school', '300+', 'Schools Trust Us'],
  ['user-graduate', '15,000+', 'Active Students'],
  ['chalkboard-teacher', '1,200+', 'Teaching Staff'],
  ['money-bill-wave', '₦2.4B+', 'Fees Processed'],
  ['smile', '98%', 'Satisfaction Rate'],
];

export function StatsBand() {
  return (
    <div className="bg-green py-10">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 sm:grid-cols-5 gap-6 text-center text-white">
        {STATS.map(([icon, n, l]) => (
          <div key={l}>
            <i className={`fas fa-${icon} text-xl opacity-70 mb-2`}></i>
            <h3 className="text-2xl font-extrabold">{n}</h3>
            <p className="text-xs opacity-70">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
