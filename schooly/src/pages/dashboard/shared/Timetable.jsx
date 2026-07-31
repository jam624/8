import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Select } from '../../../components/Field';
import { visibleClassesForUser, SECTION_LABELS } from '../../../data/resultConfig';
import { useAuth } from '../../../context/AuthContext';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const PERIODS = ['8:00-8:40', '8:40-9:20', '9:20-10:00', '10:00-10:40', '11:00-11:40', '11:40-12:20', '12:20-1:00'];
const SECONDARY_SUBJECTS = ['Mathematics', 'English', 'Physics', 'Chemistry', 'Biology', 'Civic Ed', 'Economics', 'Break', 'Further Maths'];
const PRIMARY_SUBJECTS = ['English Language', 'Mathematics', 'Quantitative Reasoning', 'Verbal Reasoning', 'Creative Arts', 'Handwriting', 'Break', 'Christian Religious Studies'];

function cellFor(day, period, subjects) {
  const seed = (day.length + period) % subjects.length;
  return subjects[seed];
}

export default function Timetable({ role = 'student' }) {
  const { user } = useAuth();
  const classes = visibleClassesForUser(user);
  const [cls, setCls] = useState(classes[0]);
  const subjects = user?.section === 'primary' ? PRIMARY_SUBJECTS : SECONDARY_SUBJECTS;

  return (
    <div>
      <PageHeader
        title="Timetable"
        subtitle={user?.section ? `Weekly class schedule — ${SECTION_LABELS[user.section]}` : 'Weekly class schedule'}
        action={
          <div className="flex gap-2">
            {role !== 'student' && classes.length > 1 && (
              <Select value={cls} onChange={(e) => setCls(e.target.value)} className="w-40">{classes.map((c) => <option key={c}>{c}</option>)}</Select>
            )}
            {role !== 'student' && <Button icon="magic" variant="outline">Auto-Generate</Button>}
          </div>
        }
      />
      <Card noPad className="p-5 overflow-x-auto">
        <table className="w-full text-sm min-w-[700px] border-collapse">
          <thead>
            <tr>
              <th className="p-2.5 text-left text-xs text-gray-400 font-semibold w-28">Time</th>
              {DAYS.map((d) => <th key={d} className="p-2.5 text-xs text-gray-500 font-bold uppercase">{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((p) => (
              <tr key={p} className="border-t border-gray-50">
                <td className="p-2.5 text-xs text-gray-400 font-medium">{p}</td>
                {DAYS.map((d) => {
                  const subj = cellFor(d, PERIODS.indexOf(p), subjects);
                  const isBreak = subj === 'Break';
                  return (
                    <td key={d} className="p-1.5">
                      <div className={`rounded-lg px-2.5 py-2 text-center text-xs font-semibold ${isBreak ? 'bg-gray-50 text-gray-400' : 'bg-green-light text-green-dark'}`}>
                        {subj}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
