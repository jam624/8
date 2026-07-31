import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Field, Input, Select } from '../../../components/Field';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { DoughnutChart, BarChart } from '../../../components/Charts';
import { DB, gradeColor, gpa } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export function ResultTermInfo() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Set Result Term Info" subtitle="Configure the academic session and term for result computation" />
      <Card className="max-w-xl">
        <form onSubmit={(e) => { e.preventDefault(); toast('Term info updated.', 'success'); }}>
          <Field label="Academic Session"><Select defaultValue="2025/2026"><option>2025/2026</option><option>2024/2025</option></Select></Field>
          <Field label="Term"><Select defaultValue="First Term"><option>First Term</option><option>Second Term</option><option>Third Term</option></Select></Field>
          <Field label="Number of Times Opened"><Input type="number" defaultValue={112} /></Field>
          <Field label="Number of Times School Will Open Next Term"><Input type="number" defaultValue={115} /></Field>
          <Field label="Next Term Begins"><Input type="date" /></Field>
          <Button type="submit" icon="save">Save Term Info</Button>
        </form>
      </Card>
    </div>
  );
}

export function ResultSheetHub() {
  const items = [
    ['file-invoice', 'Broadsheet', 'Class-wide summary of all student totals'],
    ['file-alt', 'Individual Report Card', 'Single-student result sheet with remarks'],
    ['chart-bar', 'Subject Analysis Sheet', 'Performance breakdown per subject'],
    ['file-excel', 'Raw Score Export', 'CSV/Excel export of CA and exam scores'],
  ];
  return (
    <div>
      <PageHeader title="Get Result Sheet" subtitle="Choose a result sheet format to generate" />
      <div className="grid sm:grid-cols-2 gap-4">
        {items.map(([icon, title, desc]) => (
          <Card key={title} className="hover:shadow-md transition cursor-pointer flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-green-light text-green flex items-center justify-center text-lg flex-shrink-0"><i className={`fas fa-${icon}`}></i></div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
              <p className="text-xs text-gray-500 mt-1">{desc}</p>
            </div>
            <i className="fas fa-chevron-right text-gray-300"></i>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function ResultSpreadsheet() {
  const columns = [
    { key: 'first', label: 'Student', render: (r) => `${r.first} ${r.last}` },
    ...DB.subjects.slice(0, 5).map((s) => ({ key: s.code, label: s.code, render: () => 40 + Math.floor(Math.random() * 60) })),
  ];
  return (
    <div>
      <PageHeader title="Get Spreadsheet" subtitle="Editable grid view of all student scores per subject" action={<Button icon="download" variant="outline">Export CSV</Button>} />
      <Card noPad className="p-5"><DataTable columns={columns} rows={DB.students} searchKeys={['first', 'last']} /></Card>
    </div>
  );
}

export function ResultSheetSettings() {
  const toast = useToast();
  const [opts, setOpts] = useState({ showPosition: true, showGpa: true, showRemark: true, showAttendance: false, showSignature: true });
  const toggle = (k) => setOpts((o) => ({ ...o, [k]: !o[k] }));
  const labels = { showPosition: 'Show Class Position', showGpa: 'Show GPA / CGPA', showRemark: "Show Teacher's Remark", showAttendance: 'Show Attendance Summary', showSignature: 'Show Signature Block' };
  return (
    <div>
      <PageHeader title="Result Sheet Settings" subtitle="Control what appears on generated report cards" />
      <Card className="max-w-lg">
        {Object.keys(opts).map((k) => (
          <label key={k} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0 cursor-pointer">
            <span className="text-sm text-gray-700">{labels[k]}</span>
            <input type="checkbox" checked={opts[k]} onChange={() => toggle(k)} className="w-5 h-5 accent-green" />
          </label>
        ))}
        <Button className="mt-5" icon="save" onClick={() => toast('Settings saved.', 'success')}>Save Settings</Button>
      </Card>
    </div>
  );
}

export function EditResult() {
  const [rows] = useState(DB.results.STU001);
  return (
    <div>
      <PageHeader title="Edit Results" subtitle="Search and modify previously submitted results" />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'sub', label: 'Subject' },
            { key: 'ca', label: 'CA' },
            { key: 'exam', label: 'Exam' },
            { key: 'total', label: 'Total' },
            { key: 'grade', label: 'Grade', render: (r) => <Badge color={gradeColor(r.grade)}>{r.grade}</Badge> },
            { key: 'actions', label: '', render: () => <button className="text-green text-xs font-semibold"><i className="fas fa-pen mr-1"></i>Edit</button> },
          ]}
          rows={rows}
          searchKeys={['sub']}
        />
      </Card>
    </div>
  );
}

export function PublishResult() {
  const toast = useToast();
  const rows = DB.classes.map((c) => ({ ...c, status: Math.random() > 0.4 ? 'Published' : 'Pending' }));
  return (
    <div>
      <PageHeader title="Result Approval & Publishing" subtitle="Review and publish class results for parents & students to view" />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Class' },
            { key: 'students', label: 'Students' },
            { key: 'status', label: 'Status', render: (r) => <Badge color={r.status === 'Published' ? 'green' : 'amber'}>{r.status}</Badge> },
            { key: 'actions', label: '', render: (r) => (
              r.status === 'Published'
                ? <span className="text-xs text-gray-400">Published</span>
                : <button onClick={() => toast(`${r.name} results published.`, 'success', 'Published')} className="text-green text-xs font-semibold"><i className="fas fa-check mr-1"></i>Publish</button>
            ) },
          ]}
          rows={rows}
          searchable={false}
        />
      </Card>
    </div>
  );
}

