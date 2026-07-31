import { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const DARK_KEY = 'schooly_dark_mode';

export default function DashboardLayout() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem(DARK_KEY);
      if (saved !== null) return saved === 'true';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches || false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem(DARK_KEY, String(dark)); } catch { /* ignore */ }
  }, [dark]);

  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors">
      <Sidebar role={user.role} user={user} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar role={user.role} user={user} onMenuClick={() => setSidebarOpen(true)} dark={dark} onToggleDark={() => setDark((d) => !d)} />
        <main className="flex-1 p-4 md:p-6 max-w-[1400px] w-full mx-auto animate-fade-in-up">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
