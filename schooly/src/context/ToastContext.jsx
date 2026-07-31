import { createContext, useContext, useCallback, useState } from 'react';

const ToastContext = createContext(null);

const ICONS = { success: 'check-circle', err: 'times-circle', warn: 'exclamation-triangle', info: 'info-circle' };
const COLORS = { success: 'border-green', err: 'border-red', warn: 'border-amber', info: 'border-blue' };

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((msg, type = 'success', title = '') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type, title: title || type.charAt(0).toUpperCase() + type.slice(1) }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);

  const dismiss = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 w-[340px] max-w-[90vw]">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-toast-in bg-white rounded-lg shadow-lg border-l-4 ${COLORS[t.type]} p-4 flex gap-3 items-start`}
          >
            <div className={`text-lg mt-0.5 ${t.type === 'success' ? 'text-green' : t.type === 'err' ? 'text-red' : t.type === 'warn' ? 'text-amber' : 'text-blue'}`}>
              <i className={`fas fa-${ICONS[t.type] || 'check-circle'}`}></i>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm text-gray-800">{t.title}</h4>
              <p className="text-sm text-gray-500 mt-0.5">{t.msg}</p>
            </div>
            <button onClick={() => dismiss(t.id)} className="text-gray-400 hover:text-gray-600">
              <i className="fas fa-times text-xs"></i>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx.toast;
}
