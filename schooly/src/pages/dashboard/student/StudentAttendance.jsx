import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import { DB } from '../../../data/db';

const STATUS_CLS = { present: 'bg-green text-white', absent: 'bg-red text-white', late: 'bg-amber text-white' };

export default function StudentAttendance() {
  const att = DB.attendance.STU001 || {};
  const days = Object.keys(att).map(Number).sort((a, b) => a - b);
  const present = days.filter((d) => att[d] === 'present').length;
  const absent = days.filter((d) => att[d] === 'absent').length;
  const late = days.filter((d) => att[d] === 'late').length;
  const rate = days.length ? Math.round((present / days.length) * 100) : 0;

  return (
    <div>
      <PageHeader title="My Attendance" subtitle="January 2026" />
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Attendance Rate</div><div className="text-2xl font-bold text-green mt-1">{rate}%</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Present</div><div className="text-2xl font-bold text-gray-800 mt-1">{present}</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Absent</div><div className="text-2xl font-bold text-red mt-1">{absent}</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Late</div><div className="text-2xl font-bold text-amber mt-1">{late}</div></Card>
      </div>
      <Card title="Calendar View">
        <div className="grid grid-cols-7 gap-2">
          {days.map((d) => (
            <div key={d} className={`aspect-square rounded-lg flex items-center justify-center text-sm font-semibold ${STATUS_CLS[att[d]]}`}>{d}</div>
          ))}
        </div>
        <div className="flex gap-5 mt-5 pt-4 border-t border-gray-100 text-xs text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-green inline-block"></span>Present</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red inline-block"></span>Absent</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber inline-block"></span>Late</span>
        </div>
      </Card>
    </div>
  );
}
