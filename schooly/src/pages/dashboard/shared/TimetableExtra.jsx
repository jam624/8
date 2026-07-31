import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Select } from '../../../components/Field';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { DB } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export function ExamTimetable() {
  const rows = DB.subjects.map((s, i) => ({
    ...s,
    date: `2026-01-${20 + i}`,
    time: i % 2 === 0 ? '9:00 AM - 11:00 AM' : '12:00 PM - 2:00 PM',
    venue: `Hall ${(i % 3) + 1}`,
  }));
  return (
    <div>
      <PageHeader title="Exam Timetable" subtitle="First Term Examination Schedule — 2025/2026" action={<Button icon="download" variant="outline">Export PDF</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Subject' },
            { key: 'date', label: 'Date' },
            { key: 'time', label: 'Time' },
            { key: 'venue', label: 'Venue' },
          ]}
          rows={rows}
          searchKeys={['name', 'venue']}
        />
      </Card>
    </div>
  );
}

export function TimetableGenerator() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Timetable Generator" subtitle="Automatically generate class timetables based on constraints" />
      <Card className="max-w-xl">
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Class</label><Select><option>All Classes</option>{DB.classes.map((c) => <option key={c.name}>{c.name}</option>)}</Select></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Periods per Day</label><Select><option>7</option><option>8</option><option>6</option></Select></div>
        </div>
        <div className="bg-blue-light rounded-lg px-4 py-3 flex items-start gap-2.5 mb-5">
          <i className="fas fa-info-circle text-blue mt-0.5"></i>
          <p className="text-sm text-blue leading-relaxed">The generator balances subject frequency, avoids teacher clashes, and schedules double periods for lab-based subjects automatically.</p>
        </div>
        <Button icon="magic" onClick={() => toast('Timetable generated successfully!', 'success', 'Generated')}>Generate Timetable</Button>
      </Card>
    </div>
  );
}
