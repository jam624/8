import { useParams, Link } from 'react-router-dom';
import { getSchoolBySlug } from '../../data/db';
import SchoolMicrosite from './SchoolMicrosite';

export default function TenantSitePage() {
  const { slug } = useParams();
  const school = getSchoolBySlug(slug);

  if (!school) return <TenantNotFound slug={slug} />;
  return <SchoolMicrosite school={school} />;
}

export function TenantNotFound({ slug }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-red-light text-red flex items-center justify-center text-2xl mx-auto mb-5">
          <i className="fas fa-school"></i>
        </div>
        <h1 className="text-xl font-extrabold text-gray-800 mb-2">School site not found</h1>
        <p className="text-sm text-gray-500 mb-6">
          {slug ? <>We couldn't find a school registered at <strong className="font-mono text-gray-700">{slug}</strong>.</> : "This school's site isn't set up yet."}
        </p>
        <Link to="/" className="inline-block px-5 py-2.5 rounded-lg bg-green text-white text-sm font-bold">Go to Schooly</Link>
      </div>
    </div>
  );
}
