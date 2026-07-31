import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Select } from '../../../components/Field';
import Badge from '../../../components/Badge';
import { DB } from '../../../data/db';
import { sectionOfClassName, SECTION_LABELS, visibleClassesForUser } from '../../../data/resultConfig';
import { useToast } from '../../../context/ToastContext';
import { useAuth } from '../../../context/AuthContext';
import { BarChart } from '../../../components/Charts';

const STATUSES = [
  { key: 'present', label: 'Present', color: 'bg-green text-white' },
  { key: 'absent', label: 'Absent', color: 'bg-red text-white' },
  { key: 'late', label: 'Late', color: 'bg-amber text-white' },
];

export function TakeAttendance() {
  const toast = useToast();
  const { user } = useAuth();
  const students = user?.section ? DB.students.filter((s) => sectionOfClassName(s.cls) === user.section) : DB.students;
  const classOptions = user?.section ? visibleClassesForUser(user) : DB.students.map((s) => s.cls).filter((v, i, a) => a.indexOf(v) === i);
  const [marks, setMarks] = useState(() => Object.fromEntries(students.map((s) => [s.id, 'present'])));

  const save = () => toast('Attendance saved for today.', 'success', 'Attendance Recorded');

  return (
    <div>
      <PageHeader
        title="Take Attendance"
        subtitle={user?.section ? `${SECTION_LABELS[user.section]} — ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}` : new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        action={<div className="flex gap-2"><Select className="w-40">{classOptions.map((c) => <option key={c}>{c}</option>)}</Select><Button icon="save" onClick={save}>Save Attendance</Button></div>}
      />
      <Card noPad className="p-5">
        <div className="space-y-2">
          {students.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-3 py-2.5 px-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-green-light text-green flex items-center justify-center text-xs font-bold flex-shrink-0">{s.first[0]}{s.last[0]}</div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate">{s.first} {s.last}</div>
                  <div className="text-xs text-gray-400">{s.id}</div>
                </div>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                {STATUSES.map((st) => (
                  <button
                    key={st.key}
                    onClick={() => setMarks((m) => ({ ...m, [s.id]: st.key }))}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${marks[s.id] === st.key ? st.color : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function AttendanceReport({ period = 'Monthly' }) {
  const attendance = DB.attendance.STU001 || {};
  const vals = Object.values(attendance);
  const present = vals.filter((v) => v === 'present').length;
  const absent = vals.filter((v) => v === 'absent').length;
  const late = vals.filter((v) => v === 'late').length;
  const rate = vals.length ? Math.round((present / vals.length) * 100) : 0;

  const labels = DB.classes.map((c) => c.name);
  const data = DB.classes.map(() => 80 + Math.floor(Math.random() * 18));

  return (
    <div>
      <PageHeader title={`${period} Attendance Report`} subtitle="Attendance summary across the school" />
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Overall Rate</div><div className="text-2xl font-bold text-green mt-1">{rate}%</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Present</div><div className="text-2xl font-bold text-gray-800 mt-1">{present}</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Absent</div><div className="text-2xl font-bold text-red mt-1">{absent}</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Late</div><div className="text-2xl font-bold text-amber mt-1">{late}</div></Card>
      </div>
      <Card title="Attendance Rate by Class">
        <BarChart labels={labels} datasets={[{ label: 'Attendance %', data, backgroundColor: '#008753', borderRadius: 6 }]} height={280} />
      </Card>
    </div>
  );
}
