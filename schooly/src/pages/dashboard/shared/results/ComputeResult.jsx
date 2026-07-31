import { useState } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import Button from '../../../../components/Button';
import Modal from '../../../../components/Modal';
import { Select } from '../../../../components/Field';
import { getResultConfig, visibleClassesForUser, computeTotal } from '../../../../data/resultConfig';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';

function ScoreInput({ value, onChange, max, placeholder }) {
  return (
    <input
      type="number" min={0} max={max}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
      placeholder={placeholder}
      className="w-16 px-2 py-1.5 rounded-md border border-gray-200 text-sm text-center"
    />
  );
}

export default function ComputeResult() {
  const { user } = useAuth();
  const toast = useToast();
  const sid = user?.schoolId || 'SCH001';
  const cfg = getResultConfig(sid);

  const [cls, setCls] = useState(visibleClassesForUser(user)[0]);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingCls, setPendingCls] = useState(cls);

  const [subject, setSubject] = useState(cfg.subjects[0]);
  const [subjectMode, setSubjectMode] = useState(false);
  const [subjectScores, setSubjectScores] = useState(() =>
    Object.fromEntries(cfg.students.map((s) => [s.id, { ha: null, ca1: null, ca2: null, exam: null }]))
  );

  const [studentId, setStudentId] = useState('7001');
  const [studentMode, setStudentMode] = useState(false);
  const [cogScores, setCogScores] = useState({});
  const [psycho, setPsycho] = useState({});
  const [affective, setAffective] = useState({});
  const [attendance, setAttendance] = useState({ daysPresent: '', startWeight: '', endWeight: '' });
  const [checkedSubjects, setCheckedSubjects] = useState(new Set(cfg.subjects));
  const [checkedAffective, setCheckedAffective] = useState(new Set(cfg.affective));
  const [checkedPsycho, setCheckedPsycho] = useState(new Set(cfg.psychomotor));

  const saveClassChange = () => {
    setCls(pendingCls);
    setModalOpen(false);
    toast(`Now computing for students in ${pendingCls}.`, 'success');
  };

  const loadSubjectMode = () => {
    setSubjectMode(true);
    setStudentMode(false);
  };

  const loadStudentMode = () => {
    const existing = cfg.scores[studentId];
    setCogScores(existing?.cognitive || Object.fromEntries(cfg.subjects.map((s) => [s, { ha: null, ca1: null, ca2: null, exam: null }])));
    setPsycho(existing?.psychomotor || Object.fromEntries(cfg.psychomotor.map((s) => [s, 3])));
    setAffective(existing?.affective || Object.fromEntries(cfg.affective.map((s) => [s, 3])));
    setAttendance(existing?.attendance ? { daysPresent: existing.attendance.daysPresent, startWeight: existing.attendance.startWeight, endWeight: existing.attendance.endWeight } : { daysPresent: '', startWeight: '', endWeight: '' });
    setCheckedSubjects(new Set(cfg.subjects));
    setCheckedAffective(new Set(cfg.affective));
    setCheckedPsycho(new Set(cfg.psychomotor));
    setStudentMode(true);
    setSubjectMode(false);
  };

  const updateSubjectScore = (studId, field, val) => {
    setSubjectScores((s) => ({ ...s, [studId]: { ...s[studId], [field]: val } }));
  };

  const updateCog = (subj, field, val) => {
    setCogScores((s) => ({ ...s, [subj]: { ...s[subj], [field]: val } }));
  };

  const toggleSet = (setFn, key) => setFn((prev) => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n; });

  return (
    <div>
      <PageHeader
        title="Compute Result"
        subtitle="3rd Term 2025/2026"
        action={<Button icon="exchange-alt" onClick={() => { setPendingCls(cls); setModalOpen(true); }}>Select | Change Class</Button>}
      />

      <div className="bg-blue-light text-blue text-sm font-semibold rounded-lg px-4 py-2.5 mb-6">
        Currently computing for students in: <strong>{cls}</strong>
      </div>

      {/* By subject */}
      <Card className="mb-6">
        <h3 className="text-sm font-bold text-red mb-1">COGNITIVE</h3>
        <p className="text-xs text-gray-400 mb-3">Compute for all students in {cls} by subject</p>
        <div className="flex gap-2">
          <Select value={subject} onChange={(e) => setSubject(e.target.value)} className="max-w-xs">
            {cfg.subjects.map((s) => <option key={s}>{s}</option>)}
          </Select>
          <Button onClick={loadSubjectMode}>Continue</Button>
        </div>
      </Card>

      {/* By student id */}
      <Card className="mb-6">
        <h3 className="text-sm font-bold text-red mb-1">COGNITIVE | PSYCHOMOTOR | AFFECTIVE | ATTENDANCE | WEIGHT</h3>
        <p className="text-xs text-gray-400 mb-3">Compute for students in {cls} by student ID</p>
        <div className="flex gap-2">
          <input value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="Enter student id" className="px-3.5 py-2 rounded-lg border border-gray-200 text-sm max-w-xs flex-1" />
          <Button onClick={loadStudentMode}>Continue</Button>
        </div>
      </Card>

      {/* ---- Subject-wide bulk grid ---- */}
      {subjectMode && (
        <Card noPad className="p-5 mb-6">
          <h3 className="font-bold text-gray-800 mb-1">{subject}</h3>
          <p className="text-xs text-gray-400 mb-4">{cls}</p>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-xs text-gray-400 uppercase border-b border-gray-100">
                  <th className="py-2">ID</th><th>Student</th><th>HA</th><th>CA1</th><th>CA2</th><th>EXAM</th><th>TOTAL</th><th></th>
                </tr>
              </thead>
              <tbody>
                {cfg.students.map((s) => {
                  const row = subjectScores[s.id];
                  const total = computeTotal(row, cfg.maxScores);
                  return (
                    <tr key={s.id} className="border-b border-gray-50">
                      <td className="py-2 text-gray-400 text-xs">{s.id}</td>
                      <td className="py-2 text-gray-700 font-medium">{s.first} {s.last}</td>
                      <td className="py-2"><ScoreInput value={row.ha} max={cfg.maxScores.ha} onChange={(v) => updateSubjectScore(s.id, 'ha', v)} placeholder="HA" /></td>
                      <td className="py-2"><ScoreInput value={row.ca1} max={cfg.maxScores.ca1} onChange={(v) => updateSubjectScore(s.id, 'ca1', v)} placeholder="CA1" /></td>
                      <td className="py-2"><ScoreInput value={row.ca2} max={cfg.maxScores.ca2} onChange={(v) => updateSubjectScore(s.id, 'ca2', v)} placeholder="CA2" /></td>
                      <td className="py-2"><ScoreInput value={row.exam} max={cfg.maxScores.exam} onChange={(v) => updateSubjectScore(s.id, 'exam', v)} placeholder="EXAM" /></td>
                      <td className="py-2 font-bold text-gray-800">{total ?? '-'}</td>
                      <td className="py-2"><button onClick={() => toast(`Saved ${s.first} ${s.last}'s ${subject} score.`, 'success')} className="text-xs font-semibold text-white bg-green px-3 py-1.5 rounded-lg"><i className="fas fa-save mr-1"></i>Save</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Button className="mt-4" icon="save" onClick={() => toast(`${subject} scores saved for all students in ${cls}.`, 'success', 'Saved')}>Save All</Button>
        </Card>
      )}

      {/* ---- Full student entry: cognitive ---- */}
      {studentMode && (
        <>
          <Card noPad className="p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <input type="checkbox" checked={checkedSubjects.size === cfg.subjects.length} onChange={() => setCheckedSubjects(checkedSubjects.size === cfg.subjects.length ? new Set() : new Set(cfg.subjects))} className="w-4 h-4 accent-green" />
              <span className="text-sm font-bold text-gray-700">Check all — Cognitive Skills ({studentId})</span>
            </div>
            <div className="space-y-3">
              {cfg.subjects.map((subj) => {
                const row = cogScores[subj] || {};
                const total = computeTotal(row, cfg.maxScores);
                return (
                  <div key={subj} className="border border-gray-100 rounded-lg p-3">
                    <label className="flex items-center gap-2.5 mb-2.5 cursor-pointer">
                      <input type="checkbox" checked={checkedSubjects.has(subj)} onChange={() => toggleSet(setCheckedSubjects, subj)} className="w-4 h-4 accent-green" />
                      <span className="text-sm font-semibold text-gray-700">{subj}</span>
                    </label>
                    <div className="grid grid-cols-6 gap-2 items-center text-xs text-gray-400 uppercase font-semibold mb-1 pl-6">
                      <span>HA</span><span>CA1</span><span>CA2</span><span>EXAM</span><span>TOTAL</span><span>SAVE</span>
                    </div>
                    <div className="grid grid-cols-6 gap-2 items-center pl-6">
                      <ScoreInput value={row.ha} max={cfg.maxScores.ha} onChange={(v) => updateCog(subj, 'ha', v)} />
                      <ScoreInput value={row.ca1} max={cfg.maxScores.ca1} onChange={(v) => updateCog(subj, 'ca1', v)} />
                      <ScoreInput value={row.ca2} max={cfg.maxScores.ca2} onChange={(v) => updateCog(subj, 'ca2', v)} />
                      <ScoreInput value={row.exam} max={cfg.maxScores.exam} onChange={(v) => updateCog(subj, 'exam', v)} />
                      <span className="font-bold text-gray-800">{total ?? '-'}</span>
                      <button onClick={() => toast(`Saved ${subj}.`, 'success')} className="text-xs font-semibold text-white bg-green px-2.5 py-1.5 rounded-md w-fit"><i className="fas fa-save"></i></button>
                    </div>
                  </div>
                );
              })}
            </div>
            <Button className="mt-4" icon="save" onClick={() => toast('Selected cognitive scores saved.', 'success', 'Saved')}>Save Selected</Button>
          </Card>

          {/* Affective */}
          <Card noPad className="p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <input type="checkbox" checked={checkedAffective.size === cfg.affective.length} onChange={() => setCheckedAffective(checkedAffective.size === cfg.affective.length ? new Set() : new Set(cfg.affective))} className="w-4 h-4 accent-green" />
              <span className="text-sm font-bold text-gray-700">Check all — Affective Skills ({studentId})</span>
            </div>
            <div className="space-y-2">
              {cfg.affective.map((skill) => (
                <div key={skill} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                  <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                    <input type="checkbox" checked={checkedAffective.has(skill)} onChange={() => toggleSet(setCheckedAffective, skill)} className="w-4 h-4 accent-green" />
                    {skill}
                  </label>
                  <select value={affective[skill] ?? 3} onChange={(e) => setAffective((a) => ({ ...a, [skill]: Number(e.target.value) }))} className="border border-gray-200 rounded-md px-2 py-1 text-sm">
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <Button className="mt-4" icon="save" onClick={() => toast('Selected affective scores saved.', 'success', 'Saved')}>Save Selected</Button>
          </Card>

          {/* Psychomotor */}
          <Card noPad className="p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <input type="checkbox" checked={checkedPsycho.size === cfg.psychomotor.length} onChange={() => setCheckedPsycho(checkedPsycho.size === cfg.psychomotor.length ? new Set() : new Set(cfg.psychomotor))} className="w-4 h-4 accent-green" />
              <span className="text-sm font-bold text-gray-700">Check all — Psychomotor Skills ({studentId})</span>
            </div>
            <div className="space-y-2">
              {cfg.psychomotor.map((skill) => (
                <div key={skill} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                  <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                    <input type="checkbox" checked={checkedPsycho.has(skill)} onChange={() => toggleSet(setCheckedPsycho, skill)} className="w-4 h-4 accent-green" />
                    {skill}
                  </label>
                  <select value={psycho[skill] ?? 3} onChange={(e) => setPsycho((p) => ({ ...p, [skill]: Number(e.target.value) }))} className="border border-gray-200 rounded-md px-2 py-1 text-sm">
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <Button className="mt-4" icon="save" onClick={() => toast('Selected psychomotor scores saved.', 'success', 'Saved')}>Save Selected</Button>
          </Card>

          {/* Attendance / Weight */}
          <Card>
            <h3 className="font-bold text-gray-800 mb-1">Attendance / Student Weight</h3>
            <p className="text-xs text-gray-400 mb-4">{studentId}</p>
            <p className="text-xs text-gray-400 mb-3">Attendance: number of days the student attended school in the term. Start/End weight: student's weight (kg) at the beginning/end of term. Numbers only.</p>
            <div className="grid grid-cols-3 gap-3 max-w-md mb-4">
              <input value={attendance.daysPresent} onChange={(e) => setAttendance((a) => ({ ...a, daysPresent: e.target.value }))} placeholder="Attendance" className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
              <input value={attendance.startWeight} onChange={(e) => setAttendance((a) => ({ ...a, startWeight: e.target.value }))} placeholder="Start weight (kg)" className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
              <input value={attendance.endWeight} onChange={(e) => setAttendance((a) => ({ ...a, endWeight: e.target.value }))} placeholder="End weight (kg)" className="px-3 py-2 rounded-lg border border-gray-200 text-sm" />
            </div>
            <Button icon="save" onClick={() => toast('Attendance & weight saved.', 'success', 'Saved')}>Save</Button>
          </Card>
        </>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Assign class for computation" size="sm">
        <p className="text-sm text-gray-500 mb-4">Select a class and click the <strong>Save</strong> button.</p>
        <Select value={pendingCls} onChange={(e) => setPendingCls(e.target.value)} className="mb-5">
          {visibleClassesForUser(user).map((c) => <option key={c}>{c}</option>)}
        </Select>
        <div className="flex gap-3">
          <Button icon="save" onClick={saveClassChange}>Save</Button>
          <Button variant="outline" icon="times" onClick={() => setModalOpen(false)}>Close</Button>
        </div>
      </Modal>
    </div>
  );
}
