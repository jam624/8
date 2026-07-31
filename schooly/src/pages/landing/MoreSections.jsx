const WHY = [
  ['shield-alt', 'Bank-Grade Security', 'Your school data is encrypted and protected with enterprise-level security protocols.'],
  ['mobile-alt', 'Works on Any Device', 'Fully responsive — access from phones, tablets, or computers seamlessly.'],
  ['headset', '24/7 Support', 'Our local Nigerian support team is available round the clock to help.'],
  ['plug', 'Easy Integration', 'Built to connect with payment gateways, SMS providers, and more.'],
];

export function WhyChooseUs() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-green-light text-green-dark text-xs font-bold px-3 py-1.5 rounded-full"><i className="fas fa-trophy"></i> Why Choose Us</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-4 mb-4">Built for Nigerian Schools, by Educators</h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            We understand the unique challenges Nigerian schools face. Our platform is localized, reliable, and designed to work even with unstable internet connections.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {WHY.map(([icon, title, body]) => (
              <div key={title}>
                <div className="w-10 h-10 rounded-lg bg-green-light text-green flex items-center justify-center mb-3"><i className={`fas fa-${icon}`}></i></div>
                <h4 className="font-bold text-sm text-gray-800 mb-1.5">{title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
        <img src="https://images.pexels.com/photos/3766706/pexels-photo-3766706.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Teacher in classroom" className="rounded-2xl w-full h-[420px] object-cover shadow-lg" />
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-20">
      <div className="max-w-5xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 bg-green-light text-green-dark text-xs font-bold px-3 py-1.5 rounded-full"><i className="fas fa-envelope"></i> Contact</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-4">Get in Touch</h2>
          <p className="text-gray-500 mt-3 text-sm">Have questions? Our team is ready to help your school get started.</p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6 text-center">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-11 h-11 rounded-lg bg-green-light text-green flex items-center justify-center mx-auto mb-3"><i className="fas fa-phone"></i></div>
            <h4 className="font-bold text-sm text-gray-800">Call Us</h4>
            <p className="text-xs text-gray-500 mt-1">+234 801 234 5678</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-11 h-11 rounded-lg bg-blue-light text-blue flex items-center justify-center mx-auto mb-3"><i className="fas fa-envelope"></i></div>
            <h4 className="font-bold text-sm text-gray-800">Email Us</h4>
            <p className="text-xs text-gray-500 mt-1">info@smis.edu.ng</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="w-11 h-11 rounded-lg bg-amber-light text-amber flex items-center justify-center mx-auto mb-3"><i className="fas fa-map-marker-alt"></i></div>
            <h4 className="font-bold text-sm text-gray-800">Visit Us</h4>
            <p className="text-xs text-gray-500 mt-1">123 Education Avenue, Lagos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
