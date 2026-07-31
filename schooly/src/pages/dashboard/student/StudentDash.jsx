import { useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import { Avatar } from '../../../components/Misc';
import { DB, gpa, gradeColor, naira } from '../../../data/db';
import { useAuth } from '../../../context/AuthContext';

const SCHEDULE = [
  { ico: 'square-root-alt', sub: 'Mathematics', time: '8:00 – 9:30 AM', room: 'Room 12', teacher: 'Mrs. Amaka Obi' },
  { ico: 'atom', sub: 'Physics', time: '9:45 – 11:15 AM', room: 'Lab 1', teacher: 'Mrs. Ngozi Eze' },
  { ico: 'language', sub: 'English Language', time: '11:30 AM – 1:00 PM', room: 'Room 10', teacher: 'Mr. Babatunde Ade' },
  { ico: 'flask', sub: 'Chemistry', time: '2:00 – 3:30 PM', room: 'Lab 2', teacher: 'Mr. Yusuf Bello' },
];

export default function StudentDash() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const att = DB.attendance.STU001 || {};
  const vals = Object.values(att);
  const rate = vals.length ? Math.round((vals.filter((s) => s === 'present').length / vals.length) * 100) : 0;
  const results = DB.results.STU001 || [];
  const fee = DB.fees.find((f) => f.sid === 'STU001') || {};

  return (
    <div>
      <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-5 md:p-6 flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-ink dark:text-slate-100">Good morning, {user?.first || user?.fullName}</h2>
          <p className="text-sm text-ink-faint dark:text-slate-400 mt-1">Here's a summary of your academic journey today — {new Date().toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <Avatar name={user?.fullName} photo={user?.photo} size={12} />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="flex items-center justify-between">
          <div><p className="text-xs text-gray-500 font-medium">Attendance Rate</p><h2 className="text-2xl font-bold text-gray-800 mt-1">{rate}%</h2><span className="text-xs text-green font-medium mt-1 inline-block"><i className="fas fa-arrow-up mr-1"></i>This term</span></div>
          <div className="w-11 h-11 rounded-lg bg-green-light text-green flex items-center justify-center text-lg"><i className="fas fa-calendar-check"></i></div>
        </Card>
        <Card className="flex items-center justify-between">
          <div><p className="text-xs text-gray-500 font-medium">Current GPA</p><h2 className="text-2xl font-bold text-gray-800 mt-1">{gpa(results)}</h2><span className="text-xs text-blue font-medium mt-1 inline-block"><i className="fas fa-trophy mr-1"></i>Excellent</span></div>
          <div className="w-11 h-11 rounded-lg bg-blue-light text-blue flex items-center justify-center text-lg"><i className="fas fa-chart-bar"></i></div>
        </Card>
        <Card className="flex items-center justify-between">
          <div><p className="text-xs text-gray-500 font-medium">Fee Status</p><h2 className="text-2xl font-bold text-gray-800 mt-1">{fee.status || '—'}</h2><span className={`text-xs font-medium mt-1 inline-block ${fee.bal === 0 ? 'text-green' : 'text-red'}`}>{fee.bal === 0 ? '✓ Cleared' : naira(fee.bal || 0) + ' due'}</span></div>
          <div className="w-11 h-11 rounded-lg bg-amber-light text-amber flex items-center justify-center text-lg"><i className="fas fa-wallet"></i></div>
        </Card>
        <Card className="flex items-center justify-between">
          <div><p className="text-xs text-gray-500 font-medium">Unread Messages</p><h2 className="text-2xl font-bold text-gray-800 mt-1">3</h2><span className="text-xs text-purple font-medium mt-1 inline-block"><i className="fas fa-envelope mr-1"></i>Check inbox</span></div>
          <div className="w-11 h-11 rounded-lg bg-purple-light text-purple flex items-center justify-center text-lg"><i className="fas fa-envelope"></i></div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card title="Today's Schedule" className="lg:col-span-2" action={<Badge color="green">Monday</Badge>}>
          <div className="space-y-3">
            {SCHEDULE.map((s) => (
              <div key={s.sub} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-green-light text-green flex items-center justify-center flex-shrink-0"><i className={`fas fa-${s.ico}`}></i></div>
                <div className="min-w-0">
                  <p className="text-sm text-gray-700"><strong className="text-gray-800">{s.sub}</strong> — {s.time}</p>
                  <span className="text-xs text-gray-400">{s.room} &bull; {s.teacher}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Announcements">
          <div className="space-y-4">
            {DB.announcements.slice(0, 3).map((a) => (
              <div key={a.id}>
                <Badge color={a.type === 'event' ? 'blue' : a.type === 'notice' ? 'amber' : 'green'}>{a.type}</Badge>
                <h4 className="text-sm font-bold text-gray-800 mt-1.5">{a.title}</h4>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{a.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Recent Results" action={<button onClick={() => navigate('/student/results')} className="text-xs font-semibold text-green">View All</button>}>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-gray-400 uppercase"><th className="py-2">Subject</th><th>CA</th><th>Exam</th><th>Total</th><th>Grade</th></tr></thead>
              <tbody>
                {results.slice(0, 5).map((r) => (
                  <tr key={r.sub} className="border-t border-gray-50">
                    <td className="py-2 text-gray-700">{r.sub}</td><td>{r.ca}</td><td>{r.exam}</td><td className="font-bold">{r.total}</td>
                    <td><Badge color={gradeColor(r.grade)}>{r.grade}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="Upcoming Events">
          <div className="space-y-3.5">
            {DB.events.map((ev) => (
              <div key={ev.title} className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-light text-blue flex items-center justify-center flex-shrink-0"><i className="fas fa-calendar-day"></i></div>
                <div><p className="text-sm text-gray-700"><strong className="text-gray-800">{ev.title}</strong></p><span className="text-xs text-gray-400">{ev.date} at {ev.time} &bull; {ev.venue}</span></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
