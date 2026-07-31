import { useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import StatCard from '../../../components/StatCard';
import { Avatar } from '../../../components/Misc';
import { LineChart, DoughnutChart, BarChart } from '../../../components/Charts';
import { DB } from '../../../data/db';
import { useAuth } from '../../../context/AuthContext';

const QUICK_ACTIONS = [
  ['user-plus', 'Add Student', 'staff/student-add'],
  ['clipboard-check', 'Take Attendance', 'staff/attendance'],
  ['file-upload', 'Upload Results', 'staff/results'],
  ['bullhorn', 'Announcement', 'staff/announcements-news'],
];

export default function StaffDash() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div>
      <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-5 md:p-6 flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-ink dark:text-slate-100">Welcome, {user?.first || user?.fullName}</h2>
          <p className="text-sm text-ink-faint dark:text-slate-400 mt-1">Here's today's school overview — {new Date().toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <Avatar name={user?.fullName} size={12} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon="user-graduate" label="Total Students" value={1245} trend="+3.2%" color="green" />
        <StatCard icon="chalkboard-teacher" label="Total Staff" value={86} trend="+2" color="blue" />
        <StatCard icon="chalkboard" label="Total Classes" value={32} trend="Active" color="amber" />
        <StatCard icon="calendar-check" label="Attendance Rate" value={95.6} suffix="%" trend="+0.8%" color="purple" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {QUICK_ACTIONS.map(([icon, label, route]) => (
          <button
            key={label}
            onClick={() => navigate('/' + route)}
            className="bg-white rounded-lg border border-gray-100 shadow-sm p-5 flex flex-col items-center gap-2.5 hover:shadow-md hover:-translate-y-0.5 transition text-center"
          >
            <div className="w-11 h-11 rounded-lg bg-green-light text-green flex items-center justify-center text-lg"><i className={`fas fa-${icon}`}></i></div>
            <span className="text-xs font-semibold text-gray-700">{label}</span>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card title="Student Enrollment">
          <LineChart labels={['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']} data={[1180, 1195, 1205, 1218, 1230, 1245]} label="Students" height={200} />
        </Card>
        <Card title="Attendance Analytics">
          <DoughnutChart labels={['Present', 'Absent', 'Late']} data={[956, 34, 20]} colors={['#008753', '#dc2626', '#d97706']} height={200} />
        </Card>
        <Card title="Fee Collection">
          <BarChart labels={['SS3', 'SS2', 'SS1', 'JSS3', 'JSS2']} datasets={[{ label: 'Collected', data: [82, 76, 68, 71, 65], backgroundColor: '#008753', borderRadius: 6 }]} height={200} />
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Recent Activities" action={<button className="text-xs font-semibold text-green">View All</button>}>
          <div className="space-y-3.5">
            {DB.activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${a.ico === 'green' ? 'bg-green-light text-green' : a.ico === 'blue' ? 'bg-blue-light text-blue' : a.ico === 'amber' ? 'bg-amber-light text-amber' : 'bg-purple-light text-purple'}`}>
                  <i className={`fas fa-${a.icon}`}></i>
                </div>
                <div><p className="text-sm text-gray-700">{a.txt}</p><span className="text-xs text-gray-400">{a.time}</span></div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Upcoming Events">
          <div className="space-y-3.5">
            {DB.events.map((e) => (
              <div key={e.title} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-light text-blue flex items-center justify-center flex-shrink-0"><i className="fas fa-calendar-day"></i></div>
                <div><p className="text-sm text-gray-700"><strong className="text-gray-800">{e.title}</strong></p><span className="text-xs text-gray-400">{e.date} at {e.time} &bull; {e.venue}</span></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
