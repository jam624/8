import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginPortalModal from '../../components/LoginPortalModal';

const LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export default function LandingNav() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 h-16">
        <div className="flex items-center gap-2.5 font-extrabold text-gray-800">
          <div className="w-9 h-9 rounded-lg bg-green text-white flex items-center justify-center">
            <i className="fas fa-graduation-cap"></i>
          </div>
          Schooly
        </div>
        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-600">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-green transition">{l.label}</a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <button onClick={() => setLoginOpen(true)} className="px-4 py-2.5 rounded-lg text-sm font-semibold text-green border border-green/30 hover:bg-green-light transition">
            <i className="fas fa-sign-in-alt mr-1.5"></i>Login
          </button>
          <button onClick={() => navigate('/register')} className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-amber hover:bg-amber/90 transition">
            <i className="fas fa-plus-circle mr-1.5"></i>Register Your School
          </button>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="lg:hidden w-9 h-9 flex items-center justify-center text-gray-600">
          <i className={`fas fa-${open ? 'times' : 'bars'}`}></i>
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-gray-100 px-5 py-4 flex flex-col gap-3 bg-white">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-semibold text-gray-600">{l.label}</a>
          ))}
          <button onClick={() => { setOpen(false); setLoginOpen(true); }} className="px-4 py-2.5 rounded-lg text-sm font-semibold text-green border border-green/30">Login</button>
          <button onClick={() => navigate('/register')} className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-amber">Register Your School</button>
        </div>
      )}

      <LoginPortalModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </div>
  );
}
