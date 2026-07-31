import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import Badge from '../../../components/Badge';
import Modal from '../../../components/Modal';
import { Field, Input, Select, Textarea } from '../../../components/Field';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';
import { getJobPostings, postJob, setJobStatus } from '../../../data/recruitmentStore';

export default function JobPostings() {
  const { user } = useAuth();
  const toast = useToast();
  const schoolId = user?.schoolId || 'SCH001';
  const [jobs, setJobs] = useState(() => getJobPostings(schoolId));
  const [open, setOpen] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const job = postJob(schoolId, {
      title: form.get('title'), section: form.get('section'), type: form.get('type'),
      description: form.get('description'), requirements: form.get('requirements'),
    });
    setJobs((j) => [job, ...j]);
    toast('Job posting published — now visible on your school website.', 'success', 'Posted');
    setOpen(false);
    e.target.reset();
  };

  const toggleStatus = (job) => {
    const newStatus = job.status === 'open' ? 'closed' : 'open';
    setJobStatus(schoolId, job.id, newStatus);
    setJobs((js) => js.map((j) => (j.id === job.id ? { ...j, status: newStatus } : j)));
    toast(`Job posting marked as ${newStatus}.`, 'success');
  };

  return (
    <div>
      <PageHeader title="Job Postings" subtitle="Openings you post here appear on your public school website" action={<Button icon="plus" onClick={() => setOpen(true)}>Post a Job</Button>} />

      <div className="space-y-3.5">
        {jobs.length === 0 && <Card><p className="text-sm text-gray-400 text-center py-8">No job postings yet.</p></Card>}
        {jobs.map((job) => (
          <Card key={job.id} className="flex items-start justify-between gap-4 flex-wrap">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <h4 className="font-bold text-gray-800">{job.title}</h4>
                <Badge color={job.status === 'open' ? 'green' : 'gray'}>{job.status === 'open' ? 'Open' : 'Closed'}</Badge>
                <Badge color="blue">{job.section === 'primary' ? 'Primary' : job.section === 'secondary' ? 'Secondary' : 'Any Section'}</Badge>
                <Badge color="purple">{job.type}</Badge>
              </div>
              <p className="text-sm text-gray-500">{job.description}</p>
              <span className="text-[11px] text-gray-300 mt-1.5 block">Posted {job.postedAt}</span>
            </div>
            <Button variant="outline" onClick={() => toggleStatus(job)}>
              {job.status === 'open' ? 'Close Posting' : 'Reopen'}
            </Button>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Post a Job Opening" size="lg">
        <form onSubmit={submit}>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Job Title *"><Input required name="title" placeholder="e.g. Mathematics Teacher" /></Field>
            <Field label="Employment Type *">
              <Select required name="type" defaultValue="Full-time"><option>Full-time</option><option>Part-time</option><option>Contract</option></Select>
            </Field>
            <Field label="Section *">
              <Select required name="section" defaultValue="">
                <option value="" disabled>Select section</option>
                <option value="primary">Primary (incl. Nursery)</option>
                <option value="secondary">Secondary</option>
                <option value="both">Any Section</option>
              </Select>
            </Field>
          </div>
          <Field label="Job Description *"><Textarea required rows={3} name="description" placeholder="Brief summary of the role" /></Field>
          <Field label="Requirements *"><Textarea required rows={3} name="requirements" placeholder="Qualifications, experience, certifications required" /></Field>
          <Button type="submit" icon="paper-plane">Publish Posting</Button>
        </form>
      </Modal>
    </div>
  );
}
