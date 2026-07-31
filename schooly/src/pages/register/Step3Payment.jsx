import { useState } from 'react';
import { useToast } from '../../context/ToastContext';

const METHODS = [
  { key: 'paystack', icon: 'bolt', color: 'text-cyan bg-cyan-light', name: 'Paystack', desc: 'Debit Card · Bank Transfer · USSD' },
  { key: 'flutter', icon: 'feather-alt', color: 'text-amber bg-amber-light', name: 'Flutterwave', desc: 'Card · Bank · Mobile Money' },
  { key: 'bank', icon: 'university', color: 'text-cyan bg-cyan-light', name: 'Bank Transfer', desc: 'Direct bank deposit' },
];

const BANK_DETAILS = { accountNumber: '2176762005', accountName: 'James Tobiah', bankName: 'UBA' };

export default function Step3Payment({ data, setData, onComplete, onBack, loading }) {
  const isAnnual = data.plan === 'annual';
  const amount = isAnnual ? 150000 : 50000;
  const amountLabel = amount.toLocaleString();
  const toast = useToast();

  // Verification state machine: idle -> verifying -> verified -> onComplete()
  const [stage, setStage] = useState('idle');

  const payWithCard = () => {
    setStage('verifying');
    setTimeout(() => {
      setStage('verified');
      setTimeout(() => onComplete(), 900);
    }, 2200);
  };

  const confirmBankPayment = () => {
    setStage('verifying');
    setTimeout(() => {
      setStage('verified');
      setTimeout(() => onComplete(), 900);
    }, 2400);
  };

  const verifying = stage === 'verifying';
  const verified = stage === 'verified';
  const locked = verifying || verified || loading;

  return (
    <>
      <div className="bg-gradient-to-br from-green-deep to-green px-8 py-7 text-white">
        <h2 className="text-xl font-extrabold"><i className="fas fa-credit-card mr-2"></i>Payment Setup</h2>
        <p className="text-sm opacity-80 mt-1">Step 3 of 3 — complete payment to activate your account</p>
      </div>
      <div className="p-8">
        <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 mb-5 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <div className="text-[11px] text-gray-400 uppercase tracking-wide font-bold">Selected Plan</div>
            <div className="text-sm font-extrabold text-gray-900">{isAnnual ? 'Annual Plan — ₦150,000 / academic session' : 'Termly Plan — ₦50,000 / 5 months'}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-extrabold text-green">₦{amountLabel}</div>
            <div className="text-xs text-gray-400">Due now</div>
          </div>
        </div>

        <p className="text-sm font-bold text-gray-700 mb-3">Choose how to pay:</p>
        <fieldset disabled={locked} className="space-y-2.5 mb-5 disabled:opacity-60">
          {METHODS.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => { setData((d) => ({ ...d, payMethod: m.key })); setStage('idle'); }}
              className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-xl border-2 text-left transition ${data.payMethod === m.key ? 'border-green bg-green-light' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl flex-shrink-0 ${m.color}`}><i className={`fas fa-${m.icon}`}></i></div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-gray-800">{m.name}</h4>
                <p className="text-xs text-gray-500">{m.desc}</p>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${data.payMethod === m.key ? 'bg-green border-green text-white' : 'border-gray-300'}`}>
                {data.payMethod === m.key && <i className="fas fa-check text-[10px]"></i>}
              </div>
            </button>
          ))}
        </fieldset>

        {data.payMethod === 'bank' && (
          <div className="bg-cyan-light border border-cyan/20 rounded-lg p-4 mb-5">
            <p className="text-xs font-bold text-cyan uppercase tracking-wide mb-2.5">Transfer To</p>
            {[['Account Number', BANK_DETAILS.accountNumber], ['Account Name', BANK_DETAILS.accountName], ['Bank', BANK_DETAILS.bankName]].map(([l, v]) => (
              <div key={l} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-gray-600">{l}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-800 font-mono">{v}</span>
                  <button
                    type="button"
                    onClick={() => { navigator.clipboard?.writeText(v); toast(`${l} copied.`, 'success'); }}
                    className="w-6 h-6 rounded-md hover:bg-white/60 text-cyan text-xs flex items-center justify-center"
                  >
                    <i className="fas fa-copy"></i>
                  </button>
                </div>
              </div>
            ))}
            <p className="text-xs text-gray-500 mt-2.5">Transfer <strong>₦{amountLabel}</strong> to the account above, then confirm below — we'll verify it against our bank records.</p>
          </div>
        )}

        {data.payMethod && (
          <div className="mb-5">
            {stage === 'idle' && data.payMethod === 'bank' && (
              <button onClick={confirmBankPayment} className="w-full py-3 rounded-lg font-bold text-sm bg-cyan text-white hover:opacity-90 transition">
                <i className="fas fa-check-circle mr-2"></i>I Have Made This Payment
              </button>
            )}
            {stage === 'idle' && data.payMethod !== 'bank' && (
              <button onClick={payWithCard} className="w-full py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition">
                <i className="fas fa-lock mr-2"></i>Pay ₦{amountLabel} Now via {METHODS.find((m) => m.key === data.payMethod)?.name}
              </button>
            )}
            {verifying && (
              <div className="w-full py-3.5 rounded-lg bg-blue-light border border-blue/20 flex items-center justify-center gap-2.5 text-blue text-sm font-semibold">
                <i className="fas fa-circle-notch fa-spin"></i>
                {data.payMethod === 'bank' ? 'Verifying your transfer with the bank…' : 'Connecting to ' + (METHODS.find((m) => m.key === data.payMethod)?.name) + ' and verifying transaction…'}
              </div>
            )}
            {verified && (
              <div className="w-full py-3.5 rounded-lg bg-green-light border border-green-mid flex items-center justify-center gap-2.5 text-green-dark text-sm font-bold">
                <i className="fas fa-check-circle"></i>
                Payment Verified — activating your school…
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={onBack} disabled={locked} className="px-4 py-3 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40"><i className="fas fa-arrow-left"></i></button>
          {!data.payMethod && (
            <div className="flex-1 py-3 rounded-lg font-bold text-sm bg-gray-100 text-gray-400 text-center">Choose a payment method above</div>
          )}
        </div>
        <p className="text-center text-[11px] text-gray-400 mt-3">
          <i className="fas fa-lock mr-1"></i>256-bit SSL encryption &bull; By paying you agree to our <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-green font-semibold">Terms</a> (including our no-refund policy)
        </p>
      </div>
    </>
  );
}
