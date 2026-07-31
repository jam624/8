import { useMemo, useState } from 'react';

/**
 * Generic data table.
 * columns: [{ key, label, render? }]
 * rows: array of objects
 */
export default function DataTable({ columns, rows, searchable = true, searchKeys, pageSize = 8, emptyText = 'No records found.' }) {
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!q) return rows;
    const keys = searchKeys || columns.map((c) => c.key);
    const needle = q.toLowerCase();
    return rows.filter((r) => keys.some((k) => String(r[k] ?? '').toLowerCase().includes(needle)));
  }, [q, rows, columns, searchKeys]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      {searchable && (
        <div className="flex items-center gap-2 mb-4">
          <div className="relative flex-1 max-w-xs">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-green/30 focus:border-green"
            />
          </div>
          <span className="text-xs text-gray-400 dark:text-slate-500">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      )}
      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="text-left border-b border-gray-100 dark:border-slate-700">
              {columns.map((c) => (
                <th key={c.key} className="py-2.5 px-3 font-semibold text-gray-500 dark:text-slate-400 text-xs uppercase tracking-wide whitespace-nowrap">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr><td colSpan={columns.length} className="text-center py-10 text-gray-400 dark:text-slate-500 text-sm">{emptyText}</td></tr>
            )}
            {paged.map((row, i) => (
              <tr key={row.id || i} className="border-b border-gray-50 dark:border-slate-700/60 hover:bg-gray-50/70 dark:hover:bg-slate-700/40 transition">
                {columns.map((c) => (
                  <td key={c.key} className="py-3 px-3 text-gray-700 dark:text-slate-300 whitespace-nowrap">
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-slate-700">
          <span className="text-xs text-gray-400 dark:text-slate-500">Page {page} of {totalPages}</span>
          <div className="flex gap-1.5">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="w-8 h-8 rounded-lg border border-gray-200 dark:border-slate-600 text-gray-500 dark:text-slate-400 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-slate-700 text-xs"
            ><i className="fas fa-chevron-left"></i></button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="w-8 h-8 rounded-lg border border-gray-200 dark:border-slate-600 text-gray-500 dark:text-slate-400 disabled:opacity-40 hover:bg-gray-50 dark:hover:bg-slate-700 text-xs"
            ><i className="fas fa-chevron-right"></i></button>
          </div>
        </div>
      )}
    </div>
  );
}
