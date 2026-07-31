import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Step1Info from './Step1Info';
import Step2Plan from './Step2Plan';
import Step3Payment from './Step3Payment';
import Step4Success from './Step4Success';
import { registerSchool } from '../../data/tenantStore';

const STEPS = [
  { n: 1, label: 'School Info' },
  { n: 2, label: 'Plan' },
  { n: 3, label: 'Payment' },
];

export default function RegisterWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [newSchool, setNewSchool] = useState(null);
  const [data, setData] = useState({
    schoolName: '', slug: '', slugTouched: false, matricInitials: '', initialsTouched: false, schoolType: 'Primary & Secondary', city: '', state: 'Lagos', address: '',
    email: '', phone: '', fname: '', lname: '', pass: '', pass2: '',
    plan: 'annual', payMethod: '',
  });

  const complete = () => {
    setLoading(true);
    setTimeout(() => {
      const school = registerSchool(data);
      setNewSchool(school);
      setLoading(false);
      setStep(4);
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-light via-white to-blue-light/40 flex flex-col">
      <div className="px-5 h-16 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur border-b border-gray-100 z-10">
        <div onClick={() => navigate('/')} className="flex items-center gap-2.5 font-extrabold text-gray-800 cursor-pointer">
          <div className="w-9 h-9 rounded-lg bg-green text-white flex items-center justify-center"><i className="fas fa-graduation-cap"></i></div>
          Schooly
        </div>
        <button onClick={() => navigate('/')} className="text-sm text-gray-500 hover:text-gray-800"><i className="fas fa-times mr-1.5"></i>Cancel</button>
      </div>

      {step <= 3 && (
        <div className="flex items-center justify-center gap-0 max-w-lg mx-auto w-full px-6 mt-8">
          {STEPS.map((s, i) => (
            <div key={s.n} className="flex-1 flex flex-col items-center relative">
              {i > 0 && <div className={`absolute top-5 right-1/2 w-full h-0.5 -z-10 ${step > s.n - 1 ? 'bg-green' : 'bg-gray-200'}`}></div>}
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm font-bold transition ${step >= s.n ? 'bg-green border-green text-white' : 'bg-white border-gray-200 text-gray-400'}`}>
                {step > s.n ? <i className="fas fa-check"></i> : s.n}
              </div>
              <span className={`text-[11px] font-semibold mt-2 ${step >= s.n ? 'text-green' : 'text-gray-400'}`}>{s.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="flex-1 flex items-start justify-center p-6 pb-16">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-xl w-full max-w-xl overflow-hidden">
          {step === 1 && <Step1Info data={data} setData={setData} onNext={() => setStep(2)} />}
          {step === 2 && <Step2Plan data={data} setData={setData} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
          {step === 3 && <Step3Payment data={data} setData={setData} onComplete={complete} onBack={() => setStep(2)} loading={loading} />}
          {step === 4 && newSchool && <Step4Success data={data} school={newSchool} />}
        </div>
      </div>
    </div>
  );
}
