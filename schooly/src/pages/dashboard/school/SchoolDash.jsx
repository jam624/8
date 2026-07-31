import { useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import StatCard from '../../../components/StatCard';
import Badge from '../../../components/Badge';
import { LineChart, DoughnutChart } from '../../../components/Charts';
import { Avatar } from '../../../components/Misc';
import { getSchoolById, DB, statusColor, PLATFORM_DOMAIN } from '../../../data/db';
import { useAuth } from '../../../context/AuthContext';

export default function SchoolDash() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const sid = user?.schoolId || 'SCH001';
  const sd = getSchoolById(sid);
  const students = sd.students || [];
  const staff = sd.staff || [];
  const sub = sd.subscription || {};
  const color = sd.settings.color || '#008753';

  const enrollTrend = [students.length - 3, students.length - 2, students.length - 1, students.length, students.length];

  return (
    <div>
      {sub.status === 'trial' && (
        <div className="bg-blue-light border border-blue/10 rounded-lg px-4 py-3 flex items-center justify-between gap-3 mb-5 flex-wrap">
          <span className="text-sm font-medium text-ink"><i className="fas fa-clock mr-1.5 text-blue"></i>7-Day Free Trial Active — Upgrade to keep all features</span>
          <button onClick={() => navigate('/school/billing')} className="bg-blue text-white text-xs font-semibold px-3.5 py-1.5 rounded-md hover:opacity-90"><i className="fas fa-crown mr-1"></i>Upgrade</button>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 bg-white border border-gray-100 rounded-lg px-5 py-3.5 mb-5 flex-wrap">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-blue-light text-blue flex items-center justify-center flex-shrink-0"><i className="fas fa-globe"></i></div>
          <div className="min-w-0">
            <div className="text-xs text-ink-faint">Your school's public website</div>
            <code className="text-sm font-semibold text-ink truncate">{sd.info.slug}.{PLATFORM_DOMAIN}</code>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button onClick={() => window.open(`/site/${sd.info.slug}`, '_blank')} className="text-xs font-medium text-ink-soft border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50"><i className="fas fa-eye mr-1.5"></i>Visit Site</button>
          <button onClick={() => navigate('/school/website')} className="text-xs font-semibold text-white px-3 py-1.5 rounded-md hover:opacity-90" style={{ background: color }}><i className="fas fa-pen mr-1.5"></i>Customize</button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-5 md:p-6 flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-ink dark:text-slate-100">Welcome, {user?.fullName}</h2>
          <p className="text-sm text-ink-faint dark:text-slate-400 mt-1">{sd.info.name} — {new Date().toLocaleDateString('en-NG', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {[['user-plus', 'Add Student', 'school/student-add'], ['clipboard-check', 'Take Attendance', 'school/attendance'], ['file-upload', 'Upload Results', 'school/results']].map(([icon, label, route]) => (
              <button key={label} onClick={() => navigate('/' + route)} className="border border-gray-200 text-ink-soft text-xs font-medium px-3 py-1.5 rounded-md hover:bg-gray-50">
                <i className={`fas fa-${icon} mr-1.5`}></i>{label}
              </button>
            ))}
          </div>
        </div>
        <div className="w-11 h-11 rounded-lg flex items-center justify-center text-lg font-semibold text-white flex-shrink-0" style={{ background: color }}>{sd.info.name.charAt(0)}</div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon="user-graduate" label="Total Students" value={students.length} trend="Enrolled" color="green" />
        <StatCard icon="chalkboard-teacher" label="Total Staff" value={staff.length} trend="Active" color="blue" />
        <StatCard icon="chalkboard" label="Classes" value={DB.classes.length} trend="Running" color="amber" />
        <StatCard icon="calendar-check" label="Attendance Rate" value={94.2} suffix="%" trend="This week" color="purple" />
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <Card title="Student Enrollment Trend"><LineChart labels={['Sep', 'Oct', 'Nov', 'Dec', 'Jan']} data={enrollTrend} color={color} height={200} /></Card>
        <Card title="Attendance Analytics"><DoughnutChart labels={['Present', 'Absent', 'Late']} data={[92, 5, 3]} colors={[color, '#dc2626', '#d97706']} height={200} /></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Recent Students" action={<button onClick={() => navigate('/school/students')} className="text-xs font-semibold text-green">View All</button>}>
          <div className="space-y-3">
            {students.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0"><Avatar name={`${s.first} ${s.last}`} size={8} /><div className="min-w-0"><div className="text-sm font-semibold text-gray-800 truncate">{s.first} {s.last}</div><div className="text-xs text-gray-400">{s.id}</div></div></div>
                <span className="text-xs text-gray-500">{s.cls}</span>
                <Badge color={statusColor(s.status)}>{s.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Subscription Status" action={<button onClick={() => navigate('/school/billing')} className="text-xs font-semibold text-green">Billing</button>}>
          <div className="text-center py-2.5 mb-3">
            <div className={`text-4xl font-black ${sub.status === 'active' ? 'text-green' : sub.status === 'trial' ? 'text-blue' : 'text-red'}`}>₦{sub.price?.toLocaleString()}</div>
            <div className="text-xs text-gray-400 mb-3">{sub.plan} · {sub.billingCycle || 'per month'}</div>
            <Badge color={sub.status === 'active' ? 'green' : sub.status === 'trial' ? 'blue' : 'red'}>{sub.status?.charAt(0).toUpperCase() + sub.status?.slice(1)}</Badge>
          </div>
          <div className="text-sm border-t border-gray-100 pt-3">
            <div className="flex justify-between py-1.5"><span className="text-gray-400">Plan</span><span className="font-semibold text-gray-700">{sub.plan}</span></div>
            <div className="flex justify-between py-1.5"><span className="text-gray-400">Renews</span><span className="font-semibold text-gray-700">{sub.renewDate}</span></div>
          </div>
          <button onClick={() => navigate('/school/billing')} className="w-full mt-4 py-2.5 rounded-lg bg-green text-white text-sm font-bold"><i className="fas fa-credit-card mr-1.5"></i>Manage Billing</button>
        </Card>
      </div>
    </div>
  );
}
