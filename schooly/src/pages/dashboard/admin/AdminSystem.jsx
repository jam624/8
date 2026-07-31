import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import { DB } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

const LOG_ICON = { login: 'sign-in-alt', logout: 'sign-out-alt', update: 'edit', warning: 'exclamation-triangle' };
const LOG_COLOR = { login: 'bg-green-light text-green', logout: 'bg-gray-100 text-gray-500', update: 'bg-blue-light text-blue', warning: 'bg-amber-light text-amber' };

export function SecurityLogs() {
  return (
    <div>
      <PageHeader title="Security Logs" action={<Button variant="ghost" icon="print" onClick={() => window.print()}>Print</Button>} />
      <Card>
        <div className="space-y-3.5">
          {DB.logs.map((l, i) => (
            <div key={i} className="flex items-center gap-3.5">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${LOG_COLOR[l.type]}`}><i className={`fas fa-${LOG_ICON[l.type]}`}></i></div>
              <div><p className="text-sm text-gray-700">{l.txt}</p><span className="text-xs text-gray-400 font-mono">{l.time}</span></div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

const SYS_LOGS = [
  ['2026-01-15 08:30:00', 'INFO', 'blue', 'System', 'Application startup completed successfully'],
  ['2026-01-15 08:31:15', 'SUCCESS', 'green', 'Database', 'PostgreSQL connection established — pool size: 10'],
  ['2026-01-15 09:12:44', 'WARN', 'amber', 'Memory', 'Memory usage at 78% — consider optimizing queries'],
  ['2026-01-15 10:05:12', 'INFO', 'blue', 'Backup', 'Scheduled database backup completed successfully'],
  ['2026-01-15 11:30:22', 'ERROR', 'red', 'Email', 'SMTP connection timeout — retrying in 60 seconds'],
  ['2026-01-15 11:31:30', 'SUCCESS', 'green', 'Email', 'SMTP reconnection successful — email queue processing'],
];

export function SystemLogs() {
  return (
    <div>
      <PageHeader title="System Logs" />
      <Card noPad className="p-5 overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead><tr className="text-left text-xs text-gray-400 uppercase border-b border-gray-100"><th className="py-2.5">Timestamp</th><th>Level</th><th>Module</th><th>Message</th></tr></thead>
          <tbody>
            {SYS_LOGS.map(([ts, level, color, mod, msg], i) => (
              <tr key={i} className="border-b border-gray-50">
                <td className="py-2.5 font-mono text-xs text-gray-500">{ts}</td>
                <td><Badge color={color}>{level}</Badge></td>
                <td className="text-gray-700">{mod}</td>
                <td className="text-gray-500">{msg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Toggle({ defaultChecked }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green transition relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:rounded-full after:transition peer-checked:after:translate-x-5"></div>
    </label>
  );
}

export function SystemConfig() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="System Configuration" />
      <Card title="Advanced Configuration" className="max-w-2xl">
        <div className="grid sm:grid-cols-2 gap-4 mb-2">
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Max File Upload Size</label><select className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm"><option>5 MB</option><option defaultValue>10 MB</option><option>25 MB</option></select></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Session Timeout</label><select className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm"><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Results Per Page</label><select className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm"><option>10</option><option>25</option><option>50</option></select></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1.5">Date Format</label><select className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option></select></div>
        </div>
        <div className="my-5 py-2 border-t border-gray-100">
          {[['Enable API Access', true], ['Debug Mode', false], ['Auto Backup (Daily)', true]].map(([l, d]) => (
            <div key={l} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0"><span className="text-sm text-gray-700">{l}</span><Toggle defaultChecked={d} /></div>
          ))}
        </div>
        <Button icon="save" onClick={() => toast('Configuration saved!', 'success')}>Save Configuration</Button>
      </Card>
    </div>
  );
}
