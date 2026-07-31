import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SECTION_LABELS } from '../data/resultConfigDefaults';

const ROLE_CARDS = [
  { key: 'student', icon: 'user', title: 'Student', desc: 'Access results, attendance & fees' },
  { key: 'staff', icon: 'chalkboard-teacher', title: 'Staff', desc: 'Manage students, results & classes' },
  { key: 'school_admin', icon: 'shield-alt', title: 'Admin', desc: 'System configuration & oversight' },
];

/**
 * "Choose Login Portal" modal. Used on the main marketing site (generic,
 * no `school` prop) and on every school's own subdomain microsite (pass
 * `school` — the modal picks up that school's brand color and, if the
 * school offers more than one level, adds a second step to pick
 * Primary/Secondary before landing on the login screen).
 *
 * Pass `presetRole` for a button that already implies the role (e.g. a
 * "Student Login" button) — the role-picker step is skipped entirely.
 */
export default function LoginPortalModal({ open, onClose, school, presetRole = null }) {
  const navigate = useNavigate();
  const [role, setRole] = useState(presetRole);
  const color = school?.settings?.color || '#0E6B4A';
  const sections = school?.sectionsOffered?.length ? school.sectionsOffered : null;
  const needsSectionStep = !!(role && sections && sections.length > 1);

  const proceed = (r, section) => {
    const qs = new URLSearchParams();
    if (school) qs.set('school', school.info.id);
    if (section) qs.set('section', section);
    const query = qs.toString();
    navigate(`/auth/${r}${query ? '?' + query : ''}`);
    onClose();
  };

  // Reset to the right starting step whenever the modal opens, and
  // auto-skip straight to the login page if a role is already known
  // (preset or chosen) and there's at most one section to pick from.
  useEffect(() => {
    if (!open) return;
    setRole(presetRole);
    if (presetRole && !(sections && sections.length > 1)) {
      proceed(presetRole, sections?.[0]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, presetRole]);

  if (!open) return null;

  const pickRole = (r) => {
    if (sections && sections.length > 1) {
      setRole(r);
    } else {
      proceed(r, sections?.[0]);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[999] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="flex items-start justify-between px-6 pt-6">
          <div>
            <h3 className="font-bold text-ink dark:text-slate-100">{needsSectionStep ? 'Choose Your Level' : 'Choose Login Portal'}</h3>
            <p className="text-xs text-ink-faint dark:text-slate-400 mt-1">
              {needsSectionStep ? 'Select which school level you belong to' : 'Select your account type to access the portal'}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center justify-center flex-shrink-0">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="p-6">
          {!needsSectionStep ? (
            <div className="grid grid-cols-3 gap-3">
              {ROLE_CARDS.map((r) => (
                <button
                  key={r.key}
                  onClick={() => pickRole(r.key)}
                  className="flex flex-col items-center text-center gap-2 p-3.5 rounded-lg border border-gray-200 dark:border-slate-600 hover:border-green dark:hover:border-green hover:shadow-sm transition"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: color + '1a', color }}>
                    <i className={`fas fa-${r.icon}`}></i>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-ink dark:text-slate-100">{r.title}</div>
                    <div className="text-[11px] text-ink-faint dark:text-slate-400 leading-tight mt-0.5">{r.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {sections.map((s) => (
                <button
                  key={s}
                  onClick={() => proceed(role, s)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-600 hover:border-green dark:hover:border-green hover:bg-gray-50 dark:hover:bg-slate-700 transition text-left"
                >
                  <span className="text-sm font-medium text-ink dark:text-slate-100">{SECTION_LABELS[s]}</span>
                  <i className="fas fa-chevron-right text-xs text-gray-400"></i>
                </button>
              ))}
              {!presetRole && (
                <button onClick={() => setRole(null)} className="text-xs font-semibold text-ink-faint dark:text-slate-400 mt-2 hover:text-ink dark:hover:text-slate-200">
                  <i className="fas fa-arrow-left mr-1.5"></i>Back
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
