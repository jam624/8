import { useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { DB, getSchoolById } from '../../data/db';
import { SECTION_LABELS } from '../../data/resultConfigDefaults';

const ROLES = [
  { key: 'student', label: 'Student', icon: 'user-graduate' },
  { key: 'staff', label: 'Staff', icon: 'chalkboard-teacher' },
  { key: 'school_admin', label: 'School Login', icon: 'school' },
  { key: 'platform_admin', label: 'Platform Admin', icon: 'user-shield' },
];

export default function AuthPage() {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();
  const toast = useToast();
  const [role, setRole] = useState(params.role || 'student');
  const [loading, setLoading] = useState(false);

  // Present when arriving from a specific school's public microsite
  // (e.g. greenfield-academy.smartschoolmis.ng -> Student Login -> Primary School).
  const schoolIdParam = searchParams.get('school');
  const sectionParam = searchParams.get('section');
  const linkedSchool = schoolIdParam ? getSchoolById(schoolIdParam) : null;

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      let user;
      const schoolId = linkedSchool?.info.id || 'SCH001';
      const school = linkedSchool || getSchoolById('SCH001');
      if (role === 'student') {
        user = { ...DB.students[0], fullName: 'John Doe', role: 'student', photo: DB.students[0].photo, schoolId, schoolName: school?.info.name, section: sectionParam };
      } else if (role === 'staff') {
        user = { ...DB.staff[0], fullName: 'John Doe', role: 'staff', photo: '', schoolId, schoolName: school?.info.name, section: sectionParam };
      } else if (role === 'platform_admin') {
        user = { id: 'PLAT001', fullName: 'Platform Admin', role: 'platform_admin', email: 'owner@smartschoolmis.ng', photo: '' };
      } else {
        user = { id: 'SCH-ADM-' + schoolId, fullName: 'School Admin', role: 'school_admin', email: school?.info.email, photo: '', schoolId, schoolName: school?.info.name, section: sectionParam };
      }
      login(user);
      const welcomeNames = { platform_admin: 'Platform Admin', school_admin: `Principal ${user.fullName || ''}`, staff: user.fullName || 'Staff', student: user.first || 'Student' };
      toast(`Welcome back, ${welcomeNames[role] || user.fullName}.`, 'success', 'Login Successful');
      const target = role === 'platform_admin' ? 'platform/dashboard' : role === 'school_admin' ? 'school/dashboard' : role + '/dashboard';
      navigate('/' + target);
    }, 900);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-light via-white to-blue-light/40 flex flex-col">
      <div className="px-5 h-16 flex items-center justify-between">
        <div onClick={() => navigate('/')} className="flex items-center gap-2.5 font-extrabold text-gray-800 cursor-pointer">
          <div className="w-9 h-9 rounded-lg bg-green text-white flex items-center justify-center"><i className="fas fa-graduation-cap"></i></div>
          {linkedSchool ? linkedSchool.info.name : 'Schooly'}
        </div>
        <button onClick={() => navigate('/')} className="text-sm text-gray-500 hover:text-gray-800"><i className="fas fa-arrow-left mr-1.5"></i>Back to Home</button>
      </div>

      {(linkedSchool || sectionParam) && (
        <div className="max-w-md mx-auto w-full px-5">
          <p className="text-sm font-semibold text-cyan flex items-center gap-1.5">
            {linkedSchool ? linkedSchool.info.name : 'School Portal'}
            {sectionParam && (<><i className="fas fa-chevron-right text-[10px] opacity-60"></i>{SECTION_LABELS[sectionParam] || sectionParam}</>)}
          </p>
        </div>
      )}

      <div className="flex-1 flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 w-full max-w-md overflow-hidden">
          <div className="bg-gradient-to-br from-green-deep to-green px-8 py-7 text-white">
            <h2 className="text-xl font-extrabold">Welcome Back</h2>
            <p className="text-sm opacity-80 mt-1">Sign in to access your dashboard</p>
          </div>
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {ROLES.map((r) => (
              <button
                key={r.key}
                onClick={() => setRole(r.key)}
                className={`flex-1 min-w-[110px] flex flex-col items-center gap-1.5 py-3 text-xs font-semibold border-b-2 transition ${
                  role === r.key ? 'border-green text-green' : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                <i className={`fas fa-${r.icon}`}></i>
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="p-8">
            <label className="block mb-4">
              <span className="block text-sm font-medium text-gray-700 mb-1.5">{role === 'student' ? 'Student ID / Email' : 'Email Address'}</span>
              <input required defaultValue={role === 'student' ? 'STU001' : ''} placeholder={role === 'student' ? 'e.g. EA2026/0001' : 'you@school.com'} className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
            </label>
            <label className="block mb-2">
              <span className="block text-sm font-medium text-gray-700 mb-1.5">Password</span>
              <input required type="password" defaultValue="demo1234" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
            </label>
            <div className="flex items-center justify-between mb-6 text-xs">
              <label className="flex items-center gap-2 text-gray-500"><input type="checkbox" defaultChecked className="rounded" /> Remember me</label>
              <a href="#" onClick={(e) => { e.preventDefault(); toast('Password reset link sent to your email.', 'success', 'Email Sent'); }} className="text-green font-semibold">Forgot password?</a>
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition disabled:opacity-70 flex items-center justify-center gap-2">
              {loading ? (<><i className="fas fa-circle-notch fa-spin"></i> Signing in...</>) : 'Sign In'}
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">This is a demo — any credentials will sign you in.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
