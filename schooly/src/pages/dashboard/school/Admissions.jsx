import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import Modal from '../../../components/Modal';
import { Field, Input, Textarea } from '../../../components/Field';
import { Tabs } from '../../../components/Misc';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { getAdmissionSettings, updateAdmissionSettings, getAdmissionApplications, updateAdmissionStatus } from '../../../data/admissionStore';
import { addStudentToSchool } from '../../../data/tenantStore';

const STATUS_META = {
  pending: { color: 'blue', label: 'Pending' },
  shortlisted: { color: 'amber', label: 'Shortlisted' },
  accepted: { color: 'green', label: 'Accepted' },
  rejected: { color: 'red', label: 'Rejected' },
  enrolled: { color: 'purple', label: 'Enrolled' },
};

export default function Admissions() {
  const { user } = useAuth();
  const toast = useToast();
  const schoolId = user?.schoolId || 'SCH001';
  const [settings, setSettings] = useState(() => getAdmissionSettings(schoolId));
  const [apps, setApps] = useState(() => getAdmissionApplications(schoolId));
  const [tab, setTab] = useState('pending');
  const [enrolling, setEnrolling] = useState(null);

  const filtered = tab === 'all' ? apps : apps.filter((a) => a.status === tab);

  const saveSettings = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const updated = updateAdmissionSettings(schoolId, {
      open: form.get('open') === 'on',
      session: form.get('session'),
      message: form.get('message'),
      closingDate: form.get('closingDate'),
    });
    setSettings(updated);
    toast('Admission settings saved.', 'success');
  };

  const setStatus = (app, status) => {
    updateAdmissionStatus(schoolId, app.id, status);
    setApps((as) => as.map((a) => (a.id === app.id ? { ...a, status } : a)));
    toast(`Application marked as ${STATUS_META[status].label}.`, 'success');
  };

  const enrollStudent = (app, cls, admissionYear) => {
    const [first, ...rest] = app.childName.split(' ');
    const saved = addStudentToSchool(schoolId, {
      first, last: rest.join(' ') || '—', gender: app.gender, dob: app.dob, cls,
      parent: app.parentName, parentPhone: app.parentPhone, email: app.parentEmail, status: 'Active',
    }, admissionYear);
    updateAdmissionStatus(schoolId, app.id, 'enrolled');
    setApps((as) => as.map((a) => (a.id === app.id ? { ...a, status: 'enrolled' } : a)));
    setEnrolling(null);
    toast(`${app.childName} enrolled! Their Portal ID is ${saved.id}.`, 'success', 'Student Enrolled');
  };

  return (
    <div>
      <PageHeader title="Admissions" subtitle="Manage your public admission form and review applications" />

      <Card title="Admission Settings" className="mb-6 max-w-2xl">
        <form onSubmit={saveSettings}>
          <label className="flex items-center justify-between py-2 mb-3">
            <span className="text-sm font-medium text-gray-700">Admissions Open on Public Website</span>
            <input type="checkbox" name="open" defaultChecked={settings.open} className="w-5 h-5 accent-green" />
          </label>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Academic Session *"><Input required name="session" defaultValue={settings.session} placeholder="2026/2027" /></Field>
            <Field label="Closing Date"><Input type="date" name="closingDate" defaultValue={settings.closingDate} /></Field>
          </div>
          <Field label="Message to Applicants"><Textarea rows={2} name="message" defaultValue={settings.message} /></Field>
          <Button type="submit" icon="save">Save Settings</Button>
        </form>
      </Card>

      <Tabs
        tabs={[
          { value: 'pending', label: 'Pending' },
          { value: 'shortlisted', label: 'Shortlisted' },
          { value: 'accepted', label: 'Accepted' },
          { value: 'enrolled', label: 'Enrolled' },
          { value: 'rejected', label: 'Rejected' },
          { value: 'all', label: 'All' },
        ]}
        active={tab}
        onChange={setTab}
      />

      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'childName', label: "Child's Name" },
            { key: 'desiredSection', label: 'Section', render: (r) => <Badge color="blue">{r.desiredSection === 'primary' ? 'Primary' : 'Secondary'}</Badge> },
            { key: 'parentName', label: 'Parent/Guardian' },
            { key: 'parentPhone', label: 'Phone' },
            { key: 'appliedAt', label: 'Applied' },
            { key: 'status', label: 'Status', render: (r) => <Badge color={STATUS_META[r.status]?.color}>{STATUS_META[r.status]?.label}</Badge> },
            { key: 'actions', label: '', render: (r) => (
              <div className="flex gap-1.5">
                {r.status === 'pending' && <button onClick={() => setStatus(r, 'shortlisted')} className="w-7 h-7 rounded-lg hover:bg-amber-light text-amber text-xs" title="Shortlist"><i className="fas fa-star"></i></button>}
                {(r.status === 'pending' || r.status === 'shortlisted') && <button onClick={() => setStatus(r, 'accepted')} className="w-7 h-7 rounded-lg hover:bg-green-light text-green text-xs" title="Accept"><i className="fas fa-check"></i></button>}
                {r.status === 'accepted' && <button onClick={() => setEnrolling(r)} className="text-xs font-semibold text-white bg-purple px-2.5 py-1.5 rounded-lg" title="Enroll as Student"><i className="fas fa-user-plus mr-1"></i>Enroll</button>}
                {r.status !== 'rejected' && r.status !== 'enrolled' && <button onClick={() => setStatus(r, 'rejected')} className="w-7 h-7 rounded-lg hover:bg-red-light text-red text-xs" title="Reject"><i className="fas fa-times"></i></button>}
              </div>
            ) },
          ]}
          rows={filtered}
          searchKeys={['childName', 'parentName']}
          emptyText="No applications here."
        />
      </Card>

      <Modal open={!!enrolling} onClose={() => setEnrolling(null)} title="Enroll as Student" size="sm">
        {enrolling && (
          <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.target); enrollStudent(enrolling, f.get('cls'), Number(f.get('year'))); }}>
            <p className="text-sm text-gray-500 mb-4">Enrolling <strong>{enrolling.childName}</strong> — assign their class and admission year to generate their Portal ID.</p>
            <Field label="Class *"><Input required name="cls" placeholder={enrolling.desiredSection === 'primary' ? 'e.g. PRIMARY_1' : 'e.g. JSS_1'} /></Field>
            <Field label="Admission Year *"><Input required type="number" name="year" defaultValue={new Date().getFullYear()} /></Field>
            <Button type="submit" icon="user-plus">Confirm Enrollment</Button>
          </form>
        )}
      </Modal>
    </div>
  );
}
