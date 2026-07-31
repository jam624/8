import { useNavigate } from 'react-router-dom';

const PLANS = [
  {
    tag: 'TERMLY', tagColor: 'bg-gray-100 text-gray-600',
    title: 'Termly Plan', price: '₦50,000', period: '/term',
    note: 'Covers one full term (5 months)', desc: 'Pay per term — great if you prefer to pay as you go.',
    features: ['All Core Modules', 'Student & Staff Portal', 'Attendance & Results', 'Fee Management', 'Priority Support'],
    excluded: [],
    cta: 'Get Started', popular: false,
  },
  {
    tag: null, title: 'Annual Plan', price: '₦150,000', period: '/year',
    save: 'Best value — one payment for the full session',
    desc: 'Pay once for the full academic session (12 months).',
    features: ['Everything in Termly', 'Priority 24/7 Support', 'Custom School Branding', 'Timetable Generator', 'Library Management', 'Multi-Campus Support'],
    excluded: [], cta: 'Get Best Value', popular: true,
  },
  {
    tag: 'ENTERPRISE', tagColor: 'bg-purple-light text-purple',
    title: 'Multi-Campus', price: 'Custom', period: '',
    note: 'Tailored to your institution', desc: 'For school groups, chains & tertiary institutions.',
    features: ['Everything in Annual', 'Unlimited Campuses', 'Dedicated Account Manager', 'Custom API Integration', 'SLA Guarantee', 'Staff Training Included'],
    excluded: [], cta: 'Contact Sales', popular: false,
  },
];

export default function Pricing() {
  const navigate = useNavigate();
  return (
    <section id="pricing" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 bg-green-light text-green-dark text-xs font-bold px-3 py-1.5 rounded-full"><i className="fas fa-tags"></i> Pricing</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-4">Plans for Every School Size</h2>
          <p className="text-gray-500 mt-3 text-sm">Simple, transparent pricing — pay per term or save with an annual plan.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((p) => (
            <div
              key={p.title}
              className={`rounded-2xl p-8 flex flex-col ${p.popular ? 'bg-gradient-to-b from-green-deep to-green text-white shadow-xl scale-[1.03] relative' : 'bg-white border border-gray-100 shadow-sm'}`}
            >
              {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber text-white text-[11px] font-bold px-3 py-1 rounded-full">MOST POPULAR</span>}
              {p.tag && <span className={`inline-flex self-start items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full mb-4 ${p.tagColor}`}>{p.tag}</span>}
              <h3 className={`font-extrabold text-lg ${p.popular ? 'text-white' : 'text-gray-900'}`}>{p.title}</h3>
              <div className="flex items-end gap-1 mt-3">
                <span className="text-3xl font-extrabold">{p.price}</span>
                <span className={`text-sm mb-1 ${p.popular ? 'text-white/70' : 'text-gray-400'}`}>{p.period}</span>
              </div>
              {p.save && (
                <div className="text-xs mt-1">
                  <span className={`font-bold ${p.popular ? 'text-green-200' : 'text-green'}`}>{p.save}</span>
                </div>
              )}
              {p.note && <p className={`text-xs font-bold mt-1 ${p.popular ? 'text-white/80' : 'text-gray-500'}`}>{p.note}</p>}
              <p className={`text-sm mt-3 ${p.popular ? 'text-white/70' : 'text-gray-500'}`}>{p.desc}</p>
              <ul className="space-y-2.5 my-6 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm"><i className="fas fa-check-circle text-green-400"></i>{f}</li>
                ))}
                {p.excluded.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${p.popular ? 'text-white/40' : 'text-gray-300'}`}><i className="fas fa-times-circle"></i>{f}</li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/register')}
                className={`w-full py-3 rounded-lg font-bold text-sm transition ${p.popular ? 'bg-white text-green hover:bg-gray-100' : 'border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 text-sm text-gray-500">
          <span><i className="fas fa-lock text-green mr-2"></i>Secure Payments</span>
          <span><i className="fas fa-headset text-green mr-2"></i>24/7 Support</span>
          <span><i className="fas fa-shield-alt text-green mr-2"></i>Your Data, Protected</span>
          <span>
            <i className="fas fa-file-contract text-green mr-2"></i>
            See our <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-green font-semibold hover:underline">Terms</a>
          </span>
        </div>
      </div>
    </section>
  );
}
