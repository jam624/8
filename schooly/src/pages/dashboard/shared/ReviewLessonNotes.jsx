import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import Button from '../../../components/Button';
import Modal from '../../../components/Modal';
import { Textarea } from '../../../components/Field';
import { Tabs } from '../../../components/Misc';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { getLessonNotes, reviewLessonNote } from '../../../data/lessonNotesStore';

const STATUS_META = {
  pending: { color: 'amber', label: 'Pending Review', icon: 'clock' },
  approved: { color: 'green', label: 'Approved', icon: 'check-circle' },
  rejected: { color: 'red', label: 'Needs Changes', icon: 'exclamation-circle' },
};

export default function ReviewLessonNotes() {
  const { user } = useAuth();
  const toast = useToast();
  const schoolId = user?.schoolId || 'SCH001';
  const [notes, setNotes] = useState(() => getLessonNotes(schoolId));
  const [tab, setTab] = useState('pending');
  const [viewing, setViewing] = useState(null);
  const [comment, setComment] = useState('');

  const filtered = tab === 'all' ? notes : notes.filter((n) => n.status === tab);
  const pendingCount = notes.filter((n) => n.status === 'pending').length;

  const decide = (status) => {
    reviewLessonNote(schoolId, viewing.id, status, comment);
    setNotes((ns) => ns.map((n) => (n.id === viewing.id ? { ...n, status, comment: comment || n.comment } : n)));
    toast(status === 'approved' ? 'Lesson note approved.' : 'Lesson note sent back for changes.', status === 'approved' ? 'success' : 'warn');
    setViewing(null);
    setComment('');
  };

  return (
    <div>
      <PageHeader title="Lesson Notes Review" subtitle={`${pendingCount} note${pendingCount !== 1 ? 's' : ''} awaiting your review`} />
      <Tabs
        tabs={[
          { value: 'pending', label: 'Pending' },
          { value: 'approved', label: 'Approved' },
          { value: 'rejected', label: 'Needs Changes' },
          { value: 'all', label: 'All' },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="space-y-3">
        {filtered.length === 0 && (
          <Card><p className="text-sm text-gray-400 text-center py-8">No lesson notes here.</p></Card>
        )}
        {filtered.map((n) => {
          const meta = STATUS_META[n.status];
          return (
            <Card key={n.id} className="flex items-start justify-between gap-4 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h4 className="text-sm font-bold text-gray-800">{n.topic}</h4>
                  <Badge color={meta.color}><i className={`fas fa-${meta.icon} mr-1`}></i>{meta.label}</Badge>
                </div>
                <p className="text-xs text-gray-500">{n.subject} &bull; {n.cls} &bull; {n.week} &bull; by {n.teacherName}</p>
                <span className="text-[11px] text-gray-300">Submitted {n.submittedAt}</span>
              </div>
              <Button variant="outline" onClick={() => { setViewing(n); setComment(n.comment || ''); }}>Review</Button>
            </Card>
          );
        })}
      </div>

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.topic} size="lg">
        {viewing && (
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge color="blue">{viewing.subject}</Badge>
              <Badge color="purple">{viewing.cls}</Badge>
              <Badge color="gray">{viewing.week}</Badge>
            </div>
            <div className="mb-4">
              <h5 className="text-xs font-bold text-gray-500 uppercase mb-1.5">Learning Objectives</h5>
              <p className="text-sm text-gray-700 whitespace-pre-line">{viewing.objectives}</p>
            </div>
            <div className="mb-5">
              <h5 className="text-xs font-bold text-gray-500 uppercase mb-1.5">Lesson Content / Procedure</h5>
              <p className="text-sm text-gray-700 whitespace-pre-line bg-gray-50 rounded-lg p-4">{viewing.content}</p>
            </div>
            <div className="mb-5">
              <h5 className="text-xs font-bold text-gray-500 uppercase mb-1.5">Comment (optional, visible to teacher)</h5>
              <Textarea rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="e.g. Add more practice examples for weaker students." />
            </div>
            <div className="flex gap-3">
              <Button icon="check" onClick={() => decide('approved')}>Approve</Button>
              <Button variant="outline" icon="undo" onClick={() => decide('rejected')}>Send Back for Changes</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
