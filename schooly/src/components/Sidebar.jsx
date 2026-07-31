import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MENUS, ROLE_LABELS } from '../data/menus';
import { Avatar } from './Misc';

function NavItem({ item, currentRoute, onNavigate }) {
  const [open, setOpen] = useState(item.sub?.some((s) => s.id === currentRoute) || false);

  if (item.sub) {
    const parentActive = item.sub.some((s) => s.id === currentRoute);
    return (
      <div>
        <div
          onClick={() => setOpen((o) => !o)}
          className={`flex items-center gap-3 pl-3.5 pr-3 py-2 rounded-md text-[13px] cursor-pointer transition border-l-2 ${
            parentActive ? 'border-green bg-green-light/70 dark:bg-green/15 text-green-dark dark:text-green font-medium' : 'border-transparent text-ink-soft dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-ink dark:hover:text-slate-100'
          }`}
        >
          <i className={`fas fa-${item.icon} w-4 text-center text-[13px] ${parentActive ? 'text-green' : 'text-gray-400'}`}></i>
          <span className="flex-1">{item.label}</span>
          <i className={`fas fa-chevron-down text-[9px] text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`}></i>
        </div>
        {open && (
          <ul className="ml-[26px] mt-0.5 border-l border-gray-100 dark:border-slate-700 pl-3 space-y-0.5">
            {item.sub.map((s) => (
              <li key={s.id}>
                <div
                  onClick={() => onNavigate(s.id)}
                  className={`px-2.5 py-1.5 rounded-md text-[13px] cursor-pointer transition ${
                    s.id === currentRoute ? 'text-green-dark dark:text-green font-medium bg-green-light/60 dark:bg-green/15' : 'text-ink-faint dark:text-slate-500 hover:text-ink dark:hover:text-slate-100 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {s.label}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  const active = item.id === currentRoute;
  return (
    <div
      onClick={() => onNavigate(item.id)}
      className={`flex items-center gap-3 pl-3.5 pr-3 py-2 rounded-md text-[13px] cursor-pointer transition border-l-2 ${
        active ? 'border-green bg-green-light/70 dark:bg-green/15 text-green-dark dark:text-green font-medium' : 'border-transparent text-ink-soft dark:text-slate-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-ink dark:hover:text-slate-100'
      }`}
    >
      <i className={`fas fa-${item.icon} w-4 text-center text-[13px] ${active ? 'text-green' : 'text-gray-400'}`}></i>
      <span>{item.label}</span>
    </div>
  );
}

export default function Sidebar({ role, user, open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentRoute = location.pathname.replace(/^\//, '');
  const menu = MENUS[role] || [];

  const handleNav = (id) => {
    navigate('/' + id);
    onClose();
  };

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/30 z-40 md:hidden" onClick={onClose}></div>}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-sidebar bg-white dark:bg-slate-900 border-r border-gray-100 dark:border-slate-800 flex flex-col z-50 transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center gap-2.5 px-5 h-16 border-b border-gray-100 dark:border-slate-800 flex-shrink-0">
          <div className={`w-8 h-8 rounded-md flex items-center justify-center text-white text-sm flex-shrink-0 ${role === 'platform_admin' ? 'bg-purple' : 'bg-green'}`}>
            <i className="fas fa-graduation-cap"></i>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-ink dark:text-slate-100 text-[13px] truncate tracking-tight">Schooly</div>
            {user?.schoolName && role !== 'platform_admin' && (
              <div className="text-[11px] text-ink-faint dark:text-slate-500 truncate">{user.schoolName}</div>
            )}
          </div>
          <button onClick={onClose} className="md:hidden text-gray-400 w-8 h-8 flex items-center justify-center">
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-gray-100 dark:border-slate-800 flex-shrink-0">
          <Avatar name={user?.fullName || 'User'} photo={user?.photo} size={8} color={role === 'platform_admin' ? 'bg-purple' : 'bg-green'} />
          <div className="min-w-0">
            <div className="text-[13px] font-medium text-ink dark:text-slate-100 truncate">{user?.fullName || 'User'}</div>
            <div className="text-[11px] text-ink-faint">{ROLE_LABELS[role] || role}</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
          {menu.map((item, i) =>
            item.group ? (
              <div key={i}>
                <div className="px-3.5 text-[10px] font-semibold text-ink-faint uppercase tracking-wider mb-1.5">{item.group}</div>
                <div className="space-y-0.5">
                  {item.items.map((it) => (
                    <NavItem key={it.id} item={it} currentRoute={currentRoute} onNavigate={handleNav} />
                  ))}
                </div>
              </div>
            ) : (
              <NavItem key={item.id} item={item} currentRoute={currentRoute} onNavigate={handleNav} />
            )
          )}
        </nav>

        <div className="p-2.5 border-t border-gray-100 dark:border-slate-800 flex-shrink-0">
          <button
            onClick={() => navigate('/logout')}
            className="w-full flex items-center gap-2.5 pl-3.5 pr-3 py-2 rounded-md text-[13px] text-ink-soft dark:text-slate-400 hover:bg-red-light dark:hover:bg-red/10 hover:text-red transition"
          >
            <i className="fas fa-sign-out-alt w-4 text-center text-[13px]"></i> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
