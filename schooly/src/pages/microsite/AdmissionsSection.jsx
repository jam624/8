import { useState } from 'react';
import { getAdmissionSettings, submitAdmissionApplication } from '../../data/admissionStore';

function AdmissionModal({ school, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    submitAdmissionApplication(school.info.id, {
      childName: form.get('childName'), dob: form.get('dob'), gender: form.get('gender'),
      desiredSection: form.get('desiredSection'),
      parentName: form.get('parentName'), parentEmail: form.get('parentEmail'), parentPhone: form.get('parentPhone'),
      previousSchool: form.get('previousSchool'), notes: form.get('notes'),
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 pt-6 flex-shrink-0">
          <h3 className="font-bold text-gray-800">{submitted ? 'Application Received' : 'Apply for Admission'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center"><i className="fas fa-times"></i></button>
        </div>
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 rounded-full bg-green-light text-green flex items-center justify-center text-2xl mx-auto mb-4"><i className="fas fa-check"></i></div>
              <p className="text-sm text-gray-500 mb-5">Thank you for applying to <strong>{school.info.name}</strong>. The admissions office will contact you with next steps.</p>
              <button onClick={onClose} className="px-5 py-2.5 rounded-lg bg-green text-white text-sm font-bold">Done</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Child's Details</p>
              <div className="grid sm:grid-cols-2 gap-x-3">
                <label className="block mb-3.5">
                  <span className="block text-sm font-medium text-gray-700 mb-1.5">Child's Full Name *</span>
                  <input required name="childName" placeholder="Full name" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
                </label>
                <label className="block mb-3.5">
                  <span className="block text-sm font-medium text-gray-700 mb-1.5">Date of Birth *</span>
                  <input required type="date" name="dob" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
                </label>
                <label className="block mb-3.5">
                  <span className="block text-sm font-medium text-gray-700 mb-1.5">Gender *</span>
                  <select required name="gender" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green">
                    <option value="">Select</option><option>Male</option><option>Female</option>
                  </select>
                </label>
                <label className="block mb-3.5">
                  <span className="block text-sm font-medium text-gray-700 mb-1.5">Applying For *</span>
                  <select required name="desiredSection" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green">
                    <option value="">Select section</option>
                    <option value="primary">Primary (incl. Nursery)</option>
                    <option value="secondary">Secondary</option>
                  </select>
                </label>
              </div>
              <label className="block mb-4">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Previous School (if any)</span>
                <input name="previousSchool" placeholder="Name of previous school" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
              </label>

              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3 pt-2 border-t border-gray-100">Parent / Guardian Details</p>
              <label className="block mb-3.5">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Parent/Guardian Name *</span>
                <input required name="parentName" placeholder="Full name" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
              </label>
              <div className="grid sm:grid-cols-2 gap-x-3">
                <label className="block mb-4">
                  <span className="block text-sm font-medium text-gray-700 mb-1.5">Email *</span>
                  <input required type="email" name="parentEmail" placeholder="you@email.com" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
                </label>
                <label className="block mb-4">
                  <span className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</span>
                  <input required type="tel" name="parentPhone" placeholder="080xxxxxxxx" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
                </label>
              </div>
              <label className="block mb-5">
                <span className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes</span>
                <textarea name="notes" rows={2} placeholder="Anything else the school should know" className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green" />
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

export default function AdmissionsSection({ school, color }) {
  const settings = getAdmissionSettings(school.info.id);
  const [applying, setApplying] = useState(false);

  if (!settings.open) return null;

  return (
    <section id="admissions" className="py-20" style={{ background: `linear-gradient(160deg, ${color}0d, white)` }}>
      <div className="max-w-3xl mx-auto px-5 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}>
          <i className="fas fa-door-open"></i> Admissions
        </span>
        <h2 className="text-3xl font-extrabold text-gray-900 mt-4 mb-3">Admissions Open — {settings.session}</h2>
        <p className="text-gray-500 mb-2">{settings.message}</p>
        {settings.closingDate && (
          <p className="text-sm font-semibold mb-8" style={{ color }}>
            <i className="fas fa-calendar-alt mr-1.5"></i>Applications close {new Date(settings.closingDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        )}
        <button onClick={() => setApplying(true)} className="px-6 py-3.5 rounded-lg font-bold text-sm text-white transition" style={{ background: color }}>
          <i className="fas fa-file-signature mr-2"></i>Apply for Admission
        </button>
      </div>
      {applying && <AdmissionModal school={school} onClose={() => setApplying(false)} />}
    </section>
  );
}
