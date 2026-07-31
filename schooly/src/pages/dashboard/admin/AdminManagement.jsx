import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { Avatar } from '../../../components/Misc';
import { DB, statusColor } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export function AcademicMgmt() {
  const navigate = useNavigate();
  const items = [
    { icon: 'chalkboard', n: DB.classes.length, label: 'Classes', route: 'admin/academic', color: 'bg-green-light text-green' },
    { icon: 'book', n: DB.subjects.length, label: 'Subjects', route: 'admin/academic', color: 'bg-blue-light text-blue' },
    { icon: 'clock', n: 8, label: 'Timetables', route: 'admin/academic', color: 'bg-amber-light text-amber' },
  ];
  return (
    <div>
      <PageHeader title="Academic Management" />
      <div className="grid sm:grid-cols-3 gap-5">
        {items.map((i) => (
          <Card key={i.label} className="text-center py-8">
            <div className={`w-16 h-16 rounded-2xl ${i.color} flex items-center justify-center text-2xl mx-auto mb-3.5`}><i className={`fas fa-${i.icon}`}></i></div>
            <h2 className="text-4xl font-black text-gray-900">{i.n}</h2>
            <p className="text-gray-500 mb-4">{i.label}</p>
            <button onClick={() => navigate('/' + i.route)} className="text-sm font-semibold text-green">Manage →</button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function Users() {
  const toast = useToast();
  const rows = [
    ...DB.students.slice(0, 4).map((s) => ({ ...s, roleLabel: 'Student', roleColor: 'green' })),
    ...DB.staff.slice(0, 3).map((s) => ({ ...s, roleLabel: s.role, roleColor: 'blue' })),
    { id: 'ADM001', first: 'Super', last: 'Admin', email: 'admin@smis.ng', status: 'Active', roleLabel: 'Super Admin', roleColor: 'red' },
  ];
  return (
    <div>
      <PageHeader title="User Management" action={<Button icon="plus" onClick={() => toast('Add user modal', 'info')}>Add User</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'User', render: (r) => (
              <div className="flex items-center gap-2.5"><Avatar name={`${r.first} ${r.last}`} size={8} /><div><div className="font-semibold text-gray-800">{r.first} {r.last}</div><div className="text-xs text-gray-400">{r.email}</div></div></div>
            ) },
            { key: 'id', label: 'ID' },
            { key: 'roleLabel', label: 'Role', render: (r) => <Badge color={r.roleColor}>{r.roleLabel}</Badge> },
            { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
          ]}
          rows={rows}
          searchKeys={['first', 'last', 'email', 'roleLabel']}
        />
      </Card>
    </div>
  );
}

export function Roles() {
  const toast = useToast();
  const rows = [
    { role: 'Super Admin', color: 'red', users: 1, desc: 'Full system access — manage all modules, users, and configurations' },
    { role: 'Administrator', color: 'blue', users: 3, desc: 'Manage students, staff, fees, results, and announcements' },
    { role: 'Teacher', color: 'purple', users: 45, desc: 'Attendance, results, timetable for assigned classes' },
    { role: 'Bursar', color: 'amber', users: 4, desc: 'Fee structure, payments, receipts, financial reports' },
    { role: 'Student', color: 'green', users: 1245, desc: 'View own profile, results, fees, timetable, and announcements' },
  ];
  return (
    <div>
      <PageHeader title="Roles & Permissions" action={<Button icon="plus" onClick={() => toast('Add role modal', 'info')}>Add Role</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'role', label: 'Role', render: (r) => <Badge color={r.color}>{r.role}</Badge> },
            { key: 'users', label: 'Users' },
            { key: 'desc', label: 'Permissions Summary' },
          ]}
          rows={rows}
          searchable={false}
        />
      </Card>
    </div>
  );
}
