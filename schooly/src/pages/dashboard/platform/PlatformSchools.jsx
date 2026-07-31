import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import Modal from '../../../components/Modal';
import StatCard from '../../../components/StatCard';
import { getAllSchoolsForPlatform, naira, PLATFORM_DOMAIN } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';
import { useAuth } from '../../../context/AuthContext';

const STATUS_COLOR = { active: 'green', trial: 'blue', expired: 'red', pending: 'amber' };

export default function PlatformSchools() {
  const navigate = useNavigate();
  const toast = useToast();
  const { login } = useAuth();
  const [selected, setSelected] = useState(null);

  const impersonate = (s) => {
    login({ id: 'SCH-ADM-' + s.id, fullName: 'School Admin', role: 'school_admin', email: 'admin@' + s.id.toLowerCase() + '.ng', schoolId: s.id, schoolName: s.name });
    toast(`Now viewing as ${s.name}.`, 'success', 'Impersonating School');
    navigate('/school/dashboard');
  };

  const columns = [
    { key: 'name', label: 'School', render: (r) => (
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-lg text-white flex items-center justify-center font-black flex-shrink-0" style={{ background: r.color }}>{r.name.charAt(0)}</div>
        <div><div className="font-semibold text-gray-800">{r.name}</div><div className="text-xs text-gray-400">{r.id}</div></div>
      </div>
    ) },
    { key: 'city', label: 'City' },
    { key: 'slug', label: 'Website', render: (r) => (
      <a href={`/site/${r.slug}`} target="_blank" rel="noreferrer" className="text-xs font-mono text-blue hover:underline">{r.slug}.{PLATFORM_DOMAIN}</a>
    ) },
    { key: 'status', label: 'Status', render: (r) => <Badge color={STATUS_COLOR[r.status]}>{r.status}</Badge> },
    { key: 'plan', label: 'Plan' },
    { key: 'amount', label: 'Revenue', render: (r) => <span className="font-bold text-green">{r.amount > 0 ? naira(r.amount) : '—'}</span> },
    { key: 'renewDate', label: 'Renew Date' },
    { key: 'actions', label: '', render: (r) => (
      <div className="flex gap-1.5">
        <button onClick={() => setSelected(r)} className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 text-xs"><i className="fas fa-eye"></i></button>
        <button onClick={() => impersonate(r)} className="w-8 h-8 rounded-lg hover:bg-gray-100 text-gray-500 text-xs"><i className="fas fa-sign-in-alt"></i></button>
        <button onClick={() => toast('School suspended.', 'warn')} className="w-8 h-8 rounded-lg hover:bg-red-light text-red text-xs"><i className="fas fa-ban"></i></button>
      </div>
    ) },
  ];

  return (
    <div>
      <PageHeader
        title="All Registered Schools"
        action={<><Button icon="plus" onClick={() => navigate('/platform/schools-add')}>Add School</Button><Button variant="outline" icon="download" onClick={() => toast('Exporting...', 'success')}>Export CSV</Button></>}
      />
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <StatCard icon="school" label="Total" value={getAllSchoolsForPlatform().length} color="purple" />
        <StatCard icon="check-circle" label="Active" value={getAllSchoolsForPlatform().filter((s) => s.status === 'active').length} color="green" />
        <StatCard icon="clock" label="Trial" value={getAllSchoolsForPlatform().filter((s) => s.status === 'trial').length} color="blue" />
        <StatCard icon="times-circle" label="Expired" value={getAllSchoolsForPlatform().filter((s) => s.status === 'expired').length} color="red" />
      </div>
      <Card noPad className="p-5">
        <DataTable columns={columns} rows={getAllSchoolsForPlatform()} searchKeys={['name', 'city', 'status', 'id']} />
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`School Details — ${selected?.name || ''}`} size="sm">
        {selected && (
          <div>
            <div className="flex items-center gap-4 pb-4 mb-4 border-b border-gray-100">
              <div className="w-14 h-14 rounded-xl text-white flex items-center justify-center text-xl font-black" style={{ background: selected.color }}>{selected.name.charAt(0)}</div>
              <div><h3 className="font-bold text-gray-800">{selected.name}</h3><p className="text-sm text-gray-400">{selected.id} • {selected.city}</p></div>
            </div>
            {[['Status', <Badge color={STATUS_COLOR[selected.status]}>{selected.status}</Badge>], ['Website', <a href={`/site/${selected.slug}`} target="_blank" rel="noreferrer" className="text-blue font-mono text-xs hover:underline">{selected.slug}.{PLATFORM_DOMAIN}</a>], ['Plan', selected.plan], ['Monthly Revenue', <span className="text-green font-bold">{selected.amount > 0 ? naira(selected.amount) : '—'}</span>], ['Renewal Date', selected.renewDate], ['Registered', selected.regDate]].map(([l, v]) => (
              <div key={l} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0 text-sm">
                <span className="text-gray-400">{l}</span><span className="font-semibold text-gray-700">{v}</span>
              </div>
            ))}
            <div className="flex gap-3 mt-5">
              <Button icon="sign-in-alt" onClick={() => { setSelected(null); impersonate(selected); }}>Login as School</Button>
              <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
