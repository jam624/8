export function EmptyState({ icon = 'inbox', title = 'Nothing here yet', body = '' }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14">
      <div className="w-14 h-14 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-400 dark:text-slate-500 flex items-center justify-center text-xl mb-4">
        <i className={`fas fa-${icon}`}></i>
      </div>
      <h4 className="font-semibold text-gray-700 dark:text-slate-200">{title}</h4>
      {body && <p className="text-sm text-gray-400 dark:text-slate-500 mt-1 max-w-xs">{body}</p>}
    </div>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-1 border-b border-gray-100 dark:border-slate-700 mb-5 overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t.value}
          onClick={() => onChange(t.value)}
          className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition ${
            active === t.value ? 'border-green text-green' : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200'
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function Avatar({ name, photo, size = 10, color = 'bg-green' }) {
  const px = size * 4;
  if (photo) {
    return <img src={photo} alt={name} className="rounded-full object-cover" style={{ width: px, height: px }} />;
  }
  const init = (name || '').split(' ').map((p) => p[0]).join('').toUpperCase().slice(0, 2);
  return (
    <div className={`rounded-full ${color} text-white flex items-center justify-center font-semibold flex-shrink-0`} style={{ width: px, height: px, fontSize: px * 0.4 }}>
      {init}
    </div>
  );
}
