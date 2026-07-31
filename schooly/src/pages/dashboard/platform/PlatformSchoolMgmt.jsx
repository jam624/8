import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { Field, Input, Select } from '../../../components/Field';
import { getAllSchoolsForPlatform, naira, slugify, PLATFORM_DOMAIN } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

const STATUS_COLOR = { active: 'green', trial: 'blue', expired: 'red', pending: 'amber' };

export function PlatformAddSchool() {
  const navigate = useNavigate();
  const toast = useToast();
  const [name, setNameVal] = useState('');
  const [slug, setSlugVal] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);

  const onName = (e) => {
    const v = e.target.value;
    setNameVal(v);
    if (!slugTouched) setSlugVal(slugify(v));
  };
  const onSlug = (e) => { setSlugVal(slugify(e.target.value)); setSlugTouched(true); };

  const submit = (e) => {
    e.preventDefault();
    toast('School registered successfully.', 'success', 'School Added');
    navigate('/platform/schools');
  };
  return (
    <div>
      <PageHeader title="Add New School" action={<Button variant="ghost" icon="arrow-left" onClick={() => navigate('/platform/schools')}>Back</Button>} />
      <Card className="max-w-2xl">
        <form onSubmit={submit}>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="School Name *"><Input required value={name} onChange={onName} placeholder="e.g. Excellence Academy" /></Field>
            <Field label="City *"><Input required placeholder="e.g. Lagos" /></Field>
          </div>
          <Field label="Subdomain *" hint="The school's own web address">
            <div className="flex items-center rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-green/30 focus-within:border-green">
              <input required value={slug} onChange={onSlug} placeholder="school-name" className="flex-1 min-w-0 px-3.5 py-2.5 text-sm outline-none" />
              <span className="px-3.5 py-2.5 text-sm text-gray-400 bg-gray-50 border-l border-gray-200 whitespace-nowrap">.{PLATFORM_DOMAIN}</span>
            </div>
          </Field>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Admin Email *"><Input required type="email" placeholder="admin@school.ng" /></Field>
            <Field label="Admin Phone *"><Input required type="tel" placeholder="080xxxxxxxx" /></Field>
            <Field label="Plan">
              <Select defaultValue="Pro"><option>Pro</option><option>Basic</option><option>Enterprise</option></Select>
            </Field>
            <Field label="Initial Status">
              <Select defaultValue="trial"><option value="trial">Trial</option><option value="active">Active</option><option value="pending">Pending</option></Select>
            </Field>
          </div>
          <div className="flex gap-3 mt-2">
            <Button type="submit" icon="plus">Register School</Button>
            <Button type="button" variant="outline" onClick={() => navigate('/platform/schools')}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

const TITLES = { trial: 'Trial Schools', expired: 'Expired Schools', active: 'Active Schools', pending: 'Pending Schools' };

export function PlatformSchoolsByStatus({ status = 'trial' }) {
  const rows = getAllSchoolsForPlatform().filter((s) => s.status === status);
  return (
    <div>
      <PageHeader title={TITLES[status] || 'Schools'} subtitle={`${rows.length} schools`} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'School', render: (r) => (
              <div className="flex items-center gap-2.5"><div className="w-9 h-9 rounded-lg text-white flex items-center justify-center font-black flex-shrink-0" style={{ background: r.color }}>{r.name.charAt(0)}</div><div className="font-semibold text-gray-800">{r.name}</div></div>
            ) },
            { key: 'city', label: 'City' },
            { key: 'renewDate', label: 'Renew Date' },
            { key: 'amount', label: 'Amount', render: (r) => naira(r.amount) },
          ]}
          rows={rows}
          searchKeys={['name', 'city']}
        />
      </Card>
    </div>
  );
}

export function PlatformOverdue() {
  const rows = getAllSchoolsForPlatform().filter((s) => s.status === 'expired' || s.status === 'trial');
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Overdue & Expiring Soon" subtitle="Schools requiring renewal attention" action={<Button icon="bell" variant="outline" onClick={() => toast('Reminders sent to all schools.', 'success')}>Send Reminders</Button>} />
      <div className="space-y-3.5">
        {rows.map((s) => (
          <Card key={s.id} className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3.5">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${s.status === 'expired' ? 'bg-red-light text-red' : 'bg-blue-light text-blue'}`}>
                <i className={`fas fa-${s.status === 'expired' ? 'times-circle' : 'clock'}`}></i>
              </div>
              <div><h4 className="font-bold text-gray-800">{s.name}</h4><span className="text-xs text-gray-400">{s.city} • Renew: {s.renewDate}</span></div>
            </div>
            <div className="flex items-center gap-3">
              <Badge color={STATUS_COLOR[s.status]}>{s.status}</Badge>
              <Button variant="outline" onClick={() => toast(`Reminder sent to ${s.name}.`, 'success')}>Notify</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
