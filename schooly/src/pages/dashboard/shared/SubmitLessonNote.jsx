import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Badge from '../../../components/Badge';
import Button from '../../../components/Button';
import { Field, Input, Select, Textarea } from '../../../components/Field';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { getResultConfig, visibleClassesForUser } from '../../../data/resultConfig';
import { getLessonNotes, submitLessonNote } from '../../../data/lessonNotesStore';

const STATUS_META = {
  pending: { color: 'amber', label: 'Pending Review', icon: 'clock' },
  approved: { color: 'green', label: 'Approved', icon: 'check-circle' },
  rejected: { color: 'red', label: 'Needs Changes', icon: 'exclamation-circle' },
};

export default function SubmitLessonNote() {
  const { user } = useAuth();
  const toast = useToast();
  const cfg = getResultConfig(user?.schoolId || 'SCH001');
  const classes = visibleClassesForUser(user);
  const [notes, setNotes] = useState(() => getLessonNotes(user?.schoolId || 'SCH001'));

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const note = {
      teacherName: user?.fullName || 'Staff', teacherId: user?.id || '',
      subject: form.get('subject'), cls: form.get('cls'), week: form.get('week'),
      topic: form.get('topic'), objectives: form.get('objectives'), content: form.get('content'),
    };
    const saved = submitLessonNote(user?.schoolId || 'SCH001', note);
    setNotes((n) => [saved, ...n]);
    toast('Lesson note submitted for review.', 'success', 'Submitted');
    e.target.reset();
  };

  const mine = notes.filter((n) => n.teacherId === user?.id || n.teacherName === user?.fullName);

  return (
    <div>
      <PageHeader title="Lesson Notes" subtitle="Submit your lesson note for admin review before teaching" />

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Submit New Lesson Note">
          <form onSubmit={submit}>
            <div className="grid sm:grid-cols-2 gap-x-4">
              <Field label="Subject *">
                <Select required name="subject" defaultValue="">
                  <option value="" disabled>Select subject</option>
                  {cfg.subjects.map((s) => <option key={s}>{s}</option>)}
                </Select>
              </Field>
              <Field label="Class *">
                <Select required name="cls" defaultValue="">
                  <option value="" disabled>Select class</option>
                  {classes.map((c) => <option key={c}>{c}</option>)}
                </Select>
              </Field>
              <Field label="Week *"><Input required name="week" placeholder="e.g. Week 4" /></Field>
              <Field label="Topic *"><Input required name="topic" placeholder="e.g. Photosynthesis" /></Field>
            </div>
            <Field label="Learning Objectives *"><Textarea required rows={2} name="objectives" placeholder="What should students be able to do by the end of the lesson?" /></Field>
            <Field label="Lesson Content / Procedure *"><Textarea required rows={6} name="content" placeholder="Introduction, main lesson, practice, summary..." /></Field>
            <Button type="submit" icon="paper-plane">Submit for Review</Button>
          </form>
        </Card>

        <Card title="My Submitted Notes" noPad className="p-5">
          {mine.length === 0 && <p className="text-sm text-gray-400 text-center py-10">You haven't submitted any lesson notes yet.</p>}
          <div className="space-y-3">
            {mine.map((n) => {
              const meta = STATUS_META[n.status];
              return (
                <div key={n.id} className="border border-gray-100 rounded-lg p-4">
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <div>
                      <h4 className="text-sm font-bold text-gray-800">{n.topic}</h4>
                      <span className="text-xs text-gray-400">{n.subject} &bull; {n.cls} &bull; {n.week}</span>
                    </div>
                    <Badge color={meta.color}><i className={`fas fa-${meta.icon} mr-1`}></i>{meta.label}</Badge>
                  </div>
                  {n.comment && (
                    <p className="text-xs text-gray-500 mt-2 bg-gray-50 rounded-lg px-3 py-2">
                      <i className="fas fa-comment-dots mr-1.5 text-gray-400"></i><strong>Admin:</strong> {n.comment}
                    </p>
                  )}
                  <span className="text-[11px] text-gray-300 mt-2 block">Submitted {n.submittedAt}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
