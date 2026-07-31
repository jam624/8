const VARIANTS = {
  primary: 'bg-green text-white hover:bg-green-dark shadow-sm',
  outline: 'border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700',
  ghost: 'text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700',
  danger: 'bg-red text-white hover:bg-red/90',
};

export default function Button({ children, variant = 'primary', icon, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {icon && <i className={`fas fa-${icon}`}></i>}
      {children}
    </button>
  );
}
