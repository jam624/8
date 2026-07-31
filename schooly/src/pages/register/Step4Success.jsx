import { useNavigate } from 'react-router-dom';
import { PLATFORM_DOMAIN } from '../../data/db';

export default function Step4Success({ data, school }) {
  const navigate = useNavigate();
  const isAnnual = data.plan === 'annual';
  const renewDate = new Date(school.subscription.renewDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const siteUrl = `${school.info.slug}.${PLATFORM_DOMAIN}`;
  const previewPath = `/site/${school.info.slug}`;

  return (
    <div className="p-10 text-center">
      <div className="w-20 h-20 rounded-full bg-green-light text-green flex items-center justify-center text-3xl mx-auto mb-6">
        <i className="fas fa-check"></i>
      </div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-2.5">Congratulations — Your School is Ready!</h2>
      <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
        Payment confirmed. Your school is now <strong>fully active</strong>, and your school's own website is live.
      </p>
      <div className="inline-flex items-center gap-2 bg-green-light border border-green-mid px-5 py-2 rounded-full text-sm font-bold text-green my-5">
        <i className="fas fa-calendar-check"></i>
        {isAnnual ? `Session active until: ${renewDate}` : `Term active until: ${renewDate}`}
      </div>

      <div className="bg-white border-2 border-green rounded-2xl p-5 max-w-sm mx-auto shadow-lg mb-6">
        <div className="text-xs text-gray-400 uppercase tracking-wide font-bold mb-1.5">Your School's Website</div>
        <div className="flex items-center gap-2 justify-center">
          <i className="fas fa-globe text-green"></i>
          <code className="text-base font-extrabold text-gray-800">{siteUrl}</code>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 text-left max-w-sm mx-auto shadow-lg mb-6">
        <div className="flex items-center gap-2.5 mb-4 pb-3.5 border-b border-gray-100">
          <div className="w-9 h-9 rounded-lg bg-green-light text-green flex items-center justify-center"><i className="fas fa-key"></i></div>
          <div className="text-sm font-bold text-gray-800">Your Login Credentials</div>
        </div>
        {[
          ['School Name', school.info.name],
          ['School ID', school.info.id],
          ['Admin Email', school.info.email],
        ].map(([label, val]) => (
          <div key={label} className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="text-sm font-bold text-gray-800 font-mono bg-gray-50 px-2 py-0.5 rounded">{val}</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
        <i className="fas fa-info-circle mr-1"></i>Use the "Portal Login" button on your website to sign in to your dashboard, where you can customize your site, add students and staff, and more.
      </p>

      <button
        onClick={() => navigate(previewPath)}
        className="px-6 py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition"
      >
        <i className="fas fa-external-link-alt mr-2"></i>Go to My Website
      </button>
    </div>
  );
}
