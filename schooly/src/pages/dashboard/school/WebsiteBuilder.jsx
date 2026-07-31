import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Field, Input, Textarea } from '../../../components/Field';
import { Tabs } from '../../../components/Misc';
import { getSchoolById, PLATFORM_DOMAIN } from '../../../data/db';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

function Toggle({ checked, onChange }) {
  return (
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green transition relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:rounded-full after:transition peer-checked:after:translate-x-5"></div>
    </label>
  );
}

export default function WebsiteBuilder() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const sid = user?.schoolId || 'SCH001';
  const sd = getSchoolById(sid);

  const [tab, setTab] = useState('hero');
  const [p, setP] = useState(structuredClone(sd.publicPage));
  const url = `${sd.info.slug}.${PLATFORM_DOMAIN}`;
  const previewPath = `/site/${sd.info.slug}`;

  const set = (path, value) => {
    setP((prev) => {
      const next = structuredClone(prev);
      let obj = next;
      const keys = path.split('.');
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const save = () => toast('Website updated! Changes are live on your public page.', 'success', 'Saved');

  return (
    <div>
      <PageHeader
        title="Website Builder"
        subtitle="Customize the public page visitors see at your school's own URL"
        action={<>
          <Button variant="outline" icon="external-link-alt" onClick={() => window.open(previewPath, '_blank')}>Preview Site</Button>
          <Button icon="save" onClick={save}>Save Changes</Button>
        </>}
      />

      <div className="bg-green-light border border-green-mid rounded-lg px-4 py-3 flex items-center gap-2.5 mb-6 flex-wrap">
        <i className="fas fa-link text-green"></i>
        <span className="text-sm text-green-dark">Your site is live at</span>
        <code className="text-sm font-bold text-green-dark bg-white px-2.5 py-1 rounded">{url}</code>
        <button onClick={() => { navigator.clipboard?.writeText('https://' + url); toast('URL copied to clipboard.', 'success'); }} className="text-xs font-semibold text-green ml-auto">
          <i className="fas fa-copy mr-1"></i>Copy
        </button>
      </div>

      <Tabs
        tabs={[
          { value: 'hero', label: 'Hero' },
          { value: 'about', label: 'About' },
          { value: 'programs', label: 'Programs' },
          { value: 'gallery', label: 'Gallery' },
          { value: 'testimonials', label: 'Testimonials' },
          { value: 'contact', label: 'Contact & Sections' },
        ]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'hero' && (
        <Card className="max-w-2xl">
          <Field label="Hero Title"><Input value={p.heroTitle} onChange={(e) => set('heroTitle', e.target.value)} /></Field>
          <Field label="Hero Subtitle"><Textarea rows={2} value={p.heroSubtitle} onChange={(e) => set('heroSubtitle', e.target.value)} /></Field>
          <Field label="Hero Image URL" hint="Paste a link to a wide banner-style photo of your school"><Input value={p.heroImage} onChange={(e) => set('heroImage', e.target.value)} /></Field>
          {p.heroImage && <img src={p.heroImage} alt="" className="w-full h-40 object-cover rounded-lg mt-2" />}
        </Card>
      )}

      {tab === 'about' && (
        <Card className="max-w-2xl">
          <Field label="About Text"><Textarea rows={5} value={p.aboutText} onChange={(e) => set('aboutText', e.target.value)} /></Field>
          <Field label="Quick Stats (shown under the hero)">
            <div className="grid grid-cols-2 gap-3">
              {p.stats.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <Input value={s[0]} onChange={(e) => { const next = structuredClone(p.stats); next[i][0] = e.target.value; set('stats', next); }} placeholder="1,200+" className="w-24" />
                  <Input value={s[1]} onChange={(e) => { const next = structuredClone(p.stats); next[i][1] = e.target.value; set('stats', next); }} placeholder="Students" />
                </div>
              ))}
            </div>
          </Field>
        </Card>
      )}

      {tab === 'programs' && (
        <Card className="max-w-2xl">
          <p className="text-sm text-gray-400 mb-4">Highlight the tracks, subjects or programs your school offers.</p>
          <div className="space-y-4">
            {p.programs.map((pr, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-4">
                <div className="grid sm:grid-cols-2 gap-3 mb-2">
                  <Input value={pr.title} onChange={(e) => { const next = structuredClone(p.programs); next[i].title = e.target.value; set('programs', next); }} placeholder="Program title" />
                  <Input value={pr.icon} onChange={(e) => { const next = structuredClone(p.programs); next[i].icon = e.target.value; set('programs', next); }} placeholder="Font Awesome icon e.g. flask" />
                </div>
                <Textarea rows={2} value={pr.desc} onChange={(e) => { const next = structuredClone(p.programs); next[i].desc = e.target.value; set('programs', next); }} placeholder="Short description" />
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-4" icon="plus" onClick={() => set('programs', [...p.programs, { icon: 'star', title: 'New Program', desc: '' }])}>Add Program</Button>
        </Card>
      )}

      {tab === 'gallery' && (
        <Card className="max-w-2xl">
          <p className="text-sm text-gray-400 mb-4">Photo URLs shown in your public gallery section.</p>
          <div className="space-y-2.5">
            {p.gallery.map((g, i) => (
              <div key={i} className="flex gap-2 items-center">
                <img src={g} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                <Input value={g} onChange={(e) => { const next = [...p.gallery]; next[i] = e.target.value; set('gallery', next); }} />
                <button onClick={() => set('gallery', p.gallery.filter((_, x) => x !== i))} className="w-9 h-9 rounded-lg text-red hover:bg-red-light flex-shrink-0"><i className="fas fa-trash text-xs"></i></button>
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-4" icon="plus" onClick={() => set('gallery', [...p.gallery, ''])}>Add Photo URL</Button>
        </Card>
      )}

      {tab === 'testimonials' && (
        <Card className="max-w-2xl">
          <div className="space-y-4">
            {p.testimonials.map((t, i) => (
              <div key={i} className="border border-gray-100 rounded-lg p-4">
                <div className="grid sm:grid-cols-2 gap-3 mb-2">
                  <Input value={t.name} onChange={(e) => { const next = structuredClone(p.testimonials); next[i].name = e.target.value; set('testimonials', next); }} placeholder="Name" />
                  <Input value={t.role} onChange={(e) => { const next = structuredClone(p.testimonials); next[i].role = e.target.value; set('testimonials', next); }} placeholder="Parent / Alumnus / Student" />
                </div>
                <Textarea rows={2} value={t.quote} onChange={(e) => { const next = structuredClone(p.testimonials); next[i].quote = e.target.value; set('testimonials', next); }} placeholder="What they said..." />
              </div>
            ))}
          </div>
          <Button variant="outline" className="mt-4" icon="plus" onClick={() => set('testimonials', [...p.testimonials, { name: '', role: '', quote: '' }])}>Add Testimonial</Button>
        </Card>
      )}

      {tab === 'contact' && (
        <div className="grid lg:grid-cols-2 gap-5">
          <Card title="Contact Details" className="max-w-xl">
            <Field label="Phone"><Input value={p.contact.phone} onChange={(e) => set('contact.phone', e.target.value)} /></Field>
            <Field label="Email"><Input value={p.contact.email} onChange={(e) => set('contact.email', e.target.value)} /></Field>
            <Field label="Address"><Textarea rows={2} value={p.contact.address} onChange={(e) => set('contact.address', e.target.value)} /></Field>
          </Card>
          <Card title="Page Sections" className="max-w-xl">
            <p className="text-sm text-gray-400 mb-3">Toggle which sections appear on your public page.</p>
            {Object.entries(p.sections).map(([key, val]) => (
              <div key={key} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <span className="text-sm text-gray-700 capitalize">{key}</span>
                <Toggle checked={val} onChange={(e) => set('sections.' + key, e.target.checked)} />
              </div>
            ))}
          </Card>
        </div>
      )}
    </div>
  );
}
