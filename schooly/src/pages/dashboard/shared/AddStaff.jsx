import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Modal from '../../../components/Modal';
import { Field, Input, Select } from '../../../components/Field';
import Button from '../../../components/Button';
import { useToast } from '../../../context/ToastContext';
import { useAuth } from '../../../context/AuthContext';
import { getSchoolById } from '../../../data/db';
import { addStaffToSchool } from '../../../data/tenantStore';

export default function AddStaff({ basePath = 'staff' }) {
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const [created, setCreated] = useState(null);

  const school = getSchoolById(user?.schoolId);
  const isPersistable = school && Array.isArray(school.staff);

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const staffData = {
      first: form.get('first'), last: form.get('last'), role: form.get('role'),
      dept: form.get('dept'), phone: form.get('phone'), email: form.get('email'),
      section: form.get('section'),
    };

    if (isPersistable) {
      const saved = addStaffToSchool(user.schoolId, staffData);
      setCreated(saved);
    } else {
      setCreated({ ...staffData, id: 'STF' + Math.floor(100 + Math.random() * 900), tempPassword: Math.random().toString(36).slice(-8) });
    }
    toast('Staff member added successfully.', 'success', 'Staff Added');
  };

  const closeAndReturn = () => {
    setCreated(null);
    navigate(`/${basePath}/staff`);
  };

  return (
    <div>
      <PageHeader title="Add New Staff" subtitle="Register a new staff member — this is the only way they get access to the Staff Portal" />
      <Card className="max-w-3xl">
        <form onSubmit={submit}>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="First Name *"><Input required name="first" placeholder="First name" /></Field>
            <Field label="Last Name *"><Input required name="last" placeholder="Last name" /></Field>
            <Field label="Role *">
              <Select required name="role" defaultValue="">
                <option value="" disabled>Select role</option>
                <option>Teacher</option><option>Administrator</option><option>Bursar</option><option>Librarian</option><option>Principal</option>
              </Select>
            </Field>
            <Field label="Department *"><Input required name="dept" placeholder="e.g. Mathematics" /></Field>
            <Field label="Section *" hint="Which level this staff member has access to">
              <Select required name="section" defaultValue="">
                <option value="" disabled>Select section</option>
                <option value="primary">Primary (incl. Nursery)</option>
                <option value="secondary">Secondary</option>
                <option value="both">Both Sections</option>
              </Select>
            </Field>
            <Field label="Phone Number *"><Input required type="tel" name="phone" placeholder="080xxxxxxxx" /></Field>
            <Field label="Email Address *"><Input required type="email" name="email" placeholder="staff@school.com" /></Field>
          </div>
          <div className="flex gap-3 mt-2">
            <Button type="submit" icon="user-plus">Add Staff</Button>
            <Button type="button" variant="outline" onClick={() => navigate(`/${basePath}/staff`)}>Cancel</Button>
          </div>
        </form>
      </Card>

      <Modal open={!!created} onClose={closeAndReturn} title="Staff Member Added" size="sm">
        {created && (
          <div className="text-center py-2">
            <div className="w-14 h-14 rounded-full bg-green-light text-green flex items-center justify-center text-2xl mx-auto mb-4">
              <i className="fas fa-check"></i>
            </div>
            <p className="text-sm text-gray-500 mb-4">Share these details with {created.first} so they can log in to the Staff Portal.</p>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-left space-y-2 mb-5">
              <div className="flex justify-between text-sm"><span className="text-gray-400">Staff ID</span><code className="font-bold text-gray-800">{created.id}</code></div>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Email</span><code className="font-bold text-gray-800">{created.email}</code></div>
              <div className="flex justify-between text-sm"><span className="text-gray-400">Temporary Password</span><code className="font-bold text-gray-800">{created.tempPassword}</code></div>
            </div>
            <Button className="w-full justify-center" onClick={closeAndReturn}>Done</Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
