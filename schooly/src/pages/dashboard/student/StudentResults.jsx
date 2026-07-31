import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import { BarChart } from '../../../components/Charts';
import { DB, gpa, gradeColor } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export default function StudentResults() {
  const toast = useToast();
  const rs = DB.results.STU001 || [];
  const avg = rs.length ? (rs.reduce((s, r) => s + r.total, 0) / rs.length).toFixed(1) : 0;
  const hi = rs.length ? Math.max(...rs.map((r) => r.total)) : 0;
  const lo = rs.length ? Math.min(...rs.map((r) => r.total)) : 0;
  const teacherComment = avg >= 80 ? 'Excellent performance. Keep it up.' : avg >= 70 ? 'Very good work. Maintain consistency.' : avg >= 60 ? 'Good effort. More focus needed in weak areas.' : 'More effort is required next term.';

  return (
    <div>
      <PageHeader
        title="My Result Sheet"
        action={<><Button variant="ghost" icon="print" onClick={() => window.print()}>Print</Button><Button icon="download" onClick={() => toast('PDF report card generating...', 'success')}>Download Report Card</Button></>}
      />

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-green to-green-dark text-white rounded-lg p-8 flex justify-between items-start gap-5 flex-wrap">
          <div>
            <h4 className="text-xs opacity-80 uppercase tracking-wide font-semibold mb-2">Current Term GPA</h4>
            <h2 className="text-6xl font-black leading-none mb-3">{gpa(rs)}</h2>
            <div className="flex gap-2 flex-wrap mb-2">
              <span className="bg-white/20 text-xs px-3 py-1 rounded-full font-semibold">First Term 2025/2026</span>
              <span className="bg-white/20 text-xs px-3 py-1 rounded-full font-semibold">Class Rank: 3 / 42</span>
            </div>
            <p className="text-sm opacity-95"><i className="fas fa-chart-line mr-1.5"></i>Top 5% of your class</p>
          </div>
          <div className="text-right min-w-[140px]">
            <div className="text-5xl opacity-25 mb-1.5"><i className="fas fa-trophy"></i></div>
            <div className="text-xs opacity-85">Overall Standing</div>
            <div className="text-2xl font-extrabold">Excellent</div>
          </div>
        </div>
        <Card>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div><div className="text-xl font-extrabold text-gray-800">{avg}</div><div className="text-[11px] text-gray-400">Average</div></div>
            <div><div className="text-xl font-extrabold text-green">{hi}</div><div className="text-[11px] text-gray-400">Highest</div></div>
            <div><div className="text-xl font-extrabold text-red">{lo}</div><div className="text-[11px] text-gray-400">Lowest</div></div>
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <Card title="Subject Scores" noPad className="p-5">
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-sm">
              <thead><tr className="text-left text-xs text-gray-400 uppercase"><th className="py-2">Subject</th><th>CA</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr></thead>
              <tbody>
                {rs.map((r) => (
                  <tr key={r.sub} className="border-t border-gray-50">
                    <td className="py-2.5 font-medium text-gray-700">{r.sub}</td><td>{r.ca}</td><td>{r.exam}</td><td className="font-bold">{r.total}</td>
                    <td><Badge color={gradeColor(r.grade)}>{r.grade}</Badge></td><td className="text-gray-500 text-xs">{r.remark}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card title="Performance Chart">
          <BarChart
            labels={rs.map((r) => r.sub.slice(0, 10))}
            datasets={[{ label: 'Score', data: rs.map((r) => r.total), backgroundColor: rs.map((r) => (r.total >= 70 ? '#008753' : r.total >= 50 ? '#d97706' : '#dc2626')), borderRadius: 6 }]}
            height={280}
          />
        </Card>
      </div>

      <Card title="Class Teacher's Comment">
        <p className="text-sm text-gray-600 italic">"{teacherComment}"</p>
      </Card>
    </div>
  );
}
