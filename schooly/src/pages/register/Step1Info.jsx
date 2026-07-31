import { useState } from 'react';
import { Field, Input, Select } from '../../components/Field';
import { slugify, suggestInitials, PLATFORM_DOMAIN } from '../../data/db';

export default function Step1Info({ data, setData, onNext }) {
  const [error, setError] = useState('');
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  const setName = (e) => {
    const name = e.target.value;
    setData((d) => ({
      ...d,
      schoolName: name,
      slug: d.slugTouched ? d.slug : slugify(name),
      matricInitials: d.initialsTouched ? d.matricInitials : suggestInitials(name),
    }));
  };

  const setSlug = (e) => {
    setData((d) => ({ ...d, slug: slugify(e.target.value), slugTouched: true }));
  };

  const setInitials = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
    setData((d) => ({ ...d, matricInitials: val, initialsTouched: true }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (data.pass.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (data.pass !== data.pass2) {
      setError("Passwords don't match — please check both fields.");
      return;
    }
    if (!data.matricInitials || data.matricInitials.length < 2) {
      setError('Please enter at least 2 letters for your student ID initials.');
      return;
    }
    setError('');
    onNext();
  };

  return (
    <>
      <div className="bg-gradient-to-br from-green-deep to-green px-8 py-7 text-white">
        <h2 className="text-xl font-extrabold"><i className="fas fa-school mr-2"></i>Tell us about your school</h2>
        <p className="text-sm opacity-80 mt-1">Step 1 of 3 — School Information</p>
      </div>
      <form onSubmit={submit} className="p-8">
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="School Name *"><Input required value={data.schoolName} onChange={setName} placeholder="e.g. Excellence Academy" /></Field>
          <Field label="School Level *" hint="This determines which sections and logins your school will have">
            <Select value={data.schoolType} onChange={set('schoolType')}>
              <option value="Primary School">Primary School (includes Nursery)</option>
              <option value="Secondary School">Secondary School</option>
              <option value="Primary & Secondary">Primary & Secondary</option>
            </Select>
          </Field>
        </div>
        <Field label="Your School's Web Address *" hint="This is where students, staff and parents will access your portal">
          <div className="flex items-center rounded-lg border border-gray-200 overflow-hidden focus-within:ring-2 focus-within:ring-green/30 focus-within:border-green">
            <input
              required
              value={data.slug}
              onChange={setSlug}
              placeholder="your-school-name"
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm outline-none"
            />
            <span className="px-3.5 py-2.5 text-sm text-gray-400 bg-gray-50 border-l border-gray-200 whitespace-nowrap">.{PLATFORM_DOMAIN}</span>
          </div>
        </Field>
        <Field label="Student ID Initials *" hint={`Used to generate each student's ID, e.g. ${data.matricInitials || 'EA'}${new Date().getFullYear()}/0001`}>
          <Input
            required
            value={data.matricInitials || ''}
            onChange={setInitials}
            placeholder="e.g. EA"
            className="uppercase max-w-[140px]"
          />
        </Field>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="City *"><Input required value={data.city} onChange={set('city')} placeholder="e.g. Lagos" /></Field>
          <Field label="State *">
            <Select value={data.state} onChange={set('state')}>
              {['Lagos', 'Abuja', 'Rivers', 'Kano', 'Oyo', 'Enugu', 'Delta', 'Anambra', 'Kaduna', 'Edo'].map((s) => <option key={s}>{s}</option>)}
            </Select>
          </Field>
        </div>
        <Field label="School Address *"><Input required value={data.address} onChange={set('address')} placeholder="Full school address" /></Field>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Admin Email *"><Input required type="email" value={data.email} onChange={set('email')} placeholder="admin@school.edu.ng" /></Field>
          <Field label="Phone *"><Input required type="tel" value={data.phone} onChange={set('phone')} placeholder="080xxxxxxxx" /></Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Admin First Name *"><Input required value={data.fname} onChange={set('fname')} placeholder="First name" /></Field>
          <Field label="Admin Last Name *"><Input required value={data.lname} onChange={set('lname')} placeholder="Last name" /></Field>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Password *"><Input required type="password" value={data.pass} onChange={set('pass')} placeholder="Min. 8 characters" /></Field>
          <Field label="Confirm Password *">
            <Input required type="password" value={data.pass2} onChange={set('pass2')} placeholder="Repeat password" />
          </Field>
        </div>
        {data.pass2 && data.pass !== data.pass2 && (
          <p className="text-xs text-red -mt-3 mb-4"><i className="fas fa-exclamation-circle mr-1"></i>Passwords don't match yet.</p>
        )}
        {error && (
          <div className="bg-red-light border border-red/20 text-red text-sm rounded-lg px-4 py-3 mb-4">
            <i className="fas fa-exclamation-triangle mr-1.5"></i>{error}
          </div>
        )}
        <label className="flex items-start gap-2.5 text-sm text-gray-600 mb-6">
          <input required type="checkbox" className="mt-1" />
          I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer" className="text-green font-semibold">Terms of Service</a> and <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-green font-semibold">Privacy Policy</a>
        </label>
        <button type="submit" className="w-full py-3 rounded-lg font-bold text-sm bg-green text-white hover:bg-green-dark transition">
          <i className="fas fa-arrow-right mr-2"></i>Continue to Plan Selection
        </button>
      </form>
    </>
  );
}
