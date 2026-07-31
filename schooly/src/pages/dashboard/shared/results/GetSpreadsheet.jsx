import { useState, Fragment } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import Button from '../../../../components/Button';
import { Select } from '../../../../components/Field';
import { getResultConfig, visibleClassesForUser, computeTotal } from '../../../../data/resultConfig';
import { useAuth } from '../../../../context/AuthContext';

export default function GetSpreadsheet() {
  const { user } = useAuth();
  const sid = user?.schoolId || 'SCH001';
  const cfg = getResultConfig(sid);

  const classes = visibleClassesForUser(user);
  const [cls, setCls] = useState(classes[0]);
  const [arm, setArm] = useState('A');
  const [session, setSession] = useState('2025/2026');
  const [term, setTerm] = useState('3rd term');
  const [generated, setGenerated] = useState(false);

  const rows = cfg.students.map((s) => {
    const scores = cfg.scores[s.id];
    let cum = 0, count = 0;
    const cells = cfg.subjects.map((subj) => {
      const entry = scores?.cognitive[subj];
      const total = computeTotal(entry, cfg.maxScores);
      if (total !== null) { cum += total; count++; }
      return { entry, total };
    });
    const avg = count ? cum / count : 0;
    return { student: s, cells, cum, avg, hasData: !!scores };
  });

  const ranked = [...rows].filter((r) => r.hasData).sort((a, b) => b.cum - a.cum);
  const rankMap = new Map(ranked.map((r, i) => [r.student.id, i + 1]));
  const ordinal = (n) => { const s = ['th', 'st', 'nd', 'rd']; const v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };

  return (
    <div>
      <PageHeader title="Generate Spreadsheet" subtitle="Select Class, Arm, Session & Term, then click Generate" />
      <Card className="mb-6">
        <div className="grid sm:grid-cols-5 gap-3 items-end">
          <Select value={cls} onChange={(e) => setCls(e.target.value)}>{classes.map((c) => <option key={c}>{c}</option>)}</Select>
          <Select value={arm} onChange={(e) => setArm(e.target.value)}>{['A', 'B'].map((a) => <option key={a}>{a}</option>)}</Select>
          <Select value={session} onChange={(e) => setSession(e.target.value)}><option>2025/2026</option><option>2024/2025</option></Select>
          <Select value={term} onChange={(e) => setTerm(e.target.value)}><option>1st term</option><option>2nd term</option><option>3rd term</option></Select>
          <Button icon="magic" onClick={() => setGenerated(true)}>Generate</Button>
        </div>
      </Card>

      {generated && (
        <Card noPad className="p-5">
          <div className="flex justify-end mb-3"><Button variant="outline" icon="download" onClick={() => window.print()}>Export / Print</Button></div>
          <div className="overflow-x-auto">
            <table className="text-xs border-collapse min-w-[1400px]">
              <thead>
                <tr>
                  <th rowSpan={2} className="border border-gray-200 bg-gray-50 px-2 py-2">S/N</th>
                  <th rowSpan={2} className="border border-gray-200 bg-gray-50 px-2 py-2">Name</th>
                  {cfg.subjects.map((s) => <th key={s} colSpan={4} className="border border-gray-200 bg-gray-50 px-2 py-1.5">{s}</th>)}
                  <th rowSpan={2} className="border border-gray-200 bg-gray-50 px-2 py-2">Cum.</th>
                  <th rowSpan={2} className="border border-gray-200 bg-gray-50 px-2 py-2">Avg.</th>
                  <th rowSpan={2} className="border border-gray-200 bg-gray-50 px-2 py-2">Rank</th>
                  <th rowSpan={2} className="border border-gray-200 bg-gray-50 px-2 py-2">Stud. ID</th>
                </tr>
                <tr>
                  {cfg.subjects.map((s) => (
                    <Fragment key={s}>
                      <th className="border border-gray-200 px-1.5 py-1 font-normal">HA</th>
                      <th className="border border-gray-200 px-1.5 py-1 font-normal">CA1</th>
                      <th className="border border-gray-200 px-1.5 py-1 font-normal">CA2</th>
                      <th className="border border-gray-200 px-1.5 py-1 font-normal">Tot</th>
                    </Fragment>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.student.id} className="hover:bg-gray-50">
                    <td className="border border-gray-200 px-2 py-1.5 text-center text-gray-400">{i + 1}</td>
                    <td className="border border-gray-200 px-2 py-1.5 text-gray-700 whitespace-nowrap">{r.student.first} {r.student.last}</td>
                    {r.cells.map((c, ci) => (
                      <Fragment key={ci}>
                        <td className="border border-gray-200 px-1.5 py-1.5 text-center text-gray-500">{c.entry?.ha ?? '-'}</td>
                        <td className="border border-gray-200 px-1.5 py-1.5 text-center text-gray-500">{c.entry?.ca1 ?? '-'}</td>
                        <td className="border border-gray-200 px-1.5 py-1.5 text-center text-gray-500">{c.entry?.ca2 ?? '-'}</td>
                        <td className="border border-gray-200 px-1.5 py-1.5 text-center font-semibold text-gray-700">{c.total ?? '-'}</td>
                      </Fragment>
                    ))}
                    <td className="border border-gray-200 px-2 py-1.5 text-center font-bold text-gray-800">{r.hasData ? r.cum.toFixed(2) : '0.00'}</td>
                    <td className="border border-gray-200 px-2 py-1.5 text-center font-bold text-green">{r.hasData ? r.avg.toFixed(2) : '0.00'}</td>
                    <td className="border border-gray-200 px-2 py-1.5 text-center text-gray-500">{rankMap.has(r.student.id) ? ordinal(rankMap.get(r.student.id)) : '-'}</td>
                    <td className="border border-gray-200 px-2 py-1.5 text-center text-gray-400">{r.student.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
