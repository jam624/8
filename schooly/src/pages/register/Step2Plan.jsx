export default function Step2Plan({ data, setData, onNext, onBack }) {
  const isAnnual = data.plan === 'annual';

  return (
    <>
      <div className="bg-gradient-to-br from-green-deep to-green px-8 py-7 text-white">
        <h2 className="text-xl font-extrabold"><i className="fas fa-crown mr-2"></i>Choose Your Plan</h2>
        <p className="text-sm opacity-80 mt-1">Step 2 of 3 — pick what works best for your school</p>
      </div>
      <div className="p-8">
        <div className="grid grid-cols-2 gap-3.5 mb-5">
          <div
            onClick={() => setData((d) => ({ ...d, plan: 'termly' }))}
            className={`relative border-2 rounded-2xl p-5 cursor-pointer transition ${data.plan === 'termly' ? 'border-green bg-green-light/40' : 'border-gray-200 hover:border-gray-300'}`}
          >
            <span className="absolute -top-2.5 left-4 bg-gray-700 text-white text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wide">TERMLY</span>
            <div className="text-xl font-extrabold text-gray-900 mt-2">₦50,000</div>
            <div className="text-xs text-gray-400 mb-3">per term (5 months)</div>
            <div className="text-sm font-semibold text-gray-600 mb-1.5">One full term of access</div>
            <div className="text-xs text-gray-400">Pay again when the term ends.</div>
            {data.plan === 'termly' && <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-green text-white flex items-center justify-center text-xs"><i className="fas fa-check"></i></div>}
          </div>
          <div
            onClick={() => setData((d) => ({ ...d, plan: 'annual' }))}
            className={`relative border-2 rounded-2xl p-5 cursor-pointer transition bg-gradient-to-br from-green-light to-white ${data.plan === 'annual' ? 'border-green' : 'border-gray-200 hover:border-green/50'}`}
          >
            <span className="absolute -top-2.5 left-4 bg-green text-white text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wide">BEST VALUE</span>
            <div className="text-xl font-extrabold text-green mt-2">₦150,000</div>
            <div className="text-xs text-gray-400 mb-3">per year (full academic session)</div>
            <div className="text-sm font-semibold text-gray-600 mb-1">One full session of access</div>
            <div className="text-xs text-green font-bold">Cheaper than paying per term</div>
            {data.plan === 'annual' && <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-green text-white flex items-center justify-center text-xs"><i className="fas fa-check"></i></div>}
          </div>
        </div>

        <div className="bg-green-light border border-green-mid rounded-xl px-4 py-3.5 mb-6 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5">
            <i className="fas fa-check-circle text-green text-lg"></i>
            <div>
              <div className="text-sm font-bold text-gray-800">{isAnnual ? 'Annual Plan — ₦150,000 / academic session' : 'Termly Plan — ₦50,000 / 5 months'}</div>
              <div className="text-xs text-gray-500">School Management Pro — All Features</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-extrabold text-green">{isAnnual ? '₦150,000' : '₦50,000'}</div>
            <div className="text-[11px] text-gray-400">Payment activates your account</div>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onBack} className="px-4 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"><i className="fas fa-arrow-left"></i></button>
          <button onClick={onNext} className="flex-1 py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition">
            <i className="fas fa-credit-card mr-2"></i>Continue to Payment Setup
          </button>
        </div>
      </div>
    </>
  );
}
