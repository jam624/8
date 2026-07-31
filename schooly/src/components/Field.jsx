export function Field({ label, children, hint }) {
  return (
    <label className="block mb-4">
      {label && <span className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">{label}</span>}
      {children}
      {hint && <span className="block text-xs text-gray-400 dark:text-slate-500 mt-1">{hint}</span>}
    </label>
  );
}

const FIELD_BASE = 'w-full px-3.5 py-2.5 rounded-lg border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green';

export function Input(props) {
  return (
    <input
      {...props}
      className={`${FIELD_BASE} ${props.className || ''}`}
    />
  );
}

export function Select({ children, ...props }) {
  return (
    <select
      {...props}
      className={`${FIELD_BASE} bg-white ${props.className || ''}`}
    >
      {children}
    </select>
  );
}

export function Textarea(props) {
  return (
    <textarea
      {...props}
      className={`${FIELD_BASE} ${props.className || ''}`}
    />
  );
}
