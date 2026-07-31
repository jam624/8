export default function Card({ children, className = '', title, action, noPad = false }) {
  return (
    <div className={`bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-100 dark:border-slate-700 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-slate-700">
          {title && <h3 className="font-semibold text-gray-800 dark:text-slate-100">{title}</h3>}
          {action}
        </div>
      )}
      <div className={`${noPad ? '' : 'p-5'} text-gray-700 dark:text-slate-300`}>{children}</div>
    </div>
  );
}
