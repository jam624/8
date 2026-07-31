import { useState } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import Button from '../../../../components/Button';
import { Field, Input, Select } from '../../../../components/Field';
import DataTable from '../../../../components/DataTable';
import { getResultConfig, visibleClassesForUser } from '../../../../data/resultConfig';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';

export default function SetTermInfo() {
  const { user } = useAuth();
  const toast = useToast();
  const cfg = getResultConfig(user?.schoolId || 'SCH001');

  const [rows, setRows] = useState(
    cfg.termInfo.flatMap((t) => [
      { ...t },
      ...visibleClassesForUser(user).map((c) => ({ ...t, cls: c })),
    ])
  );

  const [form, setForm] = useState({ option: 'timesOpened', value: '', session: '2025/2026', term: '3rd Term', cls: 'ALL' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = () => {
    if (!form.value) return toast('Enter a value first.', 'warn');
    setRows((rs) => {
      const idx = rs.findIndex((r) => r.session === form.session && r.term === form.term && r.cls === form.cls);
      const fieldMap = { timesOpened: 'timesOpened', endDate: 'endDate', nextTermBegins: 'nextTermBegins', nextTermFees: 'nextTermFees' };
      const field = fieldMap[form.option];
      if (idx >= 0) {
        const copy = [...rs];
        copy[idx] = { ...copy[idx], [field]: form.option === 'nextTermFees' || form.option === 'timesOpened' ? Number(form.value) : form.value };
        return copy;
      }
      return [...rs, { session: form.session, term: form.term, cls: form.cls, timesOpened: 0, endDate: '', nextTermBegins: '', nextTermFees: 0, [field]: form.value }];
    });
    toast('Term info saved.', 'success');
    setForm((f) => ({ ...f, value: '' }));
  };

  return (
    <div>
      <PageHeader title="Set | Manage Student Result Term Info" subtitle="This will be displayed on students' result sheet" />
      <Card className="max-w-3xl mb-6">
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Select an option">
            <Select value={form.option} onChange={set('option')}>
              <option value="timesOpened">No. of times school opened</option>
              <option value="endDate">End of term date</option>
              <option value="nextTermBegins">Next term begins</option>
              <option value="nextTermFees">Next term school fees</option>
            </Select>
          </Field>
          <Field label="Enter value | description"><Input value={form.value} onChange={set('value')} placeholder="Enter value" /></Field>
          <Field label="Current academic session">
            <Select value={form.session} onChange={set('session')}><option>2025/2026</option><option>2024/2025</option></Select>
          </Field>
          <Field label="Current term">
            <Select value={form.term} onChange={set('term')}><option>1st Term</option><option>2nd Term</option><option>3rd Term</option></Select>
          </Field>
          <Field label="Class to set">
            <Select value={form.cls} onChange={set('cls')}><option value="ALL">ALL</option>{visibleClassesForUser(user).map((c) => <option key={c}>{c}</option>)}</Select>
          </Field>
        </div>
        <Button icon="save" onClick={save}>Save</Button>
      </Card>

      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'session', label: 'Academic Session' },
            { key: 'term', label: 'Term' },
            { key: 'cls', label: 'Class' },
            { key: 'timesOpened', label: 'No. Times Opened' },
            { key: 'endDate', label: 'End of Term Date' },
            { key: 'nextTermBegins', label: 'Next Term Begins' },
          ]}
          rows={rows}
          searchKeys={['session', 'term', 'cls']}
        />
      </Card>
    </div>
  );
}
