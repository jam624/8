import { useState } from 'react';
import { getJobPostings, submitApplication } from '../../data/recruitmentStore';

const SECTION_LABEL = { primary: 'Primary', secondary: 'Secondary', both: 'Any Section' };

function ApplicationModal({ job, school, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    submitApplication(school.info.id, job.id, {
      name: form.get('name'), email: form.get('email'), phone: form.get('phone'),
      position: job.title, resumeFile: fileName || null,
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-6">
          <h3 className="font-bold text-gray-800">{submitted ? 'Application Sent' : `Apply — ${job.title}`}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"><i className="fas fa-times"></i></button>
        </div>
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-green-light text-green flex items-center justify-center text-2xl mx-auto mb-4"><i className="fas fa-check"></i></div>
              <p className="text-sm text-gray-500 mb-5">Thank you for applying to <strong>{job.title}</strong> at {school.info.name}. The school will contact you if shortlisted.</p>
              <button onClick={onClose} className="px-5 py-2.5 rounded-lg bg-green text-white text-sm font-bold">Done</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label className="block mb-4">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</span>
                <input required name="name" placeholder="Your full name" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
              </label>
              <label className="block mb-4">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</span>
                <input required type="email" name="email" placeholder="you@email.com" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
              </label>
              <label className="block mb-4">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number *</span>
                <input required type="tel" name="phone" placeholder="080xxxxxxxx" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
              </label>
              <label className="block mb-5">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Resume / CV *</span>
                <input required type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} className="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-green-light file:text-green-dark file:text-sm file:font-semibold" />
              </label>
              <button type="submit" className="w-full py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition">
                <i className="fas fa-paper-plane mr-2"></i>Submit Application
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CareersSection({ school, color }) {
  const jobs = getJobPostings(school.info.id, true);
  const [applyingTo, setApplyingTo] = useState(null);

  if (jobs.length === 0) return null;

  return (
    <section id="careers" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}><i className="fas fa-briefcase"></i> Careers</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-4">Join Our Team</h2>
          <p className="text-gray-500 mt-3 text-sm">We're hiring — see our current openings below.</p>
        </div>
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="border border-gray-100 rounded-xl p-6 flex items-start justify-between gap-4 flex-wrap hover:shadow-sm transition">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <h4 className="font-bold text-gray-800">{job.title}</h4>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full" style={{ background: color + '1a', color }}>{SECTION_LABEL[job.section] || job.section}</span>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">{job.type}</span>
                </div>
                <p className="text-sm text-gray-500">{job.description}</p>
              </div>
              <button onClick={() => setApplyingTo(job)} className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white flex-shrink-0" style={{ background: color }}>
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
      {applyingTo && <ApplicationModal job={applyingTo} school={school} onClose={() => setApplyingTo(null)} />}
    </section>
  );
}
