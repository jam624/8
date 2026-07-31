import { useNavigate } from 'react-router-dom';
import Card from '../../../components/Card';
import StatCard from '../../../components/StatCard';
import { LineChart, DoughnutChart, BarChart } from '../../../components/Charts';
import { DB } from '../../../data/db';

export default function AdminDash() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="bg-blue-light border border-blue/10 rounded-lg px-4 py-3 flex items-center justify-between gap-4 mb-5 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-white flex items-center justify-center text-blue flex-shrink-0"><i className="fas fa-clock"></i></div>
          <div><div className="font-semibold text-sm text-ink">Termly Plan Active</div><div className="text-xs text-ink-faint">Your subscription renews in 5 months.</div></div>
        </div>
        <button onClick={() => navigate('/admin/billing')} className="bg-blue text-white font-semibold text-sm px-4 py-2 rounded-md hover:opacity-90"><i className="fas fa-crown mr-1.5"></i>Upgrade Now</button>
      </div>

      <div className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg p-5 md:p-6 flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-ink dark:text-slate-100">Super Admin Dashboard</h2>
          <p className="text-sm text-ink-faint dark:text-slate-400 mt-1">Complete system overview — {new Date().toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="w-11 h-11 rounded-lg bg-blue-light text-blue flex items-center justify-center text-lg flex-shrink-0"><i className="fas fa-user-shield"></i></div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard icon="user-graduate" label="Total Students" value={1245} trend="+3.2%" color="green" />
        <StatCard icon="chalkboard-teacher" label="Total Staff" value={86} trend="+2" color="blue" />
        <StatCard icon="chalkboard" label="Total Classes" value={32} trend="Active" color="amber" />
        <StatCard icon="wallet" label="Total Revenue" value="₦8.5M" trend="+12%" color="purple" />
        <StatCard icon="calendar-check" label="Attendance Rate" value={95.6} suffix="%" trend="+0.8%" color="blue" />
        <StatCard icon="users" label="Active Users" value={342} trend="Online now" color="green" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card title="Student Analytics"><LineChart labels={['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']} data={[1180, 1195, 1205, 1218, 1230, 1245]} height={210} /></Card>
        <Card title="Revenue Analytics"><BarChart labels={['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']} datasets={[{ label: 'Revenue (₦M)', data: [6.2, 6.8, 7.1, 7.6, 8.0, 8.5], backgroundColor: '#7c3aed', borderRadius: 6 }]} height={210} /></Card>
        <Card title="Attendance Analytics"><DoughnutChart labels={['Present', 'Absent', 'Late']} data={[956, 34, 20]} colors={['#008753', '#dc2626', '#d97706']} height={210} /></Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        <Card title="System Activities">
          <div className="space-y-3.5">
            {DB.activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${a.ico === 'green' ? 'bg-green-light text-green' : a.ico === 'blue' ? 'bg-blue-light text-blue' : a.ico === 'amber' ? 'bg-amber-light text-amber' : 'bg-purple-light text-purple'}`}>
                  <i className={`fas fa-${a.icon}`}></i>
                </div>
                <div><p className="text-sm text-gray-700">{a.txt}</p><span className="text-xs text-gray-400">{a.time}</span></div>
              </div>
            ))}
          </div>
        </Card>
        <Card title="System Health">
          {[['Server Status', '● Operational', 'green'], ['Database', '● Healthy', 'green'], ['Storage Used', '68% of 100GB'], ['Last Backup', 'Today, 03:00 AM'], ['Active Sessions', '342 users online'], ['API Uptime', '99.9% (30 days)']].map(([l, v, badge]) => (
            <div key={l} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0 text-sm">
              <span className="text-gray-400">{l}</span>
              {badge ? <span className="text-green font-semibold text-xs bg-green-light px-2.5 py-1 rounded-full">{v}</span> : <span className="font-semibold text-gray-700">{v}</span>}
            </div>
          ))}
        </Card>
      </div>

      <Card title="Subscription Summary" action={<button onClick={() => navigate('/admin/billing')} className="text-xs font-semibold text-green">View Billing →</button>}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[['Plan', 'School Mgmt Pro'], ['Status', 'Active'], ['Renews', 'in 5 months'], ['Cost / Term', '₦50,000']].map(([l, v]) => (
            <div key={l} className="text-center bg-gray-50 rounded-lg p-4">
              <div className="text-[11px] text-gray-400 uppercase tracking-wide mb-1.5">{l}</div>
              <div className={`font-extrabold text-sm ${l === 'Cost / Term' ? 'text-green' : 'text-gray-800'}`}>{v}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
