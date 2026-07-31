import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import DataTable from '../../../components/DataTable';
import { DB, statusColor } from '../../../data/db';
import { sectionOfClassName, SECTION_LABELS } from '../../../data/resultConfig';
import { useAuth } from '../../../context/AuthContext';

export function LibraryBooks() {
  return (
    <div>
      <PageHeader title="Library Books" subtitle={`${DB.books.length} titles in catalog (shared across all sections)`} action={<Button icon="plus">Add Book</Button>} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Title' },
            { key: 'author', label: 'Author' },
            { key: 'cat', label: 'Category' },
            { key: 'copies', label: 'Copies' },
            { key: 'borrowed', label: 'Borrowed' },
            { key: 'status', label: 'Status', render: (r) => <Badge color={statusColor(r.status)}>{r.status}</Badge> },
          ]}
          rows={DB.books}
          searchKeys={['title', 'author', 'cat']}
        />
      </Card>
    </div>
  );
}

export function LibraryBorrowed() {
  const { user } = useAuth();
  const allRows = DB.books.filter((b) => b.borrowed > 0).map((b, i) => {
    const borrower = DB.students[i % DB.students.length];
    return { ...b, borrower: `${borrower.first} ${borrower.last}`, borrowerCls: borrower.cls, due: '2026-01-2' + (i + 1) };
  });
  const rows = user?.section ? allRows.filter((r) => sectionOfClassName(r.borrowerCls) === user.section) : allRows;
  return (
    <div>
      <PageHeader title="Borrowed Books" subtitle={user?.section ? `Currently checked out — ${SECTION_LABELS[user.section]}` : 'Books currently checked out'} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'title', label: 'Book' },
            { key: 'borrower', label: 'Borrowed By' },
            { key: 'due', label: 'Due Date' },
            { key: 'actions', label: '', render: () => <button className="text-green text-xs font-semibold">Mark Returned</button> },
          ]}
          rows={rows}
          searchKeys={['title', 'borrower']}
        />
      </Card>
    </div>
  );
}

export function LibraryReturned() {
  const { user } = useAuth();
  const allRows = DB.books.slice(0, 3).map((b, i) => ({ ...b, borrower: `${DB.students[i].first} ${DB.students[i].last}`, borrowerCls: DB.students[i].cls, returned: '2026-01-1' + (i + 2) }));
  const rows = user?.section ? allRows.filter((r) => sectionOfClassName(r.borrowerCls) === user.section) : allRows;
  return (
    <div>
      <PageHeader title="Returned Books" subtitle={user?.section ? `Recently returned — ${SECTION_LABELS[user.section]}` : 'Recently returned books'} />
      <Card noPad className="p-5">
        <DataTable
          columns={[
            { key: 'title', label: 'Book' },
            { key: 'borrower', label: 'Returned By' },
            { key: 'returned', label: 'Return Date' },
            { key: 'status', label: 'Condition', render: () => <Badge color="green">Good</Badge> },
          ]}
          rows={rows}
          searchKeys={['title', 'borrower']}
        />
      </Card>
    </div>
  );
}
