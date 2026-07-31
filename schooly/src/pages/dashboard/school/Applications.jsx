import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { Tabs } from '../../../components/Misc';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { getApplications, getJobPostings, updateApplicationStatus } from '../../../data/recruitmentStore';

const STATUS_META = {
  received: { color: 'blue', label: 'Received' },
  shortlisted: { color: 'amber', label: 'Shortlisted' },
  rejected: { color: 'red', label: 'Rejected' },
  hired: { color: 'green', label: 'Hired' },
};

export default function Applications() {
  const { user } = useAuth();
  const toast = useToast();
  const schoolId = user?.schoolId || 'SCH001';
  const jobs = getJobPostings(schoolId);
  const [apps, setApps] = useState(() => getApplications(schoolId));
  const [tab, setTab] = useState('all');

  const jobTitle = (jobId) => jobs.find((j) => j.id === jobId)?.title || jobId;
  const filtered = tab === 'all' ? apps : apps.filter((a) => a.status === tab);

  const setStatus = (app, status) => {
    updateApplicationStatus(schoolId, app.id, status);
    setApps((as) => as.map((a) => (a.id === app.id ? { ...a, status } : a)));
    toast(`Application marked as ${STATUS_META[status].label}.`, 'success');
  };

  return (
    <div>
      <PageHeader title="Applications" subtitle={`${apps.length} application${apps.length !== 1 ? 's' : ''} received from your school website`} />
      <Tabs
        tabs={[
          { value: 'all', label: 'All' },
          { value: 'received', label: 'Received' },
          { value: 'shortlisted', label: 'Shortlisted' },
          { value: 'rejected', label: 'Rejected' },
          { value: 'hired', label: 'Hired' },
        ]}
        active={tab}
        onChange={setTab}
      />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Applicant' },
            { key: 'jobId', label: 'Position', render: (r) => jobTitle(r.jobId) },
            { key: 'email', label: 'Email' },
            { key: 'phone', label: 'Phone' },
            { key: 'resumeFile', label: 'Resume', render: (r) => r.resumeFile ? <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded"><i className="fas fa-paperclip mr-1"></i>{r.resumeFile}</span> : <span className="text-gray-300 text-xs">—</span> },
            { key: 'appliedAt', label: 'Applied' },
            { key: 'status', label: 'Status', render: (r) => <Badge color={STATUS_META[r.status]?.color}>{STATUS_META[r.status]?.label}</Badge> },
            { key: 'actions', label: '', render: (r) => (
              <div className="flex gap-1.5">
                <button onClick={() => setStatus(r, 'shortlisted')} className="w-7 h-7 rounded-lg hover:bg-amber-light text-amber text-xs" title="Shortlist"><i className="fas fa-star"></i></button>
                <button onClick={() => setStatus(r, 'hired')} className="w-7 h-7 rounded-lg hover:bg-green-light text-green text-xs" title="Hire"><i className="fas fa-check"></i></button>
                <button onClick={() => setStatus(r, 'rejected')} className="w-7 h-7 rounded-lg hover:bg-red-light text-red text-xs" title="Reject"><i className="fas fa-times"></i></button>
              </div>
            ) },
          ]}
          rows={filtered}
          searchKeys={['name', 'email']}
          emptyText="No applications here."
        />
      </Card>
    </div>
  );
}
