import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { Field, Input, Select, Textarea } from '../../../components/Field';
import { Avatar } from '../../../components/Misc';
import { getSchoolById, statusColor, naira } from '../../../data/db';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

function Toggle({ defaultChecked }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green transition relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:rounded-full after:transition peer-checked:after:translate-x-5"></div>
    </label>
  );
}

function useSchoolData() {
  const { user } = useAuth();
  const sid = user?.schoolId || 'SCH001';
  return getSchoolById(sid);
}

export function SchoolSettingsAdmin() {
  const sd = useSchoolData();
  const toast = useToast();
  const [sections, setSections] = useState(new Set(sd.sectionsOffered || ['primary']));
  const toggleSection = (s) => setSections((prev) => { const n = new Set(prev); n.has(s) ? n.delete(s) : n.add(s); return n; });

  return (
    <div>
      <PageHeader title="School Settings" />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="School Profile">
          <Field label="School Name"><Input defaultValue={sd.info.name} /></Field>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="City"><Input defaultValue={sd.info.city} /></Field>
            <Field label="State"><Input defaultValue="Lagos" /></Field>
          </div>
          <Field label="Address"><Textarea rows={2} defaultValue={sd.info.address} /></Field>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Email"><Input type="email" defaultValue={sd.info.email} /></Field>
            <Field label="Phone"><Input type="tel" defaultValue={sd.info.phone} /></Field>
          </div>
          <Field label="School Motto"><Input defaultValue={sd.settings.motto || ''} /></Field>
          <Button icon="save" onClick={() => toast('School settings saved!', 'success')}>Save Changes</Button>
        </Card>
        <div className="space-y-5">
          <Card title="School Levels Offered" >
            <p className="text-xs text-gray-400 mb-3">Controls which levels appear on your login page and portal login dropdown. "Primary" covers Pre-Nursery through Primary 5; "Secondary" covers JSS1 through SS3.</p>
            {['primary', 'secondary'].map((s) => (
              <label key={s} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0 cursor-pointer">
                <span className="text-sm text-gray-700">{s === 'primary' ? 'Primary (incl. Nursery)' : 'Secondary'}</span>
                <input type="checkbox" checked={sections.has(s)} onChange={() => toggleSection(s)} className="w-5 h-5 accent-green" />
              </label>
            ))}
            <Button className="mt-4" icon="save" onClick={() => toast('School levels updated!', 'success')}>Save Levels</Button>
          </Card>
          <Card title="Academic Session">
            <div className="grid sm:grid-cols-2 gap-x-4">
              <Field label="Current Session"><Input defaultValue="2025/2026" /></Field>
              <Field label="Current Term"><Select defaultValue="First Term"><option>First Term</option><option>Second Term</option><option>Third Term</option></Select></Field>
            </div>
            <Button icon="save" onClick={() => toast('Session updated!', 'success')}>Update</Button>
          </Card>
          <Card title="Portal Access">
            {['Student Portal', 'Parent Portal', 'Staff Portal'].map((l) => (
              <div key={l} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0"><span className="text-sm text-gray-700">{l}</span><Toggle defaultChecked /></div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

export function SchoolBranding() {
  const sd = useSchoolData();
  const toast = useToast();
  const [color, setColor] = useState(sd.settings.color || '#008753');
  const [logo, setLogo] = useState(sd.settings.logo || 'graduation-cap');

  return (
    <div>
      <PageHeader title="Branding & Theme" />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Visual Identity">
          <Field label="School Theme Color">
            <div className="flex items-center gap-2.5">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-11 w-20 rounded-lg border border-gray-200 p-1" />
              <div className="flex-1 h-11 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ background: color }}>Preview Color</div>
            </div>
          </Field>
          <Field label="School Logo Icon">
            <div className="grid grid-cols-5 gap-2">
              {['graduation-cap', 'book', 'school', 'star', 'award'].map((ic) => (
                <button key={ic} type="button" onClick={() => setLogo(ic)} className={`p-2.5 border-2 rounded-lg transition ${logo === ic ? 'border-green' : 'border-gray-200'}`}>
                  <i className={`fas fa-${ic} text-lg text-gray-600`}></i>
                </button>
              ))}
            </div>
          </Field>
          <Button className="w-full justify-center" icon="palette" onClick={() => toast('Branding applied!', 'success')}>Apply Branding</Button>
        </Card>
        <Card title="Brand Preview">
          <div className="rounded-xl p-6 text-center text-white" style={{ background: color }}>
            <i className={`fas fa-${logo} text-4xl mb-3`}></i>
            <h3 className="font-bold">{sd.info.name}</h3>
            <p className="text-sm opacity-80 mt-1">{sd.settings.motto || 'Excellence in Education'}</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function SchoolPortalUsers() {
  const sd = useSchoolData();
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Portal Users" action={<Button icon="plus" onClick={() => toast('Invite user modal', 'info')}>Invite User</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'User', render: (r) => (
              <div className="flex items-center gap-2.5"><Avatar name={`${r.first} ${r.last}`} size={8} /><div><div className="font-semibold text-gray-800">{r.first} {r.last}</div><div className="text-xs text-gray-400">{r.email}</div></div></div>
            ) },
            { key: 'role', label: 'Role', render: (r) => <Badge color="blue">{r.role}</Badge> },
            { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
            { key: 'lastLogin', label: 'Last Login', render: () => 'Today' },
          ]}
          rows={sd.staff}
          searchKeys={['first', 'last', 'email', 'role']}
        />
      </Card>
    </div>
  );
}

export function SchoolBilling() {
  const sd = useSchoolData();
  const toast = useToast();
  const sub = sd.subscription || {};
  return (
    <div>
      <PageHeader title="Billing & Subscription" subtitle={sd.info.name} />
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div><div className="text-xs text-gray-400 uppercase font-semibold">Current Plan</div><div className="text-xl font-extrabold text-gray-800 mt-1">{sub.plan}</div></div>
            <Badge color={sub.status === 'active' ? 'green' : 'blue'}>{sub.status}</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-gray-50 rounded-lg p-4"><div className="text-xs text-gray-400">Cost</div><div className="text-lg font-bold text-green mt-1">{naira(sub.price)}</div><div className="text-[11px] text-gray-400 mt-0.5">{sub.billingCycle || 'per month'}</div></div>
            <div className="bg-gray-50 rounded-lg p-4"><div className="text-xs text-gray-400">Renews</div><div className="text-lg font-bold text-gray-800 mt-1">{sub.renewDate}</div></div>
          </div>
          <Button icon="crown" onClick={() => toast('Redirecting to upgrade...', 'success')}>Upgrade / Renew</Button>
        </Card>
        <Card title="Started">
          <div className="text-center py-4">
            <i className="fas fa-calendar-check text-3xl text-green mb-3"></i>
            <div className="text-sm text-gray-500">Subscribed since</div>
            <div className="font-bold text-gray-800">{sub.startDate}</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
