import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { DB } from '../data/db';
import { SECTION_LABELS } from '../data/resultConfig';
import { ROLE_LABELS } from '../data/menus';
import { Avatar } from './Misc';

export default function Topbar({ role, user, onMenuClick, dark, onToggleDark }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifs, setNotifs] = useState(DB.notifications);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setNotifOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const parts = location.pathname.replace(/^\//, '').split('/');
  const unread = notifs.filter((n) => !n.read).length;

  const settingsRoute = { student: 'student/settings', staff: 'staff/settings', school_admin: 'school/settings', platform_admin: 'platform/config', admin: 'admin/settings' }[role];
  const profileRoute = { student: 'student/profile', staff: 'staff/settings', school_admin: 'school/settings', platform_admin: 'platform/users', admin: 'admin/settings' }[role];

  return (
    <div className="sticky top-0 z-30 flex items-center justify-between gap-4 h-16 px-4 md:px-6 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-gray-100 dark:border-slate-800">
      <div className="flex items-center gap-3 min-w-0">
        <button onClick={onMenuClick} className="md:hidden w-9 h-9 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center justify-center text-gray-600 dark:text-slate-400">
          <i className="fas fa-bars"></i>
        </button>
        {user?.section && (
          <span className="hidden sm:inline-flex items-center gap-1.5 bg-green-light dark:bg-green/15 text-green-dark dark:text-green text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0">
            <i className="fas fa-layer-group text-[10px]"></i>{SECTION_LABELS[user.section]}
          </span>
        )}
        <nav className="hidden sm:flex items-center gap-2 text-sm text-gray-400 dark:text-slate-500 min-w-0">
          <i className="fas fa-home text-gray-300 dark:text-slate-600"></i>
          {parts.map((p, i) => (
            <span key={i} className="flex items-center gap-2 truncate">
              <i className="fas fa-chevron-right text-[9px]"></i>
              <span className={i === parts.length - 1 ? 'text-gray-700 dark:text-slate-200 font-medium truncate' : 'truncate'}>
                {p.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
              </span>
            </span>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-2 md:gap-3" ref={ref}>
        <div className="hidden lg:flex items-center gap-2 bg-gray-50 dark:bg-slate-800 rounded-lg px-3 py-2 w-56">
          <i className="fas fa-search text-gray-400 text-xs"></i>
          <input placeholder="Search anything..." className="bg-transparent text-sm outline-none flex-1 min-w-0 dark:text-slate-200 dark:placeholder:text-slate-500" />
        </div>

        <button onClick={onToggleDark} className="w-9 h-9 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-slate-400">
          <i className={`fas fa-${dark ? 'sun' : 'moon'}`}></i>
        </button>

        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setNotifOpen((o) => !o); setProfileOpen(false); }}
            className="relative w-9 h-9 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 flex items-center justify-center text-gray-500 dark:text-slate-400"
          >
            <i className="fas fa-bell"></i>
            {unread > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red"></span>}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-slate-700">
                <h4 className="font-semibold text-sm dark:text-slate-100">Notifications</h4>
                <span className="text-xs text-gray-400 dark:text-slate-500">{unread} new</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifs.map((n) => (
                  <div key={n.id} className={`flex gap-3 px-4 py-3 border-b border-gray-50 dark:border-slate-700/60 ${!n.read ? 'bg-green-light/30 dark:bg-green/10' : ''}`}>
                    <div className="w-8 h-8 rounded-full bg-green-light text-green flex items-center justify-center text-xs flex-shrink-0">
                      <i className={`fas fa-${n.ico}`}></i>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-gray-700 dark:text-slate-200">{n.txt}</p>
                      <span className="text-xs text-gray-400 dark:text-slate-500">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setNotifs((ns) => ns.map((n) => ({ ...n, read: true })))}
                className="w-full text-center text-sm text-green font-medium py-3 hover:bg-gray-50 dark:hover:bg-slate-700"
              >
                Mark all as read
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <div
            onClick={(e) => { e.stopPropagation(); setProfileOpen((o) => !o); setNotifOpen(false); }}
            className="flex items-center gap-2 cursor-pointer pl-1 pr-2 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
          >
            <Avatar name={user?.fullName || 'User'} photo={user?.photo} size={8} color={role === 'platform_admin' ? 'bg-purple' : 'bg-green'} />
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-gray-800 dark:text-slate-100 leading-tight">{user?.fullName || 'User'}</div>
              <div className="text-[11px] text-gray-400 dark:text-slate-500 leading-tight">{ROLE_LABELS[role] || role}</div>
            </div>
            <i className="fas fa-chevron-down text-[10px] text-gray-400 hidden md:block"></i>
          </div>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden py-1.5">
              <div className="px-4 py-2.5 border-b border-gray-100 dark:border-slate-700 mb-1">
                <div className="text-sm font-semibold text-gray-800 dark:text-slate-100">{user?.fullName}</div>
                <div className="text-xs text-gray-400 dark:text-slate-500">{ROLE_LABELS[role] || role}</div>
              </div>
              <div onClick={() => { navigate('/' + profileRoute); setProfileOpen(false); }} className="px-4 py-2 text-sm text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2">
                <i className="fas fa-user w-4 text-gray-400"></i> My Profile
              </div>
              <div onClick={() => { navigate('/' + settingsRoute); setProfileOpen(false); }} className="px-4 py-2 text-sm text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2">
                <i className="fas fa-cog w-4 text-gray-400"></i> Settings
              </div>
              <div className="border-t border-gray-100 dark:border-slate-700 mt-1 pt-1">
                <div onClick={() => navigate('/logout')} className="px-4 py-2 text-sm text-red hover:bg-red-light dark:hover:bg-red/10 cursor-pointer flex items-center gap-2">
                  <i className="fas fa-sign-out-alt w-4"></i> Sign Out
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
