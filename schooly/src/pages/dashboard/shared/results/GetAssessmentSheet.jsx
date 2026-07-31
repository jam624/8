import { useState } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import Button from '../../../../components/Button';
import { Select } from '../../../../components/Field';
import { getResultConfig, visibleClassesForUser } from '../../../../data/resultConfig';
import { getSchoolById } from '../../../../data/db';
import { useAuth } from '../../../../context/AuthContext';

export default function GetAssessmentSheet() {
  const { user } = useAuth();
  const sid = user?.schoolId || 'SCH001';
  const cfg = getResultConfig(sid);
  const sd = getSchoolById(sid);

  const classes = visibleClassesForUser(user);
  const [cls, setCls] = useState(classes[0]);
  const [arm, setArm] = useState('A');
  const [subject, setSubject] = useState(cfg.subjects[0]);
  const [generated, setGenerated] = useState(false);

  const students = cfg.students; // demo: same roster used regardless of selected class/arm

  return (
    <div>
      <PageHeader title="Generate Assessment Sheet" subtitle="Select Class, Arm & Subject, then click Generate" />
      <Card className="mb-6">
        <div className="grid sm:grid-cols-4 gap-3 items-end">
          <Select value={cls} onChange={(e) => setCls(e.target.value)}>{classes.map((c) => <option key={c}>{c}</option>)}</Select>
          <Select value={arm} onChange={(e) => setArm(e.target.value)}>{['A', 'B'].map((a) => <option key={a}>{a}</option>)}</Select>
          <Select value={subject} onChange={(e) => setSubject(e.target.value)}>{cfg.subjects.map((s) => <option key={s}>{s}</option>)}</Select>
          <Button icon="magic" onClick={() => setGenerated(true)}>Generate</Button>
        </div>
      </Card>

      {generated && (
        <Card noPad className="a4-sheet p-6 print-area">
          <div className="flex justify-end mb-3 no-print"><Button variant="outline" icon="print" onClick={() => window.print()}>Print</Button></div>
          <div className="text-center mb-5">
            <h2 className="text-lg font-extrabold text-gray-800">{sd.info.name.toUpperCase()}</h2>
            <p className="text-xs text-gray-500">{sd.info.address}</p>
            <p className="text-sm font-bold text-gray-700 mt-2">ASSESSMENT SHEET</p>
            <p className="text-xs text-gray-500 mt-1">Term: __________ &nbsp; Academic session: __________/__________</p>
            <p className="text-xs text-gray-500 mt-1">SUBJECT: <strong>{subject}</strong> &nbsp; CLASS: <strong>{cls} {arm}</strong> &nbsp; TEACHER'S NAME: ____________________</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200">
              <thead>
                <tr className="bg-gray-50 text-xs text-gray-500 uppercase">
                  <th className="border border-gray-200 py-2 px-2">#</th>
                  <th className="border border-gray-200 py-2 px-2">Student ID</th>
                  <th className="border border-gray-200 py-2 px-2 text-left">Student Name</th>
                  <th className="border border-gray-200 py-2 px-2">HA: {cfg.maxScores.ha} Marks</th>
                  <th className="border border-gray-200 py-2 px-2">CA1: {cfg.maxScores.ca1} Marks</th>
                  <th className="border border-gray-200 py-2 px-2">CA2: {cfg.maxScores.ca2} Marks</th>
                  <th className="border border-gray-200 py-2 px-2">Exam: {cfg.maxScores.exam} Marks</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s, i) => (
                  <tr key={s.id}>
                    <td className="border border-gray-200 py-2 px-2 text-center text-gray-500">{i + 1}</td>
                    <td className="border border-gray-200 py-2 px-2 text-center text-gray-500">{s.id}</td>
                    <td className="border border-gray-200 py-2 px-2 text-gray-700">{s.first} {s.last}</td>
                    <td className="border border-gray-200 py-2 px-2"></td>
                    <td className="border border-gray-200 py-2 px-2"></td>
                    <td className="border border-gray-200 py-2 px-2"></td>
                    <td className="border border-gray-200 py-2 px-2"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-6">Sign: ________________________</p>
        </Card>
      )}
    </div>
  );
}
