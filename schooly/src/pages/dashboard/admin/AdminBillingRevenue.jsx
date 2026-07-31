import Card from '../../../components/Card';
import PageHeader from '../../../components/PageHeader';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import { LineChart, BarChart } from '../../../components/Charts';
import { naira } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export function AdminBilling() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Subscription & Billing" subtitle="Manage your school's plan and payment history" />
      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="text-xs text-gray-400 uppercase font-semibold">Current Plan</div>
              <div className="text-xl font-extrabold text-gray-800 mt-1">School Management Pro</div>
            </div>
            <Badge color="green">Active — Termly Plan</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-gray-50 rounded-lg p-4"><div className="text-xs text-gray-400">Cost</div><div className="text-lg font-bold text-green mt-1">{naira(50000)}</div><div className="text-[11px] text-gray-400 mt-0.5">per term (5 months)</div></div>
            <div className="bg-gray-50 rounded-lg p-4"><div className="text-xs text-gray-400">Next Billing Date</div><div className="text-lg font-bold text-gray-800 mt-1">Feb 15, 2026</div></div>
          </div>
          <Button icon="crown" onClick={() => toast('Redirecting to upgrade...', 'success')}>Upgrade Plan</Button>
        </Card>
        <Card title="Payment Method">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-11 h-11 rounded-lg bg-cyan-light text-cyan flex items-center justify-center text-lg"><i className="fas fa-university"></i></div>
            <div><div className="text-sm font-bold text-gray-800">Bank Transfer</div><div className="text-xs text-gray-400">Default method</div></div>
          </div>
          <Button variant="outline" className="w-full justify-center" icon="edit">Change Method</Button>
        </Card>
      </div>
      <Card title="Billing History" className="mt-5">
        {[['Jan 2026', '₦50,000', 'Paid'], ['Dec 2025', '₦50,000', 'Paid'], ['Nov 2025', '₦50,000', 'Paid']].map(([m, amt, status]) => (
          <div key={m} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0 text-sm">
            <span className="text-gray-700 font-medium">{m}</span>
            <span className="text-gray-500">{amt}</span>
            <Badge color="green">{status}</Badge>
          </div>
        ))}
      </Card>
    </div>
  );
}

export function AdminRevenue() {
  return (
    <div>
      <PageHeader title="Revenue Dashboard" subtitle="School fee revenue trends" />
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">This Term</div><div className="text-2xl font-bold text-green mt-1">₦8.5M</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Outstanding</div><div className="text-2xl font-bold text-red mt-1">₦1.2M</div></Card>
        <Card><div className="text-xs text-gray-400 uppercase font-semibold">Collection Rate</div><div className="text-2xl font-bold text-blue mt-1">87%</div></Card>
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Revenue Trend"><LineChart labels={['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']} data={[6.2, 6.8, 7.1, 7.6, 8.0, 8.5]} label="Revenue (₦M)" color="#7c3aed" /></Card>
        <Card title="Revenue by Class"><BarChart labels={['SS3', 'SS2', 'SS1', 'JSS3', 'JSS2']} datasets={[{ label: '₦M', data: [2.1, 1.9, 1.7, 1.5, 1.3], backgroundColor: '#008753', borderRadius: 6 }]} /></Card>
      </div>
    </div>
  );
}
