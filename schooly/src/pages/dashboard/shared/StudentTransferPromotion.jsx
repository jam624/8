import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Field, Select } from '../../../components/Field';
import { DB } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export function StudentPromotion() {
  const toast = useToast();
  const [checked, setChecked] = useState(() => new Set(DB.students.map((s) => s.id)));

  const toggle = (id) => setChecked((c) => { const n = new Set(c); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <div>
      <PageHeader title="Student Promotion" subtitle="Promote students to the next class at end of session" />
      <Card>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <Field label="From Class"><Select defaultValue="SS2 Science"><option>SS2 Science</option><option>SS1 Arts</option><option>JSS3</option></Select></Field>
          <Field label="To Class"><Select defaultValue="SS3 Science"><option>SS3 Science</option><option>SS2 Arts</option><option>JSS1</option></Select></Field>
        </div>
        <div className="border border-gray-100 rounded-lg divide-y divide-gray-50 mb-5">
          {DB.students.map((s) => (
            <label key={s.id} className="flex items-center gap-3 px-4 py-2.5 cursor-pointer hover:bg-gray-50">
              <input type="checkbox" checked={checked.has(s.id)} onChange={() => toggle(s.id)} className="w-4 h-4 accent-green" />
              <span className="text-sm text-gray-700 flex-1">{s.first} {s.last}</span>
              <span className="text-xs text-gray-400">{s.cls}</span>
            </label>
          ))}
        </div>
        <Button icon="arrow-up" onClick={() => toast(`${checked.size} students promoted successfully.`, 'success', 'Promotion Complete')}>
          Promote {checked.size} Students
        </Button>
      </Card>
    </div>
  );
}

export function StudentTransfer() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Student Transfer" subtitle="Transfer a student to another class or school" />
      <Card className="max-w-lg">
        <form onSubmit={(e) => { e.preventDefault(); toast('Student transferred successfully.', 'success'); }}>
          <Field label="Select Student">
            <Select defaultValue="">
              <option value="" disabled>Choose a student</option>
              {DB.students.map((s) => <option key={s.id} value={s.id}>{s.first} {s.last} — {s.cls}</option>)}
            </Select>
          </Field>
          <Field label="Transfer Type">
            <Select defaultValue="class"><option value="class">Change Class (within school)</option><option value="school">Transfer to Another School</option></Select>
          </Field>
          <Field label="Destination Class">
            <Select defaultValue="">
              <option value="" disabled>Select class</option>
              {DB.classes.map((c) => <option key={c.name}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="Reason for Transfer">
            <textarea rows={3} className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30" placeholder="Optional notes..." />
          </Field>
          <Button type="submit" icon="exchange-alt">Process Transfer</Button>
        </form>
      </Card>
    </div>
  );
}
