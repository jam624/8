import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import StatCard from '../../../components/StatCard';
import { LineChart, BarChart } from '../../../components/Charts';
import { getAllSchoolsForPlatform, MONTHLY_REVENUE, REVENUE_MONTHS, naira } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export function PlatformRevenue() {
  const active = getAllSchoolsForPlatform().filter((s) => s.status === 'active');
  const mrr = active.length * 50000;
  return (
    <div>
      <PageHeader title="Revenue Dashboard" subtitle="Platform-wide revenue analytics" />
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <StatCard icon="coins" label="MRR" value={`₦${(mrr / 1000).toFixed(0)}k`} trend="+12%" color="green" />
        <StatCard icon="chart-line" label="Annual Run Rate" value={`₦${((mrr * 12) / 1000000).toFixed(1)}M`} color="purple" />
        <StatCard icon="users" label="Paying Schools" value={active.length} color="blue" />
        <StatCard icon="percentage" label="Churn Rate" value="2.1%" color="red" />
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Revenue Growth"><LineChart labels={REVENUE_MONTHS} data={MONTHLY_REVENUE} color="#7c3aed" /></Card>
        <Card title="Revenue by Plan"><BarChart labels={['Pro', 'Basic', 'Enterprise']} datasets={[{ label: 'Schools', data: [active.length, 2, 1], backgroundColor: '#7c3aed', borderRadius: 6 }]} /></Card>
      </div>
    </div>
  );
}

export function PlatformPayments() {
  const toast = useToast();
  const rows = getAllSchoolsForPlatform().filter((s) => s.amount > 0).map((s, i) => ({ ...s, ref: `TXN-2026-${1000 + i}`, date: `Jan ${10 + i}, 2026` }));
  return (
    <div>
      <PageHeader title="All Payments" action={<Button variant="outline" icon="download" onClick={() => toast('Exporting...', 'success')}>Export</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'ref', label: 'Ref', render: (r) => <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded">{r.ref}</span> },
            { key: 'name', label: 'School' },
            { key: 'amount', label: 'Amount', render: (r) => <span className="font-bold text-green">{naira(r.amount)}</span> },
            { key: 'method', label: 'Method', render: () => 'Paystack' },
            { key: 'date', label: 'Date' },
            { key: 'status', label: 'Status', render: () => <Badge color="green">Successful</Badge> },
          ]}
          rows={rows}
          searchKeys={['name', 'ref']}
        />
      </Card>
    </div>
  );
}

export function PlatformInvoices() {
  const toast = useToast();
  const rows = getAllSchoolsForPlatform().map((s, i) => ({ ...s, inv: `INV-2026-${100 + i}` }));
  return (
    <div>
      <PageHeader title="Invoices" action={<Button icon="plus" onClick={() => toast('Invoice created.', 'success')}>Create Invoice</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'inv', label: 'Invoice #', render: (r) => <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded">{r.inv}</span> },
            { key: 'name', label: 'School' },
            { key: 'amount', label: 'Amount', render: () => naira(50000) },
            { key: 'renewDate', label: 'Due Date' },
            { key: 'status', label: 'Status', render: (r) => <Badge color={r.status === 'active' ? 'green' : r.status === 'trial' ? 'blue' : 'red'}>{r.status === 'active' ? 'Paid' : 'Pending'}</Badge> },
            { key: 'actions', label: '', render: () => <button onClick={() => toast('Invoice downloaded.', 'success')} className="text-green text-xs font-semibold"><i className="fas fa-download mr-1"></i>Download</button> },
          ]}
          rows={rows}
          searchKeys={['name', 'inv']}
        />
      </Card>
    </div>
  );
}

export function PlatformSubscriptions() {
  const active = getAllSchoolsForPlatform().filter((s) => s.status === 'active').length;
  const trial = getAllSchoolsForPlatform().filter((s) => s.status === 'trial').length;
  const expired = getAllSchoolsForPlatform().filter((s) => s.status === 'expired').length;
  return (
    <div>
      <PageHeader title="All Subscriptions" />
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <StatCard icon="check-circle" label="Active" value={active} color="green" />
        <StatCard icon="clock" label="Trial" value={trial} color="blue" />
        <StatCard icon="times-circle" label="Expired" value={expired} color="red" />
        <StatCard icon="coins" label="MRR" value={`₦${((active * 50000) / 1000).toFixed(0)}k`} color="green" />
      </div>
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'School', render: (r) => <div><div className="font-semibold text-gray-800">{r.name}</div><div className="text-xs text-gray-400">{r.city}</div></div> },
            { key: 'plan', label: 'Plan' },
            { key: 'regDate', label: 'Started' },
            { key: 'renewDate', label: 'Renews' },
            { key: 'amount', label: 'MRR', render: (r) => <span className="font-bold text-green">{r.amount > 0 ? naira(r.amount) : '—'}</span> },
            { key: 'status', label: 'Status', render: (r) => <Badge color={r.status === 'active' ? 'green' : r.status === 'trial' ? 'blue' : 'red'}>{r.status}</Badge> },
          ]}
          rows={getAllSchoolsForPlatform()}
          searchKeys={['name', 'city']}
        />
      </Card>
    </div>
  );
}
