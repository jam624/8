import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import { DoughnutChart } from '../../../components/Charts';
import { DB, naira, statusColor } from '../../../data/db';
import { useToast } from '../../../context/ToastContext';

export default function StudentFees() {
  const toast = useToast();
  const fee = DB.fees.find((f) => f.sid === 'STU001') || {};

  return (
    <div>
      <PageHeader title="School Fees" subtitle={`${fee.term} — ${fee.session}`} action={fee.bal > 0 && <Button icon="credit-card" onClick={() => toast('Redirecting to payment gateway...', 'success')}>Pay Now</Button>} />
      <div className="grid lg:grid-cols-3 gap-5 mb-6">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div><div className="text-xs text-gray-400 uppercase font-semibold">Total Fee</div><div className="text-2xl font-extrabold text-gray-800 mt-1">{naira(fee.total)}</div></div>
            <Badge color={statusColor(fee.status)}>{fee.status}</Badge>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-light rounded-lg p-4"><div className="text-xs text-green-dark font-semibold">Amount Paid</div><div className="text-xl font-bold text-green mt-1">{naira(fee.paid)}</div></div>
            <div className="bg-red-light rounded-lg p-4"><div className="text-xs text-red font-semibold">Balance Due</div><div className="text-xl font-bold text-red mt-1">{naira(fee.bal)}</div></div>
          </div>
          <div className="mt-5 pt-5 border-t border-gray-100 grid grid-cols-2 gap-4 text-sm">
            <div><span className="text-gray-400 text-xs">Last Payment Date</span><div className="font-semibold text-gray-700">{fee.date}</div></div>
            <div><span className="text-gray-400 text-xs">Payment Method</span><div className="font-semibold text-gray-700">{fee.method}</div></div>
          </div>
        </Card>
        <Card title="Payment Breakdown">
          <DoughnutChart labels={['Paid', 'Outstanding']} data={[fee.paid || 0, fee.bal || 0]} colors={['#008753', '#dc2626']} />
        </Card>
      </div>
      <Card title="Payment History">
        <div className="text-sm text-gray-500">
          {fee.paid > 0 ? (
            <div className="flex items-center justify-between py-2.5 border-b border-gray-50">
              <div><div className="font-semibold text-gray-700">{fee.term} Payment</div><span className="text-xs text-gray-400">{fee.date} &bull; {fee.method}</span></div>
              <div className="font-bold text-green">{naira(fee.paid)}</div>
            </div>
          ) : <p className="text-gray-400 text-sm py-4 text-center">No payments recorded yet.</p>}
        </div>
      </Card>
    </div>
  );
}
