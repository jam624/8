import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 font-extrabold text-white mb-4">
              <div className="w-9 h-9 rounded-lg bg-green text-white flex items-center justify-center"><i className="fas fa-graduation-cap"></i></div>
              Schooly
            </div>
            <p className="text-sm leading-relaxed">A comprehensive school management platform built for Nigerian schools.</p>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href="#hero">Home</a><a href="#about">About</a><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#contact">Contact</a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Portals</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <span className="cursor-pointer hover:text-white" onClick={() => navigate('/auth/student')}>Student Login</span>
              <span className="cursor-pointer hover:text-white" onClick={() => navigate('/auth/staff')}>Staff Login</span>
              <span className="cursor-pointer hover:text-white" onClick={() => navigate('/auth/admin')}>Admin Login</span>
              <span className="cursor-pointer text-green-400 font-bold hover:text-green-300" onClick={() => navigate('/register')}><i className="fas fa-school mr-1.5"></i>Register School</span>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-4">Legal</h4>
            <div className="flex flex-col gap-2.5 text-sm">
              <a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Cookie Policy</a><a href="#">NDPR Compliance</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs">
          <p>&copy; 2026 Schooly. All rights reserved. Made with <i className="fas fa-heart text-green"></i> in Nigeria.</p>
          <p className="text-white/20">v2.0.0</p>
        </div>
      </div>
    </footer>
  );
}
