import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginPortalModal from '../../components/LoginPortalModal';

export default function Hero() {
  const navigate = useNavigate();
  const [loginOpen, setLoginOpen] = useState(false);
  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-green-light/50 to-white">
      <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-green-light text-green-dark text-xs font-bold px-3.5 py-1.5 rounded-full">
            <i className="fas fa-star"></i> Nigeria's #1 School Management System
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5 leading-tight">
            Schooly Management for a <span className="text-green">Better Tomorrow</span>
          </h1>
          <p className="text-gray-500 text-base mt-5 max-w-lg">
            A comprehensive, modern school information system for Nigerian schools — manage students, results, fees, attendance and more from one powerful platform.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <button onClick={() => setLoginOpen(true)} className="px-5 py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition shadow-sm">
              <i className="fas fa-sign-in-alt mr-2"></i>Login to Portal
            </button>
            <button onClick={() => navigate('/register')} className="px-5 py-3 rounded-lg font-bold text-sm text-white bg-amber hover:bg-amber/90 transition">
              <i className="fas fa-plus-circle mr-2"></i>Register Your School
            </button>
          </div>
          <LoginPortalModal open={loginOpen} onClose={() => setLoginOpen(false)} />
          <div className="grid grid-cols-4 gap-4 mt-10 max-w-md">
            {[['15k+', 'Students'], ['1,200+', 'Staff Users'], ['300+', 'Schools'], ['98%', 'Satisfaction']].map(([n, l]) => (
              <div key={l}>
                <h3 className="text-xl font-extrabold text-gray-800">{n}</h3>
                <p className="text-xs text-gray-400">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <img src="https://images.pexels.com/photos/12804469/pexels-photo-12804469.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Nigerian school students smiling outside" className="w-full h-[420px] object-cover" />
          </div>
          <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-3.5 flex items-center gap-3 w-56">
            <div className="w-10 h-10 rounded-lg bg-green-light text-green flex items-center justify-center"><i className="fas fa-check-circle"></i></div>
            <div><p className="text-xs font-bold text-gray-800">Attendance Taken</p><span className="text-[11px] text-gray-400">All 42 students</span></div>
          </div>
          <div className="absolute bottom-24 -left-6 bg-white rounded-xl shadow-lg p-3.5 flex items-center gap-3 w-56">
            <div className="w-10 h-10 rounded-lg bg-amber-light text-amber flex items-center justify-center"><i className="fas fa-wallet"></i></div>
            <div><p className="text-xs font-bold text-gray-800">₦120,000 Paid</p><span className="text-[11px] text-gray-400">Fee Confirmed</span></div>
          </div>
          <div className="absolute bottom-4 right-6 bg-white rounded-xl shadow-lg p-3.5 flex items-center gap-3 w-48">
            <div className="w-10 h-10 rounded-lg bg-blue-light text-blue flex items-center justify-center"><i className="fas fa-chart-line"></i></div>
            <div><p className="text-xs font-bold text-gray-800">GPA: 4.25</p><span className="text-[11px] text-gray-400">Top of class</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
