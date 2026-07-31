import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import Button from '../../../components/Button';
import { useToast } from '../../../context/ToastContext';

const ASSIGNMENTS = [
  { sub: 'Mathematics', title: 'Trigonometric Identities — Exercise 4B', due: 'Jan 20, 2026', status: 'Pending' },
  { sub: 'Physics', title: 'Lab Report: Simple Pendulum Experiment', due: 'Jan 18, 2026', status: 'Submitted' },
  { sub: 'English Language', title: 'Essay: My Vision for Nigeria in 2050', due: 'Jan 22, 2026', status: 'Pending' },
  { sub: 'Chemistry', title: 'Balancing Chemical Equations Worksheet', due: 'Jan 15, 2026', status: 'Late' },
  { sub: 'Biology', title: 'Diagram: The Human Circulatory System', due: 'Jan 25, 2026', status: 'Pending' },
];

const STATUS_COLOR = { Pending: 'amber', Submitted: 'green', Late: 'red' };

export function Assignments() {
  const toast = useToast();
  return (
    <div>
      <PageHeader title="Assignments" subtitle="Track and submit your homework" />
      <div className="space-y-3.5">
        {ASSIGNMENTS.map((a) => (
          <Card key={a.title} className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-green-light text-green flex items-center justify-center flex-shrink-0"><i className="fas fa-book-open"></i></div>
              <div className="min-w-0">
                <h4 className="font-semibold text-sm text-gray-800 truncate">{a.title}</h4>
                <span className="text-xs text-gray-400">{a.sub} &bull; Due {a.due}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <Badge color={STATUS_COLOR[a.status]}>{a.status}</Badge>
              {a.status === 'Pending' && <Button variant="outline" onClick={() => toast('Assignment submitted!', 'success')}>Submit</Button>}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

const RESOURCES = [
  { icon: 'file-pdf', name: 'Mathematics — Trigonometry Notes.pdf', size: '2.4 MB', sub: 'Mathematics' },
  { icon: 'file-powerpoint', name: 'Physics — Waves & Optics.pptx', size: '5.1 MB', sub: 'Physics' },
  { icon: 'file-word', name: 'English — Essay Writing Guide.docx', size: '890 KB', sub: 'English' },
  { icon: 'file-pdf', name: 'Chemistry — Periodic Table Chart.pdf', size: '1.2 MB', sub: 'Chemistry' },
  { icon: 'file-video', name: 'Biology — Cell Division (Video).mp4', size: '45 MB', sub: 'Biology' },
];

export function Resources() {
  return (
    <div>
      <PageHeader title="Learning Resources" subtitle="Notes, slides and materials shared by your teachers" />
      <div className="grid sm:grid-cols-2 gap-4">
        {RESOURCES.map((r) => (
          <Card key={r.name} className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-blue-light text-blue flex items-center justify-center text-lg flex-shrink-0"><i className={`fas fa-${r.icon}`}></i></div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-gray-800 truncate">{r.name}</h4>
              <span className="text-xs text-gray-400">{r.sub} &bull; {r.size}</span>
            </div>
            <button className="w-9 h-9 rounded-lg hover:bg-gray-100 text-gray-400 flex-shrink-0"><i className="fas fa-download"></i></button>
          </Card>
        ))}
      </div>
    </div>
  );
}
