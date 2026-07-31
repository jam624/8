import { useState } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import Button from '../../../../components/Button';
import Badge from '../../../../components/Badge';
import { Field, Input, Select } from '../../../../components/Field';
import { getResultConfig } from '../../../../data/resultConfig';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';

function useCfg() {
  const { user } = useAuth();
  return getResultConfig(user?.schoolId || 'SCH001');
}

function SimpleListManager({ title, subtitle, initial, placeholder, icon = 'tag' }) {
  const toast = useToast();
  const [items, setItems] = useState(initial);
  const [draft, setDraft] = useState('');

  const add = () => {
    if (!draft.trim()) return;
    setItems((i) => [...i, draft.trim()]);
    setDraft('');
    toast('Added successfully.', 'success');
  };
  const remove = (i) => setItems((its) => its.filter((_, x) => x !== i));

  return (
    <div>
      <PageHeader title={title} subtitle={subtitle} />
      <Card className="max-w-xl">
        <div className="flex gap-2 mb-5">
          <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={placeholder} onKeyDown={(e) => e.key === 'Enter' && add()} />
          <Button icon="plus" onClick={add}>Add</Button>
        </div>
        <div className="space-y-1">
          {items.map((it, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 px-3 border-b border-gray-50 last:border-0 rounded-lg hover:bg-gray-50">
              <span className="text-sm text-gray-700 flex items-center gap-2.5"><i className={`fas fa-${icon} text-gray-300 text-xs`}></i>{it}</span>
              <button onClick={() => remove(i)} className="text-red text-xs hover:bg-red-light w-7 h-7 rounded-lg"><i className="fas fa-trash"></i></button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function ManageSubjects() {
  const cfg = useCfg();
  return <SimpleListManager title="Manage Subjects | Cognitive" subtitle="Academic subjects assessed under Cognitive Skills" initial={cfg.subjects} placeholder="e.g. Further Mathematics" icon="book" />;
}

export function ManagePsychomotor() {
  const cfg = useCfg();
  return <SimpleListManager title="Manage Psychomotor Skills" subtitle="Rated 1-5 on each student's result sheet" initial={cfg.psychomotor} placeholder="e.g. Craft Work" icon="hand-sparkles" />;
}

export function ManageAffective() {
  const cfg = useCfg();
  return <SimpleListManager title="Manage Affective Skills" subtitle="Rated 1-5 on each student's result sheet" initial={cfg.affective} placeholder="e.g. Sociability" icon="heart" />;
}

export function ManageRemarks() {
  const cfg = useCfg();
  const toast = useToast();
  const [teacherRemarks, setTeacherRemarks] = useState(cfg.remarksBank.classTeacher);
  const [headRemarks, setHeadRemarks] = useState(cfg.remarksBank.headmaster);
  const [draftT, setDraftT] = useState('');
  const [draftH, setDraftH] = useState('');

  return (
    <div>
      <PageHeader title="Manage Remarks" subtitle="A reusable bank of remarks for report cards" />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Class Teacher's Remarks">
          <div className="flex gap-2 mb-4">
            <Input value={draftT} onChange={(e) => setDraftT(e.target.value)} placeholder="e.g. Very good result, keep it up." />
            <Button icon="plus" onClick={() => { if (draftT.trim()) { setTeacherRemarks((r) => [...r, draftT.trim()]); setDraftT(''); toast('Remark added.', 'success'); } }}>Add</Button>
          </div>
          {teacherRemarks.map((r, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-700">{r}</span>
              <button onClick={() => setTeacherRemarks((rs) => rs.filter((_, x) => x !== i))} className="text-red text-xs w-7 h-7 rounded-lg hover:bg-red-light"><i className="fas fa-trash"></i></button>
            </div>
          ))}
        </Card>
        <Card title="Headmaster's Remarks">
          <div className="flex gap-2 mb-4">
            <Input value={draftH} onChange={(e) => setDraftH(e.target.value)} placeholder="e.g. Excellent performance." />
            <Button icon="plus" onClick={() => { if (draftH.trim()) { setHeadRemarks((r) => [...r, draftH.trim()]); setDraftH(''); toast('Remark added.', 'success'); } }}>Add</Button>
          </div>
          {headRemarks.map((r, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-700">{r}</span>
              <button onClick={() => setHeadRemarks((rs) => rs.filter((_, x) => x !== i))} className="text-red text-xs w-7 h-7 rounded-lg hover:bg-red-light"><i className="fas fa-trash"></i></button>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export function ManageClasses() {
  const cfg = useCfg();
  const toast = useToast();
  const [classes, setClasses] = useState(cfg.classes);
  const [name, setName] = useState('');
  const [arms, setArms] = useState('A, B');

  const add = () => {
    if (!name.trim()) return;
    setClasses((c) => [...c, { name: name.trim(), arms: arms.split(',').map((a) => a.trim()).filter(Boolean) }]);
    setName(''); setArms('A, B');
    toast('Class added.', 'success');
  };

  return (
    <div>
      <PageHeader title="Manage Classes" subtitle="Classes and their arms/sections" />
      <Card className="max-w-2xl">
        <div className="grid sm:grid-cols-[1fr,1fr,auto] gap-2 mb-5 items-end">
          <Field label="Class name"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. PRIMARY_6" /></Field>
          <Field label="Arms (comma separated)"><Input value={arms} onChange={(e) => setArms(e.target.value)} placeholder="A, B, C" /></Field>
          <Button icon="plus" onClick={add}>Add Class</Button>
        </div>
        <div className="space-y-1">
          {classes.map((c, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 px-3 border-b border-gray-50 last:border-0 rounded-lg hover:bg-gray-50">
              <span className="text-sm font-semibold text-gray-700">{c.name}</span>
              <div className="flex gap-1.5">{c.arms.map((a) => <Badge key={a} color="blue">{a}</Badge>)}</div>
              <button onClick={() => setClasses((cs) => cs.filter((_, x) => x !== i))} className="text-red text-xs w-7 h-7 rounded-lg hover:bg-red-light"><i className="fas fa-trash"></i></button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

const GRADING_PRESETS = {
  'A–F (6 bands)': [
    { grade: 'A', min: 80, max: 100.99, remark: 'Excellent' },
    { grade: 'B', min: 70, max: 79.99, remark: 'Very Good' },
    { grade: 'C', min: 60, max: 69.99, remark: 'Good' },
    { grade: 'D', min: 50, max: 59.99, remark: 'Credit' },
    { grade: 'E', min: 40, max: 49.99, remark: 'Pass' },
    { grade: 'F', min: 0, max: 39.99, remark: 'Fail' },
  ],
  'A+ / A / B+ ... (11 bands)': [
    { grade: 'A+', min: 90, max: 100.99, remark: 'Outstanding' },
    { grade: 'A', min: 80, max: 89.99, remark: 'Excellent' },
    { grade: 'B+', min: 75, max: 79.99, remark: 'Very Good' },
    { grade: 'B', min: 70, max: 74.99, remark: 'Good' },
    { grade: 'B-', min: 65, max: 69.99, remark: 'Fairly Good' },
    { grade: 'C+', min: 60, max: 64.99, remark: 'Credit' },
    { grade: 'C', min: 55, max: 59.99, remark: 'Credit' },
    { grade: 'C-', min: 50, max: 54.99, remark: 'Pass' },
    { grade: 'D', min: 45, max: 49.99, remark: 'Pass' },
    { grade: 'E', min: 40, max: 44.99, remark: 'Weak Pass' },
    { grade: 'F', min: 0, max: 39.99, remark: 'Fail' },
  ],
};

export function ManageGrading() {
  const cfg = useCfg();
  const toast = useToast();
  const [grading, setGrading] = useState(cfg.grading);

  const update = (i, key, val) => setGrading((g) => g.map((row, x) => (x === i ? { ...row, [key]: key === 'grade' || key === 'remark' ? val : Number(val) } : row)));
  const addRow = () => setGrading((g) => [...g, { grade: '', min: 0, max: 0, remark: '' }]);
  const removeRow = (i) => setGrading((g) => g.filter((_, x) => x !== i));

  return (
    <div>
      <PageHeader
        title="Manage Grading"
        subtitle="Score bands used to compute grades on every result sheet — label them however your school reports grades (A–F, A+/A/B+, or anything else)"
        action={<Button icon="save" onClick={() => toast('Grading scale saved.', 'success')}>Save Changes</Button>}
      />

      <Card className="mb-5">
        <p className="text-xs text-gray-400 mb-2.5">Quick start — load a preset, then tweak it below:</p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(GRADING_PRESETS).map(([name, preset]) => (
            <button key={name} onClick={() => { setGrading(preset.map((g) => ({ ...g }))); toast(`Loaded "${name}" preset.`, 'success'); }} className="text-xs font-semibold border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50">
              {name}
            </button>
          ))}
        </div>
      </Card>

      <Card noPad className="p-5">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-gray-400 uppercase border-b border-gray-100"><th className="py-2.5">Grade Label</th><th>Min %</th><th>Max %</th><th>Remark</th><th></th></tr></thead>
          <tbody>
            {grading.map((g, i) => (
              <tr key={i} className="border-b border-gray-50">
                <td className="py-2.5"><Input value={g.grade} onChange={(e) => update(i, 'grade', e.target.value)} placeholder="A+" className="w-20" /></td>
                <td><Input type="number" value={g.min} onChange={(e) => update(i, 'min', e.target.value)} className="w-20" /></td>
                <td><Input type="number" value={g.max} onChange={(e) => update(i, 'max', e.target.value)} className="w-20" /></td>
                <td><Input value={g.remark} onChange={(e) => update(i, 'remark', e.target.value)} placeholder="Excellent" /></td>
                <td><button onClick={() => removeRow(i)} className="w-8 h-8 rounded-lg text-red hover:bg-red-light"><i className="fas fa-trash text-xs"></i></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <Button variant="outline" icon="plus" className="mt-4" onClick={addRow}>Add Grade Band</Button>
      </Card>
    </div>
  );
}

export function ManageAssignment() {
  const cfg = useCfg();
  const toast = useToast();
  const [cls, setCls] = useState(cfg.classes[0]?.name || '');
  const [subject, setSubject] = useState(cfg.subjects[0] || '');
  const [teacher, setTeacher] = useState('');
  const [rows, setRows] = useState([
    { cls: 'PRE_NURSERY', subject: 'English Language', teacher: 'Mrs. Amaka Obi' },
    { cls: 'PRE_NURSERY', subject: 'Mathematics', teacher: 'Mr. Babatunde Ade' },
  ]);

  const assign = () => {
    if (!teacher.trim()) return;
    setRows((r) => [...r, { cls, subject, teacher: teacher.trim() }]);
    setTeacher('');
    toast('Teacher assigned.', 'success');
  };

  return (
    <div>
      <PageHeader title="Manage Assignment" subtitle="Assign teachers to a class + subject for result entry" />
      <Card className="max-w-3xl">
        <div className="grid sm:grid-cols-[1fr,1fr,1fr,auto] gap-2 mb-5 items-end">
          <Field label="Class"><Select value={cls} onChange={(e) => setCls(e.target.value)}>{cfg.classes.map((c) => <option key={c.name}>{c.name}</option>)}</Select></Field>
          <Field label="Subject"><Select value={subject} onChange={(e) => setSubject(e.target.value)}>{cfg.subjects.map((s) => <option key={s}>{s}</option>)}</Select></Field>
          <Field label="Teacher"><Input value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="Teacher name" /></Field>
          <Button icon="plus" onClick={assign}>Assign</Button>
        </div>
        <div className="space-y-1">
          {rows.map((r, i) => (
            <div key={i} className="flex items-center justify-between py-2.5 px-3 border-b border-gray-50 last:border-0 rounded-lg hover:bg-gray-50 text-sm">
              <span className="font-semibold text-gray-700 w-40 truncate">{r.cls}</span>
              <span className="text-gray-600 flex-1 truncate">{r.subject}</span>
              <span className="text-gray-500 w-40 truncate text-right">{r.teacher}</span>
              <button onClick={() => setRows((rs) => rs.filter((_, x) => x !== i))} className="text-red text-xs w-7 h-7 rounded-lg hover:bg-red-light ml-3"><i className="fas fa-trash"></i></button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
