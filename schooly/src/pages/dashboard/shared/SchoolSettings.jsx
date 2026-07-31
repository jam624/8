import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Field, Input, Select, Textarea } from '../../../components/Field';
import { DB } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

function Toggle({ defaultChecked }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green transition relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:rounded-full after:transition peer-checked:after:translate-x-5"></div>
    </label>
  );
}

export default function SchoolSettings() {
  const toast = useToast();
  const s = DB.schoolSettings;
  const [color, setColor] = useState(s.color);

  return (
    <div>
      <PageHeader title="School Settings" />
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <Card title="School Profile">
            <Field label="School Name"><Input defaultValue={s.name} /></Field>
            <div className="grid sm:grid-cols-2 gap-x-4">
              <Field label="Phone"><Input type="tel" defaultValue={s.phone} /></Field>
              <Field label="Email"><Input type="email" defaultValue={s.email} /></Field>
            </div>
            <Field label="Address"><Textarea rows={3} defaultValue={s.address} /></Field>
            <Field label="Theme Color">
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-11 w-24 rounded-lg border border-gray-200 p-1" />
            </Field>
            <Button icon="save" onClick={() => toast('School settings saved.', 'success')}>Save Changes</Button>
          </Card>
          <Card title="Academic Calendar">
            <div className="grid sm:grid-cols-2 gap-x-4">
              <Field label="Current Session"><Input defaultValue="2025/2026" /></Field>
              <Field label="Current Term">
                <Select defaultValue="First Term"><option>First Term</option><option>Second Term</option><option>Third Term</option></Select>
              </Field>
            </div>
            <Button icon="calendar" onClick={() => toast('Calendar updated!', 'success')}>Update Calendar</Button>
          </Card>
        </div>
        <Card title="System Preferences">
          {[['Enable Student Registration', true], ['Maintenance Mode', false], ['Email Notifications', true], ['SMS Alerts', true], ['Two-Factor Auth', true], ['Parent Portal Access', true]].map(([l, d]) => (
            <div key={l} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0"><span className="text-sm text-gray-700">{l}</span><Toggle defaultChecked={d} /></div>
          ))}
          <Button className="w-full justify-center mt-5" icon="save" onClick={() => toast('Preferences saved!', 'success')}>Save Preferences</Button>
        </Card>
      </div>
    </div>
  );
}
