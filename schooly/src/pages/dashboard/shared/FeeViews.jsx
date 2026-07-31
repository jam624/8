import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { DB, naira, statusColor } from '../../../data/db';
import { sectionOfClassName, SECTION_LABELS } from '../../../data/resultConfig';
import { useAuth } from '../../../context/AuthContext';

function studentInfo(sid) {
  const s = DB.students.find((x) => x.id === sid);
  return s ? { name: `${s.first} ${s.last}`, cls: s.cls } : { name: sid, cls: '' };
}

function useSectionSubtitle(count, noun) {
  const { user } = useAuth();
  return user?.section ? `${count} ${noun} in ${SECTION_LABELS[user.section]}` : `${count} ${noun}`;
}

export function FeeStructure() {
  const { user } = useAuth();
  const allRows = DB.classes.map((c, i) => ({ ...c, fee: 100000 + i * 5000 }));
  const rows = user?.section ? allRows.filter((r) => sectionOfClassName(r.name) === user.section) : allRows;
  return (
    <div>
      <PageHeader title="Fee Structure" subtitle={useSectionSubtitle(rows.length, 'classes')} action={<Button icon="plus">Add Fee Item</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Class' },
            { key: 'fee', label: 'Termly Fee', render: (r) => naira(r.fee) },
            { key: 'students', label: 'Students' },
            { key: 'actions', label: '', render: () => <button className="text-green text-xs font-semibold"><i className="fas fa-pen mr-1"></i>Edit</button> },
          ]}
          rows={rows}
          searchable={false}
        />
      </Card>
    </div>
  );
}

export function PaymentRecords() {
  const { user } = useAuth();
  const allRows = DB.fees.map((f) => ({ ...f, ...studentInfo(f.sid) }));
  const rows = user?.section ? allRows.filter((r) => sectionOfClassName(r.cls) === user.section) : allRows;
  return (
    <div>
      <PageHeader title="Payment Records" subtitle={useSectionSubtitle(rows.length, 'payment records')} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Student' },
            { key: 'term', label: 'Term' },
            { key: 'total', label: 'Total', render: (r) => naira(r.total) },
            { key: 'paid', label: 'Paid', render: (r) => naira(r.paid) },
            { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
            { key: 'date', label: 'Date' },
            { key: 'method', label: 'Method' },
          ]}
          rows={rows}
          searchKeys={['name', 'term', 'status']}
        />
      </Card>
    </div>
  );
}

export function OutstandingFees() {
  const { user } = useAuth();
  const allRows = DB.fees.filter((f) => f.bal > 0).map((f) => ({ ...f, ...studentInfo(f.sid) }));
  const rows = user?.section ? allRows.filter((r) => sectionOfClassName(r.cls) === user.section) : allRows;
  const totalOutstanding = rows.reduce((s, r) => s + r.bal, 0);
  return (
    <div>
      <PageHeader title="Outstanding Fees" subtitle={`Total outstanding: ${naira(totalOutstanding)}${user?.section ? ` — ${SECTION_LABELS[user.section]}` : ''}`} action={<Button icon="bell" variant="outline">Send Reminders</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'name', label: 'Student' },
            { key: 'term', label: 'Term' },
            { key: 'total', label: 'Total', render: (r) => naira(r.total) },
            { key: 'paid', label: 'Paid', render: (r) => naira(r.paid) },
            { key: 'bal', label: 'Balance', render: (r) => <span className="text-red font-semibold">{naira(r.bal)}</span> },
            { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
          ]}
          rows={rows}
          searchKeys={['name', 'term']}
        />
      </Card>
    </div>
  );
}

export function Receipts() {
  const { user } = useAuth();
  const allRows = DB.fees.filter((f) => f.paid > 0).map((f, i) => ({ ...f, ...studentInfo(f.sid), receiptNo: 'RCT-' + String(1000 + i) }));
  const rows = user?.section ? allRows.filter((r) => sectionOfClassName(r.cls) === user.section) : allRows;
  return (
    <div>
      <PageHeader title="Receipts" subtitle={useSectionSubtitle(rows.length, 'receipts')} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'receiptNo', label: 'Receipt #', render: (r) => <span className="font-mono text-xs">{r.receiptNo}</span> },
            { key: 'name', label: 'Student' },
            { key: 'paid', label: 'Amount', render: (r) => naira(r.paid) },
            { key: 'date', label: 'Date' },
            { key: 'method', label: 'Method' },
            { key: 'actions', label: '', render: () => <button className="text-green text-xs font-semibold"><i className="fas fa-print mr-1"></i>Print</button> },
          ]}
          rows={rows}
          searchKeys={['name', 'receiptNo']}
        />
      </Card>
    </div>
  );
}
