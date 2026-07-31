import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import StatCard from '../../../components/StatCard';
import { Field, Input, Select, Textarea } from '../../../components/Field';
import { useToast } from '../../../context/ToastContext';

function Toggle({ defaultChecked }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green transition relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:rounded-full after:transition peer-checked:after:translate-x-5"></div>
    </label>
  );
}

export function PlatformWebsite() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Website Settings" />
      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Platform Branding">
          <Field label="Platform Name"><Input defaultValue="Schooly" /></Field>
          <Field label="Tagline"><Input defaultValue="Nigeria's #1 School Management System" /></Field>
          <Field label="Contact Email"><Input type="email" defaultValue="hello@smartschoolmis.ng" /></Field>
          <Field label="Phone"><Input defaultValue="+234 801 234 5678" /></Field>
          <Field label="Address"><Input defaultValue="123 Education Avenue, Lagos, Nigeria" /></Field>
          <Button icon="save" onClick={() => toast('Website settings saved!', 'success')}>Save</Button>
        </Card>
        <Card title="Landing Page Sections">
          {['Hero Section', 'About Section', 'Features Section', 'Gallery Section', 'Testimonials', 'Pricing Section', 'FAQ Section'].map((l) => (
            <div key={l} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0"><span className="text-sm text-gray-700">{l}</span><Toggle defaultChecked /></div>
          ))}
          <Button className="w-full justify-center mt-5" icon="save" onClick={() => toast('Page sections updated!', 'success')}>Save Sections</Button>
        </Card>
      </div>
    </div>
  );
}

export function PlatformPricing() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Pricing & Plans" action={<Button icon="save" onClick={() => toast('Plan saved.', 'success')}>Save Pricing</Button>} />
      <Card className="max-w-2xl">
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Plan Name"><Input defaultValue="School Management Pro" /></Field>
          <Field label="Monthly Price (₦)"><Input type="number" defaultValue={50000} /></Field>
          <Field label="Trial Period (Days)"><Input type="number" defaultValue={7} /></Field>
          <Field label="Currency"><Select defaultValue="NGN"><option value="NGN">NGN (₦)</option></Select></Field>
        </div>
        <Field label="Plan Features (one per line)">
          <Textarea rows={8} defaultValue={'Unlimited Students & Staff\nFull Result & GPA Management\nAttendance Tracking & Reports\nFee Collection & Receipts\nLibrary Management\nTimetable Generator\nMulti-Campus Support\n24/7 Priority Support'} />
        </Field>
        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between py-2"><span className="text-sm text-gray-700">Annual Discount</span><Toggle /></div>
          <div className="flex items-center justify-between py-2"><span className="text-sm text-gray-700">Show Pricing on Website</span><Toggle defaultChecked /></div>
        </div>
      </Card>
    </div>
  );
}

export function PlatformAnnouncements() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Platform Announcements" action={<Button icon="bullhorn" onClick={() => toast('Announcement sent to all schools.', 'success')}>Broadcast</Button>} />
      <Card title="Create Announcement" className="max-w-xl">
        <Field label="Title"><Input placeholder="e.g. New Feature: Bulk SMS" /></Field>
        <Field label="Message"><Textarea rows={4} placeholder="Announcement message..." /></Field>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Target"><Select defaultValue="All Schools"><option>All Schools</option><option>Active Only</option><option>Trial Only</option></Select></Field>
          <Field label="Type"><Select defaultValue="Info"><option>Info</option><option>Update</option><option>Maintenance</option></Select></Field>
        </div>
        <Button icon="paper-plane" onClick={() => toast('Announcement sent!', 'success')}>Send Now</Button>
      </Card>
    </div>
  );
}

const TICKETS = [
  { id: 'TKT-001', school: 'Greenfield Academy', subj: 'Cannot publish results', priority: 'Urgent', pcolor: 'red', status: 'Open', date: 'Jan 15' },
  { id: 'TKT-002', school: 'Excellence College', subj: 'Fee receipt not generating', priority: 'Medium', pcolor: 'amber', status: 'Open', date: 'Jan 14' },
  { id: 'TKT-003', school: 'Bright Minds School', subj: 'How to add new class?', priority: 'Low', pcolor: 'blue', status: 'Resolved', date: 'Jan 12' },
];

export function PlatformSupport() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Support Tickets" />
      <div className="grid sm:grid-cols-4 gap-4 mb-6">
        <StatCard icon="envelope-open" label="Open" value={5} color="amber" />
        <StatCard icon="check-circle" label="Resolved" value={47} color="green" />
        <StatCard icon="clock" label="Avg. Response" value="2.4h" color="blue" />
        <StatCard icon="exclamation" label="Urgent" value={1} color="red" />
      </div>
      <Card noPad className="p-5">
        <div className="overflow-x-auto -mx-5 px-5">
          <table className="w-full text-sm min-w-[600px]">
            <thead><tr className="text-left text-xs text-gray-400 uppercase border-b border-gray-100"><th className="py-2.5">Ticket ID</th><th>School</th><th>Subject</th><th>Priority</th><th>Status</th><th>Created</th><th></th></tr></thead>
            <tbody>
              {TICKETS.map((t) => (
                <tr key={t.id} className="border-b border-gray-50">
                  <td className="py-2.5"><span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded">{t.id}</span></td>
                  <td className="text-gray-700">{t.school}</td>
                  <td className="text-gray-600">{t.subj}</td>
                  <td><Badge color={t.pcolor}>{t.priority}</Badge></td>
                  <td><Badge color={t.status === 'Open' ? 'amber' : 'green'}>{t.status}</Badge></td>
                  <td className="text-gray-400 text-xs">{t.date}</td>
                  <td>
                    {t.status === 'Open'
                      ? <button onClick={() => toast(`Replying to ${t.id}`, 'info')} className="bg-green text-white text-xs font-semibold px-3 py-1.5 rounded-lg">Reply</button>
                      : <button className="text-gray-400 text-xs font-semibold">View</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
