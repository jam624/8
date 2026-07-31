import { useState } from 'react';
import { DB } from '../../data/db';
import LoginPortalModal from '../../components/LoginPortalModal';
import CareersSection from './CareersSection';
import AdmissionsSection from './AdmissionsSection';

export default function SchoolMicrosite({ school }) {
  const { info, settings, publicPage: p } = school;
  const color = settings.color || '#008753';
  const sections = p.sections || {};
  const [loginModal, setLoginModal] = useState({ open: false, presetRole: null });
  const openLogin = (presetRole = null) => setLoginModal({ open: true, presetRole });

  return (
    <div className="min-h-screen bg-white" style={{ '--tenant-color': color }}>
      {/* Nav */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 h-16">
          <div className="flex items-center gap-2.5 font-extrabold text-gray-800">
            <div className="w-9 h-9 rounded-lg text-white flex items-center justify-center" style={{ background: color }}>
              <i className={`fas fa-${settings.logo || 'graduation-cap'}`}></i>
            </div>
            <span className="truncate max-w-[220px]">{info.name}</span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-gray-600">
            {sections.about !== false && <a href="#about" className="hover:opacity-70">About</a>}
            {sections.programs !== false && <a href="#programs" className="hover:opacity-70">Programs</a>}
            {sections.gallery !== false && <a href="#gallery" className="hover:opacity-70">Gallery</a>}
            {sections.admissions !== false && <a href="#admissions" className="hover:opacity-70">Admissions</a>}
            {sections.careers !== false && <a href="#careers" className="hover:opacity-70">Careers</a>}
            {sections.contact !== false && <a href="#contact" className="hover:opacity-70">Contact</a>}
          </nav>
          <button
            onClick={() => openLogin(null)}
            className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition"
            style={{ background: color }}
          >
            <i className="fas fa-sign-in-alt mr-1.5"></i>Portal Login
          </button>
        </div>
      </div>

      {/* Hero */}
      {sections.hero !== false && (
        <section className="relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${color}14, white)` }}>
          <div className="max-w-7xl mx-auto px-5 py-16 md:py-24 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-1.5 rounded-full" style={{ background: color + '1a', color }}>
                <i className="fas fa-map-marker-alt"></i> {info.city}, Nigeria
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-5 leading-tight">{p.heroTitle}</h1>
              <p className="text-gray-500 text-base mt-5 max-w-lg">{p.heroSubtitle}</p>
              <div className="flex flex-wrap gap-3 mt-8">
                <button
                  onClick={() => openLogin('student')}
                  className="px-5 py-3 rounded-lg font-bold text-sm text-white transition"
                  style={{ background: color }}
                >
                  <i className="fas fa-user-graduate mr-2"></i>Student Login
                </button>
                <a href="#contact" className="px-5 py-3 rounded-lg font-bold text-sm bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition">
                  <i className="fas fa-envelope mr-2"></i>Contact Us
                </a>
              </div>
              {p.stats?.length > 0 && (
                <div className="grid grid-cols-4 gap-4 mt-10 max-w-md">
                  {p.stats.map(([n, l]) => (
                    <div key={l}><h3 className="text-xl font-extrabold text-gray-800">{n}</h3><p className="text-xs text-gray-400">{l}</p></div>
                  ))}
                </div>
              )}
            </div>
            {p.heroImage && (
              <div className="hidden lg:block rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <img src={p.heroImage} alt={info.name} className="w-full h-[420px] object-cover" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* About */}
      {sections.about !== false && (
        <section id="about" className="bg-white py-20">
          <div className="max-w-4xl mx-auto px-5 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}>
              <i className="fas fa-info-circle"></i> About Us
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-4 mb-4">About {info.name}</h2>
            <p className="text-gray-500 leading-relaxed">{p.aboutText}</p>
          </div>
        </section>
      )}

      {/* Programs */}
      {sections.programs !== false && p.programs?.length > 0 && (
        <section id="programs" className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-5">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}><i className="fas fa-book"></i> Programs</span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-4">What We Offer</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {p.programs.map((pr) => (
                <div key={pr.title} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center text-lg mb-4" style={{ background: color + '1a', color }}><i className={`fas fa-${pr.icon}`}></i></div>
                  <h3 className="font-bold text-sm text-gray-800 mb-2">{pr.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{pr.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Announcements */}
      {sections.announcements !== false && p.announcementsVisible && (
        <section className="bg-white py-20">
          <div className="max-w-5xl mx-auto px-5">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}><i className="fas fa-bullhorn"></i> News</span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-4">Latest from {info.name}</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {DB.announcements.slice(0, 4).map((a) => (
                <div key={a.id} className="border border-gray-100 rounded-xl p-5 hover:shadow-sm transition">
                  <h4 className="font-bold text-sm text-gray-800">{a.title}</h4>
                  <p className="text-xs text-gray-500 mt-1.5 line-clamp-2">{a.body}</p>
                  <span className="text-[11px] text-gray-400 mt-2 block">{a.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {sections.gallery !== false && p.gallery?.length > 0 && (
        <section id="gallery" className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-5">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}><i className="fas fa-images"></i> Gallery</span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-4">Life at {info.name}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {p.gallery.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden aspect-square shadow-sm">
                  <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {sections.testimonials !== false && p.testimonials?.length > 0 && (
        <section className="bg-white py-20">
          <div className="max-w-5xl mx-auto px-5">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}><i className="fas fa-quote-right"></i> Testimonials</span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-4">What Our Community Says</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {p.testimonials.map((t) => (
                <div key={t.name} className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <i className="fas fa-quote-left text-2xl mb-3" style={{ color }}></i>
                  <p className="text-sm text-gray-600 italic leading-relaxed">"{t.quote}"</p>
                  <div className="flex items-center gap-3 mt-4">
                    <div className="w-9 h-9 rounded-full text-white flex items-center justify-center text-xs font-bold" style={{ background: color }}>
                      {t.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div><div className="text-sm font-bold text-gray-800">{t.name}</div><div className="text-xs text-gray-400">{t.role}</div></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Admissions */}
      {sections.admissions !== false && <AdmissionsSection school={school} color={color} />}

      {/* Careers */}
      {sections.careers !== false && <CareersSection school={school} color={color} />}

      {/* Contact */}
      {sections.contact !== false && (
        <section id="contact" className="py-20" style={{ background: `linear-gradient(160deg, ${color}0d, white)` }}>
          <div className="max-w-4xl mx-auto px-5 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: color + '1a', color }}><i className="fas fa-envelope"></i> Contact</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-4 mb-10">Get in Touch</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mx-auto mb-3" style={{ background: color + '1a', color }}><i className="fas fa-phone"></i></div>
                <h4 className="font-bold text-sm text-gray-800">Call Us</h4><p className="text-xs text-gray-500 mt-1">{p.contact?.phone}</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mx-auto mb-3" style={{ background: color + '1a', color }}><i className="fas fa-envelope"></i></div>
                <h4 className="font-bold text-sm text-gray-800">Email Us</h4><p className="text-xs text-gray-500 mt-1">{p.contact?.email}</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mx-auto mb-3" style={{ background: color + '1a', color }}><i className="fas fa-map-marker-alt"></i></div>
                <h4 className="font-bold text-sm text-gray-800">Visit Us</h4><p className="text-xs text-gray-500 mt-1">{p.contact?.address}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>&copy; 2026 {info.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Powered by <span className="text-white font-bold">Schooly</span>
          </p>
        </div>
      </footer>

      <LoginPortalModal
        open={loginModal.open}
        onClose={() => setLoginModal({ open: false, presetRole: null })}
        school={school}
        presetRole={loginModal.presetRole}
      />
    </div>
  );
}
