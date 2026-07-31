import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import Modal from '../../../components/Modal';
import { Avatar } from '../../../components/Misc';
import { DB, statusColor } from '../../../data/db';
import { sectionOfClassName, SECTION_LABELS } from '../../../data/resultConfig';
import { useToast } from '../../../context/ToastContext';
import { useAuth } from '../../../context/AuthContext';

export default function StudentList({ basePath = 'staff', students: studentsProp = DB.students }) {
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);

  const students = user?.section
    ? studentsProp.filter((s) => sectionOfClassName(s.cls) === user.section)
    : studentsProp;

  const columns = [
    { key: 'name', label: 'Student', render: (r) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={`${r.first} ${r.last}`} photo={r.photo} size={8} />
        <div>
          <div className="font-semibold text-gray-800">{r.first} {r.last}</div>
          <div className="text-xs text-gray-400">{r.id}</div>
        </div>
      </div>
    ) },
    { key: 'cls', label: 'Class' },
    { key: 'gender', label: 'Gender' },
    { key: 'phone', label: 'Phone' },
    { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
    { key: 'actions', label: '', render: (r) => (
      <div className="flex gap-1.5">
        <button onClick={() => setSelected(r)} className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 text-xs"><i className="fas fa-eye"></i></button>
        <button onClick={() => toast(`Editing ${r.first} ${r.last}`, 'info')} className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 text-xs"><i className="fas fa-pen"></i></button>
      </div>
    ) },
  ];

  return (
    <div>
      <PageHeader
        title="Student Management"
        subtitle={user?.section ? `${students.length} students in ${SECTION_LABELS[user.section]}` : `${students.length} students enrolled`}
        action={<Button icon="plus" onClick={() => navigate(`/${basePath}/student-add`)}>Add Student</Button>}
      />
      <Card noPad className="p-5">
        <DataTable columns={columns} rows={students} searchKeys={['first', 'last', 'id', 'cls', 'email']} />
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Student Profile" size="md">
        {selected && (
          <div>
            <div className="flex items-center gap-4 mb-5">
              <Avatar name={`${selected.first} ${selected.last}`} photo={selected.photo} size={16} />
              <div>
                <h3 className="font-bold text-gray-800">{selected.first} {selected.last}</h3>
                <p className="text-sm text-gray-400">{selected.id} • {selected.cls}</p>
                <Badge color={statusColor(selected.status)}>{selected.status}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[['Gender', selected.gender], ['DOB', selected.dob], ['Phone', selected.phone], ['Email', selected.email], ['Parent', selected.parent], ['Parent Phone', selected.parentPhone], ['Address', selected.addr], ['Admitted', selected.admitted]].map(([l, v]) => (
                <div key={l}>
                  <div className="text-xs text-gray-400">{l}</div>
                  <div className="font-medium text-gray-700">{v || '—'}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
