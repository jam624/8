// Dynamic tenant registry. Schools created through the registration wizard
// are stored here (localStorage-backed, since there is no backend yet) so
// each newly registered school is a genuinely distinct tenant — not a
// fallback to the seeded demo school. Once a real backend exists, every
// function in this file gets swapped for an API call; nothing else in the
// app needs to change since components only ever call these functions.

import { slugify, PLATFORM_DOMAIN, defaultResultConfig } from './resultConfigDefaults';

const STORE_KEY = 'schooly_registered_schools_v1';

// Whatever the school picks at registration ("Primary School", "Secondary
// School", or "Primary & Secondary") becomes exactly what they get — no
// section is added unless they actually chose it.
function schoolTypeToSections(schoolType) {
  if (schoolType === 'Primary School') return ['primary'];
  if (schoolType === 'Secondary School') return ['secondary'];
  return ['primary', 'secondary'];
}

function readStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeStore(store) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // localStorage unavailable (private mode, etc.) — registration will
    // still work for the current session via in-memory fallback below.
  }
}

let memoryStore = null;
function getStore() {
  if (memoryStore) return memoryStore;
  memoryStore = readStore();
  return memoryStore;
}

function saveStore() {
  writeStore(memoryStore);
}

export function registerSchool(formData) {
  const store = getStore();
  const id = 'SCH' + Math.floor(1000 + Math.random() * 9000);
  const slug = formData.slug || slugify(formData.schoolName);

  const entry = {
    info: {
      id, name: formData.schoolName, slug,
      city: formData.city, email: formData.email, phone: formData.phone,
      address: formData.address, type: formData.schoolType, status: 'trial',
      matricInitials: formData.matricInitials || 'SC',
    },
    students: [],
    staff: [],
    subscription: formData.plan === 'annual'
      ? {
          status: 'active', plan: 'School Management Pro (Annual)', price: 150000, billingCycle: 'per year (academic session)',
          renewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          startDate: new Date().toISOString().slice(0, 10),
        }
      : {
          status: 'active', plan: 'School Management Pro (Termly)', price: 50000, billingCycle: 'per term (5 months)',
          renewDate: new Date(Date.now() + 5 * 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
          startDate: new Date().toISOString().slice(0, 10),
        },
    settings: { name: formData.schoolName, color: '#0E6B4A', logo: 'graduation-cap', motto: 'Excellence in Education' },
    publicPage: {
      heroTitle: `Welcome to ${formData.schoolName}`,
      heroSubtitle: `A trusted place of learning in ${formData.city || 'your city'}.`,
      heroImage: 'https://images.pexels.com/photos/8617843/pexels-photo-8617843.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=700&w=1100',
      aboutText: `${formData.schoolName} is committed to providing a nurturing and stimulating environment where students thrive academically, socially, and emotionally.`,
      stats: [['—', 'Students'], ['—', 'Teaching Staff'], ['New', 'On Schooly'], ['2026', 'Founded']],
      programs: [],
      gallery: [],
      testimonials: [],
      announcementsVisible: false,
      contact: { phone: formData.phone, email: formData.email, address: formData.address, mapUrl: '' },
      socials: { facebook: '', instagram: '', twitter: '' },
      sections: { hero: true, about: true, programs: false, gallery: false, testimonials: false, announcements: false, careers: true, admissions: true, contact: true },
    },
    sectionsOffered: schoolTypeToSections(formData.schoolType),
    resultConfig: defaultResultConfig(),
  };

  store[id] = entry;
  memoryStore = store;
  saveStore();
  return entry;
}

export function getRegisteredSchool(id) {
  return getStore()[id] || null;
}

export function getRegisteredSchoolBySlug(slug) {
  return Object.values(getStore()).find((s) => s.info.slug === slug) || null;
}

export function getAllRegisteredSchools() {
  return Object.values(getStore());
}

// Generates the next matric-style student ID for a school, e.g. "EA2026/0001".
// The sequence resets each admission year (standard Nigerian convention) —
// counts existing students admitted in the same year to find the next number.
export function generateNextStudentId(school, admissionYear) {
  const initials = school.info.matricInitials || 'SC';
  const year = admissionYear || new Date().getFullYear();
  const existing = (school.students || []).filter((s) => s.id?.startsWith(`${initials}${year}/`));
  const nextSeq = existing.length + 1;
  return `${initials}${year}/${String(nextSeq).padStart(4, '0')}`;
}

// Persists a new student into a registered school's roster and returns the
// student record (with its generated matric ID attached). Only works for
// schools created through the registration wizard (stored here) — the
// seeded demo schools are static and aren't meant to be mutated.
export function addStudentToSchool(schoolId, studentData, admissionYear) {
  const store = getStore();
  const school = store[schoolId];
  if (!school) return null;

  const id = generateNextStudentId(school, admissionYear);
  const student = { ...studentData, id, admitted: new Date().toISOString().slice(0, 10) };
  school.students = [...(school.students || []), student];
  memoryStore = store;
  saveStore();
  return student;
}

// Persists a new staff member into a registered school's roster (this is
// the foundation for "only staff added by an admin can log in" — once a
// real backend exists, login simply checks against this roster instead of
// accepting any credentials).
export function addStaffToSchool(schoolId, staffData) {
  const store = getStore();
  const school = store[schoolId];
  if (!school) return null;

  const seq = (school.staff || []).length + 1;
  const id = 'STF' + String(seq).padStart(3, '0');
  const tempPassword = Math.random().toString(36).slice(-8);
  const staff = { ...staffData, id, status: 'Active', tempPassword };
  school.staff = [...(school.staff || []), staff];
  memoryStore = store;
  saveStore();
  return staff;
}
