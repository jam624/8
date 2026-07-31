// Admission portal: prospective parents/students apply for admission
// publicly on the school's microsite (no login needed). School Admin
// configures whether admissions are open, reviews applications, and can
// enroll an accepted applicant directly as a student (reusing the same
// matric-ID generation as Add Student).

const STORE_KEY = 'schooly_admissions_v1';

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
    // ignore — falls back to in-memory only for this session
  }
}

let memoryStore = null;
function getStore() {
  if (memoryStore) return memoryStore;
  memoryStore = readStore();
  return memoryStore;
}

function seedIfEmpty(schoolId) {
  const store = getStore();
  if (store[schoolId]) return;
  store[schoolId] = {
    settings: {
      open: true,
      session: '2026/2027',
      message: 'We are now accepting admission applications for the 2026/2027 academic session. Apply below to begin the process.',
      closingDate: '2026-08-15',
    },
    applications: [
      {
        id: 'ADM001', childName: 'Tobenna Eze', dob: '2019-04-12', gender: 'Male', desiredSection: 'primary', desiredClass: 'PRIMARY_1',
        parentName: 'Mr. Chukwuemeka Eze', parentEmail: 'c.eze@email.com', parentPhone: '08011122233',
        previousSchool: 'Sunrise Nursery School', notes: 'Child is fluent in English and basic reading.',
        status: 'pending', appliedAt: '2026-01-20',
      },
    ],
  };
  memoryStore = store;
  writeStore(store);
}

export function getAdmissionSettings(schoolId) {
  seedIfEmpty(schoolId);
  return getStore()[schoolId]?.settings || { open: false };
}

export function updateAdmissionSettings(schoolId, settings) {
  seedIfEmpty(schoolId);
  const store = getStore();
  store[schoolId].settings = { ...store[schoolId].settings, ...settings };
  memoryStore = store;
  writeStore(store);
  return store[schoolId].settings;
}

export function getAdmissionApplications(schoolId) {
  seedIfEmpty(schoolId);
  return getStore()[schoolId]?.applications || [];
}

export function submitAdmissionApplication(schoolId, applicationData) {
  seedIfEmpty(schoolId);
  const store = getStore();
  const school = store[schoolId];
  const id = 'ADM' + String(school.applications.length + 1).padStart(3, '0');
  const application = { ...applicationData, id, status: 'pending', appliedAt: new Date().toISOString().slice(0, 10) };
  school.applications = [application, ...school.applications];
  memoryStore = store;
  writeStore(store);
  return application;
}

export function updateAdmissionStatus(schoolId, appId, status) {
  const store = getStore();
  const school = store[schoolId];
  if (!school) return;
  school.applications = school.applications.map((a) => (a.id === appId ? { ...a, status } : a));
  memoryStore = store;
  writeStore(store);
}
