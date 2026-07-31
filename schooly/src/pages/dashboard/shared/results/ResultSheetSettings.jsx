import { useState } from 'react';
import PageHeader from '../../../../components/PageHeader';
import Card from '../../../../components/Card';
import { getResultConfig } from '../../../../data/resultConfig';
import { useAuth } from '../../../../context/AuthContext';
import { useToast } from '../../../../context/ToastContext';

function ToggleField({ label, value, onChange }) {
  return (
    <div className="text-center">
      <div className="text-xs font-semibold text-gray-500 mb-2">{label}</div>
      <select value={value ? 'enabled' : 'disabled'} onChange={(e) => onChange(e.target.value === 'enabled')} className="w-full px-2 py-2 rounded-lg border border-gray-200 text-sm text-center">
        <option value="enabled">enabled</option>
        <option value="disabled">disabled</option>
      </select>
    </div>
  );
}

export default function ResultSheetSettings() {
  const { user } = useAuth();
  const toast = useToast();
  const cfg = getResultConfig(user?.schoolId || 'SCH001');
  const [settings, setSettings] = useState(cfg.sheetSettings);
  const [logo, setLogo] = useState(cfg.sheetSettings.logo);
  const [stamp, setStamp] = useState(cfg.sheetSettings.stampByTerm['3rd_term_2025_2026'] || '');

  const set = (k) => (v) => { setSettings((s) => ({ ...s, [k]: v })); toast(`${k} ${v ? 'enabled' : 'disabled'}.`, 'success'); };

  const pickImage = (setter) => {
    const url = window.prompt('Paste an image URL for this (in a real deployment this would be a file upload):');
    if (url) { setter(url); toast('Image updated.', 'success'); }
  };

  return (
    <div>
      <PageHeader title="Result Sheet Settings" />
      <Card className="mb-6">
        <div className="flex flex-wrap gap-8">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-2">Result sheet logo</p>
            <div className="w-24 h-24 rounded-full border border-gray-200 flex items-center justify-center bg-gray-50 mb-2 overflow-hidden mx-auto">
              {logo ? <img src={logo} alt="logo" className="w-full h-full object-cover" /> : <i className="fas fa-image text-2xl text-gray-300"></i>}
            </div>
            <button onClick={() => pickImage(setLogo)} className="text-xs font-semibold text-white bg-green px-3 py-1.5 rounded-lg">Change logo</button>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">Result sheet stamp</p>
            <p className="text-[11px] text-red font-semibold mb-1">3rd_term_2025_2026</p>
            <div className="w-24 h-24 rounded-full border border-gray-200 flex items-center justify-center bg-gray-50 mb-2 overflow-hidden mx-auto">
              {stamp ? <img src={stamp} alt="stamp" className="w-full h-full object-cover" /> : <i className="fas fa-stamp text-2xl text-gray-300"></i>}
            </div>
            <button onClick={() => pickImage(setStamp)} className="text-xs font-semibold text-white bg-green px-3 py-1.5 rounded-lg">Change stamp</button>
          </div>
        </div>
      </Card>

      <Card className="mb-6">
        <h4 className="text-sm font-bold text-gray-700 mb-1">Report Card Ranking Style</h4>
        <p className="text-xs text-gray-400 mb-4">Some schools report class position (1st, 2nd, 3rd...), others report a letter grade (A+, A, B+...), and some show both. Choose what appears on your report cards — the actual grade labels are set in <strong>Manage Grading</strong>.</p>
        <div className="grid grid-cols-2 gap-4 max-w-sm">
          <ToggleField label="Show Position" value={settings.showPosition} onChange={set('showPosition')} />
          <ToggleField label="Show Grade" value={settings.showGrade} onChange={set('showGrade')} />
        </div>
      </Card>

      <Card>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <ToggleField label="School Logo" value={settings.schoolLogo} onChange={set('schoolLogo')} />
          <ToggleField label="Student Passport" value={settings.studentPassport} onChange={set('studentPassport')} />
          <ToggleField label="Student Weight" value={settings.studentWeight} onChange={set('studentWeight')} />
          <ToggleField label="Arm Alternative" value={settings.armAlternative} onChange={set('armAlternative')} />
          <ToggleField label="Decimal Point" value={settings.decimalPoint} onChange={set('decimalPoint')} />
        </div>
      </Card>
    </div>
  );
}
