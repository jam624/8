import { useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import StatCard from '../../../components/StatCard';
import Badge from '../../../components/Badge';
import { LineChart, DoughnutChart } from '../../../components/Charts';
import { getAllSchoolsForPlatform, MONTHLY_REVENUE, REVENUE_MONTHS, naira } from '../../../data/db';

const QUICK_ACTIONS = [
  ['school', 'All Schools', 'platform/schools', '#7c3aed'],
  ['user-plus', 'Add School', 'platform/schools-add', '#008753'],
  ['chart-line', 'Revenue', 'platform/revenue', '#2563eb'],
  ['bell', 'Overdue Alert', 'platform/schools-overdue', '#dc2626'],
  ['globe', 'Website', 'platform/website', '#d97706'],
  ['tags', 'Pricing', 'platform/pricing', '#0891b2'],
  ['headset', 'Support', 'platform/support', '#7c3aed'],
  ['cogs', 'Config', 'platform/config', '#64748b'],
];

export default function PlatformDash() {
  const navigate = useNavigate();
  const schools = getAllSchoolsForPlatform();
  const active = schools.filter((s) => s.status === 'active').length;
  const trial = schools.filter((s) => s.status === 'trial').length;
  const expired = schools.filter((s) => s.status === 'expired').length;
  const pending = schools.filter((s) => s.status === 'pending').length;
  const monthlyRev = active * 50000;

  return (
    <div>
      <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-5 md:p-6 flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-ink dark:text-slate-100">Platform Admin Dashboard</h2>
          <p className="text-sm text-ink-faint dark:text-slate-400 mt-1">Full system overview — {new Date().toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <div className="flex gap-2 mt-3 flex-wrap">
            <button onClick={() => navigate('/platform/schools-add')} className="border border-gray-200 text-ink-soft text-xs font-medium px-3 py-1.5 rounded-md hover:bg-gray-50"><i className="fas fa-plus mr-1.5"></i>Add School</button>
            <button onClick={() => navigate('/platform/revenue')} className="border border-gray-200 text-ink-soft text-xs font-medium px-3 py-1.5 rounded-md hover:bg-gray-50"><i className="fas fa-chart-line mr-1.5"></i>Revenue Report</button>
          </div>
        </div>
        <div className="w-11 h-11 rounded-lg bg-purple-light text-purple flex items-center justify-center text-lg flex-shrink-0"><i className="fas fa-user-shield"></i></div>
      </div>

      <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <StatCard icon="school" label="Total Schools" value={schools.length} trend="+3 this month" color="purple" />
        <StatCard icon="check-circle" label="Active" value={active} trend="Paying" color="green" />
        <StatCard icon="clock" label="Trial" value={trial} trend="Converting" color="blue" />
        <StatCard icon="times-circle" label="Expired" value={expired} trend="Needs renewal" color="red" />
        <StatCard icon="hourglass-half" label="Pending" value={pending} trend="Awaiting" color="amber" />
        <StatCard icon="coins" label="Monthly Rev." value={`₦${(monthlyRev / 1000).toFixed(0)}k`} trend="+12%" color="green" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card title="Monthly Revenue Growth" className="lg:col-span-2"><LineChart labels={REVENUE_MONTHS} data={MONTHLY_REVENUE} color="#7c3aed" height={250} /></Card>
        <Card title="School Status"><DoughnutChart labels={['Active', 'Trial', 'Expired', 'Pending']} data={[active, trial, expired, pending]} colors={['#008753', '#2563eb', '#dc2626', '#d97706']} height={250} /></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <Card title="Overdue & Expiring Soon" action={<button onClick={() => navigate('/platform/schools-overdue')} className="text-xs font-semibold text-green">View All</button>}>
          <div className="space-y-1">
            {schools.filter((s) => s.status === 'expired' || s.status === 'trial').slice(0, 5).map((s) => (
              <div key={s.id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${s.status === 'expired' ? 'bg-red-light text-red' : 'bg-blue-light text-blue'}`}>
                  <i className={`fas fa-${s.status === 'expired' ? 'times-circle' : 'clock'}`}></i>
                </div>
                <div className="flex-1 min-w-0"><div className="text-sm font-bold text-gray-800 truncate">{s.name}</div><div className="text-xs text-gray-400">{s.city} • {s.renewDate}</div></div>
                <Badge color={s.status === 'expired' ? 'red' : 'blue'}>{s.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Recent Registrations" action={<button onClick={() => navigate('/platform/schools')} className="text-xs font-semibold text-green">View All</button>}>
          <div className="space-y-1">
            {schools.slice().reverse().slice(0, 5).map((s) => (
              <div key={s.id} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 font-black" style={{ background: s.color + '22', color: s.color }}>{s.name.charAt(0)}</div>
                <div className="flex-1 min-w-0"><div className="text-sm font-bold text-gray-800 truncate">{s.name}</div><div className="text-xs text-gray-400">{s.city} • Registered {s.regDate}</div></div>
                <Badge color={s.status === 'active' ? 'green' : s.status === 'trial' ? 'blue' : s.status === 'expired' ? 'red' : 'amber'}>{s.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Quick Actions">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {QUICK_ACTIONS.map(([icon, label, route, color]) => (
            <div key={label} onClick={() => navigate('/' + route)} className="flex flex-col items-center gap-2 py-4 px-3 border border-gray-100 rounded-lg cursor-pointer hover:bg-gray-50 transition text-center">
              <i className={`fas fa-${icon} text-xl`} style={{ color }}></i>
              <span className="text-xs font-bold text-gray-700">{label}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
