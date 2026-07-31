import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { Avatar } from '../../../components/Misc';
import { DB } from '../../../data/db';

export default function StaffAttendance() {
  const rows = DB.staff.map((s, i) => ({ ...s, status: i % 5 === 0 ? 'Absent' : i % 4 === 0 ? 'Late' : 'Present', checkIn: i % 4 === 0 ? '9:15 AM' : '7:45 AM' }));
  return (
    <div>
      <PageHeader title="Staff Attendance" subtitle={new Date().toDateString()} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Staff', render: (r) => (
              <div className="flex items-center gap-2.5"><Avatar name={`${r.first} ${r.last}`} size={8} /><span className="font-semibold text-gray-800">{r.first} {r.last}</span></div>
            ) },
            { key: 'dept', label: 'Department' },
            { key: 'checkIn', label: 'Check In' },
            { key: 'status', label: 'Status', render: (r) => <Badge color={r.status === 'Present' ? 'green' : r.status === 'Late' ? 'amber' : 'red'}>{r.status}</Badge> },
          ]}
          rows={rows}
          searchKeys={['first', 'last', 'dept']}
        />
      </Card>
    </div>
  );
}
