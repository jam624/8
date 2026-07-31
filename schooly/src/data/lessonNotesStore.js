// Lesson notes submitted by teachers, reviewed by school admins.
// localStorage-backed (same reasoning as tenantStore.js) so a note a teacher
// submits is actually visible when an admin logs in separately to review it.

const STORE_KEY = 'schooly_lesson_notes_v1';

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
  store[schoolId] = [
    {
      id: 'LN001', teacherName: 'Mrs. Amaka Obi', teacherId: 'STF002', subject: 'Mathematics', cls: 'JSS3',
      week: 'Week 3', topic: 'Simultaneous Equations', objectives: 'Students should be able to solve simultaneous equations using substitution and elimination methods.',
      content: 'Introduction (10 mins): Review of linear equations.\nMain lesson (25 mins): Worked examples using substitution method, then elimination method.\nPractice (10 mins): Students solve 3 problems in pairs.\nSummary (5 mins): Recap key steps.',
      status: 'pending', comment: '', submittedAt: '2026-01-18',
    },
    {
      id: 'LN002', teacherName: 'Mr. Babatunde Ade', teacherId: 'STF003', subject: 'English Language', cls: 'SS2 Arts',
      week: 'Week 3', topic: 'Comprehension & Summary Writing', objectives: 'Students should identify main ideas in a passage and write a concise summary.',
      content: 'Introduction (10 mins): What makes a good summary.\nMain lesson (30 mins): Guided reading of sample passage, identifying key points.\nPractice (10 mins): Individual summary writing exercise.',
      status: 'approved', comment: 'Well structured. Approved.', submittedAt: '2026-01-15',
    },
  ];
  memoryStore = store;
  writeStore(store);
}

export function getLessonNotes(schoolId) {
  seedIfEmpty(schoolId);
  return getStore()[schoolId] || [];
}

export function submitLessonNote(schoolId, note) {
  seedIfEmpty(schoolId);
  const store = getStore();
  const list = store[schoolId] || [];
  const id = 'LN' + String(list.length + 1).padStart(3, '0');
  const entry = { ...note, id, status: 'pending', comment: '', submittedAt: new Date().toISOString().slice(0, 10) };
  store[schoolId] = [entry, ...list];
  memoryStore = store;
  writeStore(store);
  return entry;
}

export function reviewLessonNote(schoolId, noteId, status, comment) {
  const store = getStore();
  const list = store[schoolId] || [];
  store[schoolId] = list.map((n) => (n.id === noteId ? { ...n, status, comment: comment || n.comment } : n));
  memoryStore = store;
  writeStore(store);
}
