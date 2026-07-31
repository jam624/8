import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { Avatar } from '../../../components/Misc';
import { DB, statusColor } from '../../../data/db';
import { SECTION_LABELS } from '../../../data/resultConfig';
import { useAuth } from '../../../context/AuthContext';

export default function StaffList({ basePath = 'staff', staff: staffProp = DB.staff, addPath }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const staff = user?.section ? staffProp.filter((s) => !s.section || s.section === 'both' || s.section === user.section) : staffProp;
  const columns = [
    { key: 'name', label: 'Staff', render: (r) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={`${r.first} ${r.last}`} size={8} />
        <div>
          <div className="font-semibold text-gray-800">{r.first} {r.last}</div>
          <div className="text-xs text-gray-400">{r.id}</div>
        </div>
      </div>
    ) },
    { key: 'role', label: 'Role' },
    { key: 'dept', label: 'Department' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
  ];
  return (
    <div>
      <PageHeader
        title="Staff Management"
        subtitle={user?.section ? `${staff.length} staff in ${SECTION_LABELS[user.section]}` : `${staff.length} staff members`}
        action={<Button icon="user-plus" onClick={() => navigate(`/${addPath || basePath + '/staff-add'}`)}>Add Staff</Button>}
      />
      <Card noPad className="p-5">
        <DataTable columns={columns} rows={staff} searchKeys={['first', 'last', 'id', 'role', 'dept', 'email']} />
      </Card>
    </div>
  );
}
