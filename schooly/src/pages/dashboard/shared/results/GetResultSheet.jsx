import { useState } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import Button from '../../../../components/Button';
import { Select, Input } from '../../../../components/Field';
import { getResultConfig, visibleClassesForUser, computeTotal, gradeFor, ratingAverage, ordinal } from '../../../../data/resultConfig';
import { getSchoolById } from '../../../../data/db';
import { useAuth } from '../../../../context/AuthContext';

function RatingTable({ title, skills, ratings, average }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-gray-700 mb-2">{title}</h4>
      <table className="w-full text-xs border border-gray-200">
        <thead>
          <tr className="bg-gray-50">
            <th className="border border-gray-200 py-1.5 px-2 text-left">Skill</th>
            {[5, 4, 3, 2, 1].map((n) => <th key={n} className="border border-gray-200 py-1.5 px-1.5 w-6">{n}</th>)}
          </tr>
        </thead>
        <tbody>
          {skills.map((skill) => (
            <tr key={skill}>
              <td className="border border-gray-200 py-1 px-2 text-gray-600">{skill}</td>
              {[5, 4, 3, 2, 1].map((n) => (
                <td key={n} className="border border-gray-200 py-1 px-1.5 text-center">{ratings[skill] === n ? <i className="fas fa-check text-green text-[10px]"></i> : ''}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-1.5">Average: <strong>{average}</strong></p>
    </div>
  );
}

function ReportCard({ student, cfg, sd, term, session, classAvg, classCount }) {
  const scores = cfg.scores[student.id];
  const cognitiveRows = cfg.subjects.map((subj) => {
    const entry = scores?.cognitive[subj];
    const total = computeTotal(entry, cfg.maxScores);
    const { grade, remark } = gradeFor(total, cfg.grading);
    // position of this student for this subject among all students who have this subject scored
    const allTotals = cfg.students
      .map((s) => computeTotal(cfg.scores[s.id]?.cognitive[subj], cfg.maxScores))
      .filter((t) => t !== null)
      .sort((a, b) => b - a);
    const pos = total !== null ? allTotals.indexOf(total) + 1 : null;
    return { subj, entry, total, grade, remark, pos };
  });

  const scoredRows = cognitiveRows.filter((r) => r.total !== null);
  const totalScore = scoredRows.reduce((s, r) => s + r.total, 0);
  const avgScore = scoredRows.length ? totalScore / scoredRows.length : 0;
  const { grade: overallGrade } = gradeFor(avgScore, cfg.grading);

  const th = scores?.termHistory || {};
  const t1 = th['1st Term'] ?? null;
  const t2 = th['2nd Term'] ?? null;
  const t3 = avgScore;
  const cumTotal = [t1, t2, t3].filter((v) => v !== null).reduce((s, v) => s + v, 0);
  const cumAvg = [t1, t2, t3].filter((v) => v !== null).length ? cumTotal / [t1, t2, t3].filter((v) => v !== null).length : 0;

  return (
    <Card noPad className="a4-sheet p-6 mb-6 print:break-after-page">
      <div className="flex items-center gap-4 justify-center text-center mb-2">
        {cfg.sheetSettings.schoolLogo && (
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl flex-shrink-0" style={{ background: sd.settings.color }}>
            <i className={`fas fa-${sd.settings.logo}`}></i>
          </div>
        )}
        <div>
          <h2 className="text-lg font-extrabold text-gray-800">{sd.info.name.toUpperCase()}</h2>
          <p className="text-xs text-gray-500">{sd.info.address}</p>
        </div>
      </div>
      <p className="text-center text-sm font-bold text-gray-700">NURSERY TERMINAL ASSESSMENT REPORT</p>
      <p className="text-center text-xs text-gray-500 mb-4">{term.toUpperCase()} {session} ACADEMIC SESSION</p>

      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-600 mb-4 border-y border-gray-100 py-3">
        <p>PORTAL ID: <strong>{student.id}</strong></p>
        <p>ADMISSION NUMBER: <strong>—</strong></p>
        <p>NAME: <strong>{student.first} {student.last}</strong></p>
        <p>SEX: <strong>{student.gender}</strong> &nbsp; CLASS: <strong>{student.cls} {student.arm}</strong></p>
        <p>NO. OF TIMES SCHOOL OPENED: <strong>118</strong></p>
        <p>ATTENDANCE: <strong>{scores?.attendance?.daysPresent ?? '—'}</strong></p>
        <p>TERM ENDS: <strong>17/07/2026</strong></p>
        <p>NEXT TERM BEGINS: <strong>14/09/2026</strong></p>
        <p className="sm:col-span-2">NEXT TERM SCHOOL FEES: <strong>#17,000</strong></p>
      </div>

      <h4 className="text-sm font-bold text-gray-700 mb-2">SECTION A: COGNITIVE SKILLS</h4>
      <div className="overflow-x-auto mb-3">
        <table className="w-full text-xs border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="border border-gray-200 py-1.5 px-2">S/N</th>
              <th className="border border-gray-200 py-1.5 px-2 text-left">Subject</th>
              <th className="border border-gray-200 py-1.5 px-2">HA {cfg.maxScores.ha}</th>
              <th className="border border-gray-200 py-1.5 px-2">CA1 {cfg.maxScores.ca1}</th>
              <th className="border border-gray-200 py-1.5 px-2">CA2 {cfg.maxScores.ca2}</th>
              <th className="border border-gray-200 py-1.5 px-2">Exam {cfg.maxScores.exam}</th>
              <th className="border border-gray-200 py-1.5 px-2">Total</th>
              {cfg.sheetSettings.showPosition !== false && <th className="border border-gray-200 py-1.5 px-2">Pos</th>}
              {cfg.sheetSettings.showGrade !== false && <th className="border border-gray-200 py-1.5 px-2">Grade</th>}
              <th className="border border-gray-200 py-1.5 px-2">Remark</th>
            </tr>
          </thead>
          <tbody>
            {cognitiveRows.map((r, i) => (
              <tr key={r.subj}>
                <td className="border border-gray-200 py-1 px-2 text-center text-gray-400">{i + 1}</td>
                <td className="border border-gray-200 py-1 px-2 text-gray-700">{r.subj}</td>
                <td className="border border-gray-200 py-1 px-2 text-center">{r.entry?.ha ?? '-'}</td>
                <td className="border border-gray-200 py-1 px-2 text-center">{r.entry?.ca1 ?? '-'}</td>
                <td className="border border-gray-200 py-1 px-2 text-center">{r.entry?.ca2 ?? '-'}</td>
                <td className="border border-gray-200 py-1 px-2 text-center">{r.entry?.exam ?? '-'}</td>
                <td className="border border-gray-200 py-1 px-2 text-center font-bold">{r.total ?? '-'}</td>
                {cfg.sheetSettings.showPosition !== false && <td className="border border-gray-200 py-1 px-2 text-center">{r.pos ? ordinal(r.pos) : '-'}</td>}
                {cfg.sheetSettings.showGrade !== false && <td className="border border-gray-200 py-1 px-2 text-center font-bold">{r.grade}</td>}
                <td className="border border-gray-200 py-1 px-2 text-center">{r.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center mb-4">
        {[['No. of Subjects', scoredRows.length], ['Total Score', totalScore.toFixed(2)], ['Avg. Score', avgScore.toFixed(2)], ['Student Grade', overallGrade], ['No. of Students', classCount], ['Class Avg.', classAvg.toFixed(2)]].map(([l, v]) => (
          <div key={l} className="bg-gray-50 rounded-lg py-2 px-1">
            <div className="text-[10px] text-gray-400 uppercase">{l}</div>
            <div className="text-sm font-extrabold text-gray-800">{v}</div>
          </div>
        ))}
      </div>

      <div className="border border-gray-200 rounded-lg p-3 mb-4">
        <p className="text-xs font-bold text-gray-600 mb-2">CUMULATIVE PERCENTAGE AVERAGE (1st term; 2nd term; 3rd term)</p>
        <div className="flex flex-wrap gap-4 text-xs text-gray-600">
          <span>1st term: <strong>{t1 !== null ? t1.toFixed(2) : '-'}</strong></span>
          <span>2nd term: <strong>{t2 !== null ? t2.toFixed(2) : '-'}</strong></span>
          <span>3rd term: <strong>{t3.toFixed(2)}</strong></span>
          <span>Total: <strong>{cumTotal.toFixed(2)}</strong></span>
          <span>Cum. Average: <strong className="text-green">{cumAvg.toFixed(2)}</strong></span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mb-4">
        <div>
          <h4 className="text-sm font-bold text-gray-700 mb-2">Grading</h4>
          <table className="w-full text-xs border border-gray-200">
            <thead><tr className="bg-gray-50"><th className="border border-gray-200 py-1 px-2">Score</th><th className="border border-gray-200 py-1 px-2">Grade</th><th className="border border-gray-200 py-1 px-2">Remark</th></tr></thead>
            <tbody>
              {cfg.grading.map((g) => (
                <tr key={g.grade}>
                  <td className="border border-gray-200 py-1 px-2 text-center">{g.min}%-{g.max}%</td>
                  <td className="border border-gray-200 py-1 px-2 text-center font-bold">{g.grade}</td>
                  <td className="border border-gray-200 py-1 px-2 text-center">{g.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <RatingTable title="Section B: Psychomotor Skills" skills={cfg.psychomotor} ratings={scores?.psychomotor || {}} average={ratingAverage(scores?.psychomotor || {})} />
        <RatingTable title="Section C: Affective Skills" skills={cfg.affective} ratings={scores?.affective || {}} average={ratingAverage(scores?.affective || {})} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4 items-end pt-3 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-600 mb-2"><strong>Class Teacher's Remark:</strong> {scores?.remarks?.classTeacher || '—'}</p>
          <p className="text-xs text-gray-600"><strong>Headmaster's Remark:</strong> {scores?.remarks?.headmaster || '—'}</p>
        </div>
        <div className="flex justify-end">
          {cfg.sheetSettings.stampByTerm?.['3rd_term_2025_2026'] ? (
            <img src={cfg.sheetSettings.stampByTerm['3rd_term_2025_2026']} alt="stamp" className="w-16 h-16 object-contain opacity-80" />
          ) : (
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-[9px] text-gray-300 text-center">Sign / Stamp</div>
          )}
        </div>
      </div>

      <p className="text-[10px] text-gray-300 text-center mt-4">result generator — powered by Schooly</p>
    </Card>
  );
}

export default function GetResultSheet() {
  const { user } = useAuth();
  const sid = user?.schoolId || 'SCH001';
  const cfg = getResultConfig(sid);
  const sd = getSchoolById(sid);

  const classes = visibleClassesForUser(user);
  const [cls, setCls] = useState(classes[0]);
  const [arm, setArm] = useState('A');
  const [session, setSession] = useState('2025/2026');
  const [term, setTerm] = useState('3rd term');
  const [generated, setGenerated] = useState(false);
  const [q, setQ] = useState('');

  const scoredStudents = cfg.students.filter((s) => cfg.scores[s.id]);
  const classAvgAll = scoredStudents.length
    ? scoredStudents.reduce((sum, s) => {
        const rows = cfg.subjects.map((subj) => computeTotal(cfg.scores[s.id].cognitive[subj], cfg.maxScores)).filter((t) => t !== null);
        return sum + (rows.length ? rows.reduce((a, b) => a + b, 0) / rows.length : 0);
      }, 0) / scoredStudents.length
    : 0;

  const visibleStudents = cfg.students.filter((s) => (s.first + ' ' + s.last + ' ' + s.id).toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="no-print">
        <PageHeader title="Generate Student Result Sheet" subtitle="Select Class, Arm, Session & Term, then click Generate" />
      </div>
      <Card className="mb-6 no-print">
        <div className="grid sm:grid-cols-5 gap-3 items-end">
          <Select value={cls} onChange={(e) => setCls(e.target.value)}>{classes.map((c) => <option key={c}>{c}</option>)}</Select>
          <Select value={arm} onChange={(e) => setArm(e.target.value)}>{['A', 'B'].map((a) => <option key={a}>{a}</option>)}</Select>
          <Select value={session} onChange={(e) => setSession(e.target.value)}><option>2025/2026</option><option>2024/2025</option></Select>
          <Select value={term} onChange={(e) => setTerm(e.target.value)}><option>1st term</option><option>2nd term</option><option>3rd term</option></Select>
          <Button icon="magic" onClick={() => setGenerated(true)}>Generate</Button>
        </div>
        <div className="flex gap-3 mt-4">
          <Button variant="outline" icon="cog">Card Printing Settings 1</Button>
          <Button variant="outline" icon="cog">Card Printing Settings 2</Button>
        </div>
      </Card>

      {generated && (
        <>
          <div className="flex items-center justify-between mb-4 gap-3 flex-wrap no-print">
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search student..." className="max-w-xs" />
            <Button variant="outline" icon="print" onClick={() => window.print()}>Print All</Button>
          </div>
          <div className="print-area">
            {visibleStudents.map((s) => (
              <ReportCard key={s.id} student={s} cfg={cfg} sd={sd} term={term} session={session} classAvg={classAvgAll} classCount={cfg.students.length} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
