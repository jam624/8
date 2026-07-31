import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Modal from '../../../components/Modal';
import Button from '../../../components/Button';
import { Field, Input, Select } from '../../../components/Field';
import { useToast } from '../../../context/ToastContext';
import { useAuth } from '../../../context/AuthContext';
import { visibleClassesForUser } from '../../../data/resultConfig';
import { getSchoolById } from '../../../data/db';
import { generateNextStudentId, addStudentToSchool } from '../../../data/tenantStore';

export default function AddStudent({ basePath = 'staff' }) {
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const classes = visibleClassesForUser(user);
  const currentYear = new Date().getFullYear();
  const [admissionYear, setAdmissionYear] = useState(currentYear);
  const [generatedId, setGeneratedId] = useState(null);

  const school = getSchoolById(user?.schoolId);
  const isPersistable = !!school?.info?.matricInitials && Array.isArray(school.students);

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const studentData = {
      first: form.get('first'), last: form.get('last'), gender: form.get('gender'),
      dob: form.get('dob'), cls: form.get('cls'), phone: form.get('phone'), email: form.get('email'),
      addr: form.get('address'), parent: form.get('parent'), parentPhone: form.get('parentPhone'),
      status: 'Active',
    };

    let newId;
    if (isPersistable) {
      const saved = addStudentToSchool(user.schoolId, studentData, admissionYear);
      newId = saved.id;
    } else {
      // Demo/seeded school — not persisted, but still show what the ID would be.
      newId = school ? generateNextStudentId(school, admissionYear) : `SC${admissionYear}/0001`;
    }

    setGeneratedId(newId);
    toast('Student enrolled successfully.', 'success', 'Student Added');
  };

  const closeAndReturn = () => {
    setGeneratedId(null);
    navigate(`/${basePath}/students`);
  };

  return (
    <div>
      <PageHeader title="Add New Student" subtitle="Enroll a new student into the school" />
      <Card className="max-w-3xl">
        <form onSubmit={submit}>
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="First Name *"><Input required name="first" placeholder="First name" /></Field>
            <Field label="Last Name *"><Input required name="last" placeholder="Last name" /></Field>
            <Field label="Gender *">
              <Select required name="gender" defaultValue=""><option value="" disabled>Select gender</option><option>Male</option><option>Female</option></Select>
            </Field>
            <Field label="Date of Birth *"><Input required type="date" name="dob" /></Field>
            <Field label="Class *">
              <Select required name="cls" defaultValue="">
                <option value="" disabled>Select class</option>
                {classes.map((c) => <option key={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="Admission Year *" hint="Determines the year portion of their student ID">
              <Input required type="number" value={admissionYear} onChange={(e) => setAdmissionYear(Number(e.target.value))} min={2000} max={2100} />
            </Field>
            <Field label="Phone Number"><Input type="tel" name="phone" placeholder="080xxxxxxxx" /></Field>
            <Field label="Email Address"><Input type="email" name="email" placeholder="student@email.com" /></Field>
            <Field label="Home Address"><Input name="address" placeholder="Full address" /></Field>
            <Field label="Parent/Guardian Name *"><Input required name="parent" placeholder="Full name" /></Field>
            <Field label="Parent Phone *"><Input required type="tel" name="parentPhone" placeholder="080xxxxxxxx" /></Field>
          </div>
          <div className="bg-green-light border border-green-mid rounded-lg px-4 py-3 mb-5 flex items-center gap-2.5">
            <i className="fas fa-id-card text-green"></i>
            <p className="text-xs text-green-dark">A Portal ID will be generated automatically on save — the student uses this to log in.</p>
          </div>
          <div className="flex gap-3 mt-2">
            <Button type="submit" icon="user-plus">Enroll Student</Button>
            <Button type="button" variant="outline" onClick={() => navigate(`/${basePath}/students`)}>Cancel</Button>
          </div>
        </form>
      </Card>

      <Modal open={!!generatedId} onClose={closeAndReturn} title="Student Enrolled" size="sm">
        <div className="text-center py-2">
          <div className="w-14 h-14 rounded-full bg-green-light text-green flex items-center justify-center text-2xl mx-auto mb-4">
            <i className="fas fa-check"></i>
          </div>
          <p className="text-sm text-gray-500 mb-4">The student has been enrolled. Give them this Portal ID — they'll use it to log in to the Student Portal.</p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg py-4 mb-5">
            <code className="text-xl font-extrabold text-gray-800">{generatedId}</code>
          </div>
          <Button className="w-full justify-center" onClick={closeAndReturn}>Done</Button>
        </div>
      </Modal>
    </div>
  );
}
