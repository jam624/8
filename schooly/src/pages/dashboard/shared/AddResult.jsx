import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Select } from '../../../components/Field';
import Badge from '../../../components/Badge';
import { DB, gradeColor } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

function computeGrade(total) {
  if (total >= 75) return 'A';
  if (total >= 65) return 'B';
  if (total >= 55) return 'C';
  if (total >= 45) return 'D';
  if (total >= 40) return 'E';
  return 'F';
}

export default function AddResult() {
  const toast = useToast();
  const [rows, setRows] = useState(DB.results.STU001.map((r) => ({ ...r })));

  const update = (i, field, val) => {
    setRows((rs) => rs.map((r, idx) => {
      if (idx !== i) return r;
      const ca = field === 'ca' ? +val : r.ca;
      const exam = field === 'exam' ? +val : r.exam;
      const total = ca + exam;
      return { ...r, ca, exam, total, grade: computeGrade(total) };
    }));
  };

  const save = () => toast('Scores saved as draft.', 'success', 'Draft Saved');

  return (
    <div>
      <PageHeader
        title="Compute / Add Results"
        subtitle="Enter CA and Exam scores — totals & grades calculate automatically"
        action={<div className="flex gap-2"><Select className="w-44"><option>SS3 Science</option><option>SS2 Arts</option></Select><Select className="w-40"><option>Mathematics</option><option>English</option></Select></div>}
      />
      <Card noPad className="p-5">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="text-left border-b border-gray-100 text-xs uppercase text-gray-500">
                <th className="py-2.5 px-3">Subject</th>
                <th className="py-2.5 px-3">CA (20)</th>
                <th className="py-2.5 px-3">Exam (80)</th>
                <th className="py-2.5 px-3">Total</th>
                <th className="py-2.5 px-3">Grade</th>
                <th className="py-2.5 px-3">Remark</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.sub} className="border-b border-gray-50">
                  <td className="py-2.5 px-3 font-medium text-gray-700">{r.sub}</td>
                  <td className="py-2.5 px-3"><input type="number" max={20} min={0} value={r.ca} onChange={(e) => update(i, 'ca', e.target.value)} className="w-16 px-2 py-1.5 rounded-lg border border-gray-200 text-sm" /></td>
                  <td className="py-2.5 px-3"><input type="number" max={80} min={0} value={r.exam} onChange={(e) => update(i, 'exam', e.target.value)} className="w-16 px-2 py-1.5 rounded-lg border border-gray-200 text-sm" /></td>
                  <td className="py-2.5 px-3 font-bold text-gray-800">{r.total}</td>
                  <td className="py-2.5 px-3"><Badge color={gradeColor(r.grade)}>{r.grade}</Badge></td>
                  <td className="py-2.5 px-3 text-gray-500">{r.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-3 mt-5">
          <Button icon="save" onClick={save}>Save Draft</Button>
          <Button variant="outline" icon="paper-plane" onClick={() => toast('Submitted for approval.', 'info', 'Submitted')}>Submit for Approval</Button>
        </div>
      </Card>
    </div>
  );
}
