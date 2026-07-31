import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import Button from '../../../components/Button';
import { Avatar } from '../../../components/Misc';
import { DB, gpa, statusColor } from '../../../data/db';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

function DetailRow({ label, value, alignRight }) {
  return (
    <div className="flex items-start justify-between py-2.5 border-b border-gray-50 last:border-0 gap-3">
      <span className="text-sm text-gray-400">{label}</span>
      <span className={`text-sm font-semibold text-gray-700 ${alignRight ? 'text-right max-w-[200px]' : ''}`}>{value}</span>
    </div>
  );
}

export default function StudentProfile() {
  const { user } = useAuth();
  const toast = useToast();
  const u = { ...DB.students[0], ...user };
  const results = DB.results.STU001 || [];
  const att = DB.attendance.STU001 || {};
  const present = Object.values(att).filter((s) => s === 'present').length;

  return (
    <div>
      <Card noPad className="mb-6 overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-green-deep to-green"></div>
        <div className="p-6 -mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="flex items-end gap-4">
              <Avatar name={`${u.first} ${u.last}`} photo={u.photo} size={24} />
              <div className="pb-1">
                <h2 className="text-xl font-extrabold text-gray-900">{u.first} {u.last}</h2>
                <p className="text-sm text-gray-400">{u.cls} &bull; Student ID: {u.id}</p>
                <div className="flex gap-2 mt-2"><Badge color="green">Active</Badge><Badge color="blue">{u.cls}</Badge></div>
              </div>
            </div>
            <Button icon="edit" onClick={() => toast('Edit profile coming soon.', 'info')}>Edit Profile</Button>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100 max-w-md">
            <div className="text-center"><h4 className="text-xl font-extrabold text-gray-800">{gpa(results)}</h4><span className="text-xs text-gray-400">GPA</span></div>
            <div className="text-center"><h4 className="text-xl font-extrabold text-gray-800">{present}/{Object.keys(att).length}</h4><span className="text-xs text-gray-400">Days Present</span></div>
            <div className="text-center"><h4 className="text-xl font-extrabold text-gray-800">{results.length}</h4><span className="text-xs text-gray-400">Subjects</span></div>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Personal Information">
          <DetailRow label="Full Name" value={`${u.first} ${u.last}`} />
          <DetailRow label="Gender" value={u.gender} />
          <DetailRow label="Date of Birth" value={u.dob} />
          <DetailRow label="Phone" value={u.phone} />
          <DetailRow label="Email" value={u.email} />
          <DetailRow label="Address" value={u.addr} alignRight />
        </Card>
        <Card title="Academic Information">
          <DetailRow label="Student ID" value={u.id} />
          <DetailRow label="Class" value={u.cls} />
          <DetailRow label="Admission Date" value={u.admitted} />
          <DetailRow label="Status" value={<Badge color={statusColor('Active')}>Active</Badge>} />
          <DetailRow label="Parent/Guardian" value={u.parent} />
          <DetailRow label="Parent Phone" value={u.parentPhone} />
        </Card>
      </div>
    </div>
  );
}