export function ResultAnalysis() {
  const rs = DB.results.STU001;
  const dist = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  rs.forEach((r) => dist[r.grade]++);
  return (
    <div>
      <PageHeader title="Result Analysis" subtitle="Grade distribution and performance insights" />
      <div className="grid lg:grid-cols-3 gap-5">
        <Card title="Grade Distribution" className="lg:col-span-1">
          <DoughnutChart labels={Object.keys(dist)} data={Object.values(dist)} colors={['#008753', '#2563eb', '#0891b2', '#d97706', '#d97706', '#dc2626']} />
        </Card>
        <Card title="Subject Performance" className="lg:col-span-2">
          <BarChart labels={rs.map((r) => r.sub.slice(0, 8))} datasets={[{ label: 'Score', data: rs.map((r) => r.total), backgroundColor: '#008753', borderRadius: 6 }]} height={260} />
        </Card>
      </div>
      <Card className="mt-5" title="Class Average GPA">
        <div className="text-3xl font-extrabold text-green">{gpa(rs)}</div>
        <p className="text-sm text-gray-400 mt-1">Based on {rs.length} subjects, First Term 2025/2026</p>
      </Card>
    </div>
  );
}

export function Transcript() {
  const rs = DB.results.STU001;
  const student = DB.students[0];
  return (
    <div>
      <PageHeader title="Transcript / Report Card" subtitle="Generate official academic transcripts" action={<Button icon="print" variant="outline">Print</Button>} />
      <Card className="max-w-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
          <div>
            <h3 className="font-bold text-gray-800">{student.first} {student.last}</h3>
            <p className="text-xs text-gray-400">{student.id} • {student.cls}</p>
          </div>
          <Badge color="green">First Term 2025/2026</Badge>
        </div>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-gray-400 uppercase"><th className="py-2">Subject</th><th>CA</th><th>Exam</th><th>Total</th><th>Grade</th></tr></thead>
          <tbody>
            {rs.map((r) => (
              <tr key={r.sub} className="border-t border-gray-50">
                <td className="py-2 font-medium text-gray-700">{r.sub}</td><td>{r.ca}</td><td>{r.exam}</td><td className="font-bold">{r.total}</td>
                <td><Badge color={gradeColor(r.grade)}>{r.grade}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between items-center mt-5 pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500">Cumulative GPA</span>
          <span className="text-xl font-extrabold text-green">{gpa(rs)}</span>
        </div>
      </Card>
    </div>
  );
}
