import { useState } from 'react';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { Field, Input } from '../../../components/Field';
import { Tabs, Avatar } from '../../../components/Misc';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../context/ToastContext';

export default function Settings() {
  const { user } = useAuth();
  const toast = useToast();
  const [tab, setTab] = useState('profile');

  const save = (e) => {
    e.preventDefault();
    toast('Settings saved successfully.', 'success');
  };

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your account preferences" />
      <Tabs tabs={[{ value: 'profile', label: 'Profile' }, { value: 'security', label: 'Security' }, { value: 'notifications', label: 'Notifications' }]} active={tab} onChange={setTab} />

      {tab === 'profile' && (
        <Card className="max-w-xl">
          <div className="flex items-center gap-4 mb-6">
            <Avatar name={user?.fullName} photo={user?.photo} size={16} />
            <div>
              <Button variant="outline" icon="camera">Change Photo</Button>
            </div>
          </div>
          <form onSubmit={save}>
            <div className="grid sm:grid-cols-2 gap-x-4">
              <Field label="Full Name"><Input defaultValue={user?.fullName} /></Field>
              <Field label="Email"><Input type="email" defaultValue={user?.email} /></Field>
              <Field label="Phone"><Input type="tel" defaultValue={user?.phone} /></Field>
            </div>
            <Button type="submit" icon="save">Save Changes</Button>
          </form>
        </Card>
      )}

      {tab === 'security' && (
        <Card className="max-w-xl">
          <form onSubmit={save}>
            <Field label="Current Password"><Input type="password" /></Field>
            <Field label="New Password"><Input type="password" /></Field>
            <Field label="Confirm New Password"><Input type="password" /></Field>
            <Button type="submit" icon="lock">Update Password</Button>
          </form>
          <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-100">
            <div><h4 className="text-sm font-semibold text-gray-700">Two-Factor Authentication</h4><p className="text-xs text-gray-400 mt-0.5">Add an extra layer of security</p></div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-green transition relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:w-5 after:h-5 after:rounded-full after:transition peer-checked:after:translate-x-5"></div>
            </label>
          </div>
        </Card>
      )}

      {tab === 'notifications' && (
        <Card className="max-w-xl">
          {['Email notifications', 'SMS notifications', 'Result publication alerts', 'Fee payment reminders', 'Announcement alerts'].map((n) => (
            <label key={n} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
              <span className="text-sm text-gray-700">{n}</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 accent-green" />
            </label>
          ))}
          <Button className="mt-5" icon="save" onClick={() => toast('Preferences saved.', 'success')}>Save Preferences</Button>
        </Card>
      )}
    </div>
  );
}
