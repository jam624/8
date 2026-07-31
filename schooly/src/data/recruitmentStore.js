// Recruitment portal: School Admins post job openings, which show publicly
// on the school's microsite with no login required to apply. Applications
// come back into the dashboard for the admin to review.
//
// Note on resumes: since there's no real backend/file storage yet, resume
// uploads only capture the filename (not the file's actual contents) —
// this is a placeholder for real file storage once a backend exists.

const STORE_KEY = 'schooly_recruitment_v1';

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
    jobs: [
      {
        id: 'JOB001', title: 'Mathematics Teacher', section: 'secondary', type: 'Full-time',
        description: 'We are looking for an experienced Mathematics teacher for SS1–SS3 classes.',
        requirements: 'B.Sc/B.Ed in Mathematics or related field, minimum 2 years teaching experience, NCE/TRCN registration an advantage.',
        status: 'open', postedAt: '2026-01-10',
      },
      {
        id: 'JOB002', title: 'Primary Class Teacher', section: 'primary', type: 'Full-time',
        description: 'Seeking a passionate and patient class teacher for our Primary 3 class.',
        requirements: 'NCE or B.Ed, experience with early learners preferred.',
        status: 'open', postedAt: '2026-01-08',
      },
    ],
    applications: [],
  };
  memoryStore = store;
  writeStore(store);
}

export function getJobPostings(schoolId, onlyOpen = false) {
  seedIfEmpty(schoolId);
  const jobs = getStore()[schoolId]?.jobs || [];
  return onlyOpen ? jobs.filter((j) => j.status === 'open') : jobs;
}

export function postJob(schoolId, jobData) {
  seedIfEmpty(schoolId);
  const store = getStore();
  const school = store[schoolId];
  const id = 'JOB' + String(school.jobs.length + 1).padStart(3, '0');
  const job = { ...jobData, id, status: 'open', postedAt: new Date().toISOString().slice(0, 10) };
  school.jobs = [job, ...school.jobs];
  memoryStore = store;
  writeStore(store);
  return job;
}

export function setJobStatus(schoolId, jobId, status) {
  const store = getStore();
  const school = store[schoolId];
  if (!school) return;
  school.jobs = school.jobs.map((j) => (j.id === jobId ? { ...j, status } : j));
  memoryStore = store;
  writeStore(store);
}

export function getApplications(schoolId) {
  seedIfEmpty(schoolId);
  return getStore()[schoolId]?.applications || [];
}

export function submitApplication(schoolId, jobId, applicantData) {
  seedIfEmpty(schoolId);
  const store = getStore();
  const school = store[schoolId];
  const id = 'APP' + String(school.applications.length + 1).padStart(3, '0');
  const application = { ...applicantData, id, jobId, status: 'received', appliedAt: new Date().toISOString().slice(0, 10) };
  school.applications = [application, ...school.applications];
  memoryStore = store;
  writeStore(store);
  return application;
}

export function updateApplicationStatus(schoolId, appId, status) {
  const store = getStore();
  const school = store[schoolId];
  if (!school) return;
  school.applications = school.applications.map((a) => (a.id === appId ? { ...a, status } : a));
  memoryStore = store;
  writeStore(store);
}
