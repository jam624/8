import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { LineChart, DoughnutChart } from '../../../components/Charts';
import { DB } from '../../../data/db';
import { sectionOfClassName, SECTION_LABELS } from '../../../data/resultConfig';
import { useAuth } from '../../../context/AuthContext';

const REPORT_TYPES = [
  ['user-graduate', 'Enrollment Report', 'Student headcount and demographics'],
  ['calendar-check', 'Attendance Report', 'Daily, weekly, monthly attendance trends'],
  ['chart-bar', 'Academic Performance', 'Grade distribution and subject analysis'],
  ['wallet', 'Financial Report', 'Fee collection and outstanding balances'],
  ['book-reader', 'Library Usage', 'Borrowing trends and popular titles'],
  ['user-shield', 'Staff Report', 'Staff distribution by department'],
];

export default function Reports({ role = 'staff' }) {
  const { user } = useAuth();
  const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'];
  const enrollment = [280, 292, 298, 305, 310, 318];
  const classes = user?.section ? DB.classes.filter((c) => sectionOfClassName(c.name) === user.section) : DB.classes;

  return (
    <div>
      <PageHeader title="Reports" subtitle={user?.section ? `Generate and export reports — ${SECTION_LABELS[user.section]}` : `Generate and export school reports${role ? ` (${role})` : ''}`} action={<Button icon="download" variant="outline">Export All</Button>} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {REPORT_TYPES.map(([icon, title, desc]) => (
          <Card key={title} className="hover:shadow-md transition cursor-pointer flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-green-light text-green flex items-center justify-center flex-shrink-0"><i className={`fas fa-${icon}`}></i></div>
            <div>
              <h4 className="font-bold text-sm text-gray-800">{title}</h4>
              <p className="text-xs text-gray-500 mt-1">{desc}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card title="Enrollment Trend" className="lg:col-span-2">
          <LineChart labels={months} data={enrollment} label="Students" />
        </Card>
        <Card title="Class Distribution">
          <DoughnutChart labels={classes.slice(0, 5).map((c) => c.name)} data={classes.slice(0, 5).map((c) => c.students)} colors={['#008753', '#2563eb', '#d97706', '#7c3aed', '#0891b2']} />
        </Card>
      </div>
    </div>
  );
}
