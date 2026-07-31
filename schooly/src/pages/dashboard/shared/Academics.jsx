import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import DataTable from '../../../components/DataTable';
import Badge from '../../../components/Badge';
import { DB } from '../../../data/db';

export function SubjectList() {
  const columns = [
    { key: 'name', label: 'Subject' },
    { key: 'code', label: 'Code', render: (r) => <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded">{r.code}</span> },
    { key: 'cat', label: 'Category', render: (r) => <Badge color={r.cat === 'Science' ? 'blue' : 'purple'}>{r.cat}</Badge> },
    { key: 'teacher', label: 'Teacher' },
  ];
  return (
    <div>
      <PageHeader title="Subjects" subtitle={`${DB.subjects.length} subjects offered`} action={<Button icon="plus">Add Subject</Button>} />
      <Card noPad className="p-5"><DataTable columns={columns} rows={DB.subjects} searchKeys={['name', 'code', 'teacher']} /></Card>
    </div>
  );
}

export function ClassList() {
  return (
    <div>
      <PageHeader title="Classes" subtitle={`${DB.classes.length} classes`} action={<Button icon="plus">Add Class</Button>} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DB.classes.map((c) => (
          <Card key={c.name} className="hover:shadow-md transition">
            <div className="w-11 h-11 rounded-lg bg-green-light text-green flex items-center justify-center text-lg mb-3"><i className="fas fa-chalkboard"></i></div>
            <h3 className="font-bold text-gray-800">{c.name}</h3>
            <p className="text-xs text-gray-400 mt-1">{c.teacher}</p>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50 text-sm">
              <span className="text-gray-500"><i className="fas fa-user-graduate mr-1.5 text-gray-300"></i>{c.students} students</span>
              <span className="text-gray-500"><i className="fas fa-door-open mr-1.5 text-gray-300"></i>{c.room}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
