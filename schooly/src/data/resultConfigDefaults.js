export const PLATFORM_DOMAIN = 'schooly.ng';

export const slugify = (name = '') =>
  name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');

// Suggests matric-style initials from a school name, e.g. "Emmanuel Academy" -> "EA".
// Skips common filler words so "Bright Horizon International Academy" -> "BH"
// rather than a long, unwieldy "BHIA".
const SKIP_WORDS = new Set(['international', 'academy', 'school', 'college', 'the', 'of', 'and']);
export function suggestInitials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const meaningful = words.filter((w) => !SKIP_WORDS.has(w.toLowerCase()));
  const pool = meaningful.length ? meaningful : words;
  const initials = pool.slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
  return initials || 'SC';
}

// Every class tagged with which school "section" it belongs to. Nursery
// classes live *inside* the "primary" section (schools present this to
// parents/staff as one "Primary" login, covering Pre-Nursery through
// Primary 5), while "secondary" (JSS1–SS3, with SS2/SS3 split into
// Science/Art) is its own separate section with its own login.
export const CLASS_LIST = [
  { name: 'PRE_NURSERY', section: 'primary' },
  { name: 'NURSERY_1', section: 'primary' },
  { name: 'NURSERY_2', section: 'primary' },
  { name: 'NURSERY_3', section: 'primary' },
  { name: 'PRIMARY_1', section: 'primary' },
  { name: 'PRIMARY_2', section: 'primary' },
  { name: 'PRIMARY_3', section: 'primary' },
  { name: 'PRIMARY_4', section: 'primary' },
  { name: 'PRIMARY_5', section: 'primary' },
  { name: 'JSS_1', section: 'secondary' },
  { name: 'JSS_2', section: 'secondary' },
  { name: 'JSS_3', section: 'secondary' },
  { name: 'SS_1', section: 'secondary' },
  { name: 'SS_2_SCIENCE', section: 'secondary' },
  { name: 'SS_2_ART', section: 'secondary' },
  { name: 'SS_3_SCIENCE', section: 'secondary' },
  { name: 'SS_3_ART', section: 'secondary' },
];

export const SECTION_LABELS = { primary: 'Primary School', secondary: 'Secondary School' };
export const ALL_SECTIONS = ['primary', 'secondary'];

export const classesForSections = (sections = ALL_SECTIONS) =>
  CLASS_LIST.filter((c) => sections.includes(c.section)).map((c) => c.name);

// Classifies ANY class-name string into 'primary' or 'secondary' — works for
// both our structured class names (JSS_1, PRIMARY_3, PRE_NURSERY) and older
// free-text class names some demo/legacy data uses (e.g. "SS3 Science",
// "JSS2"). Used to section-scope screens whose underlying student records
// don't necessarily use the exact CLASS_LIST naming.
export function sectionOfClassName(name = '') {
  const exact = CLASS_LIST.find((c) => c.name === name);
  if (exact) return exact.section;
  return /\bJSS|\bSS\d|\bSS_/i.test(name) ? 'secondary' : 'primary';
}

export const defaultGrading = [
  { grade: 'A', min: 80, max: 100.99, remark: 'Excellent' },
  { grade: 'B', min: 70, max: 79.99, remark: 'Very Good' },
  { grade: 'C', min: 60, max: 69.99, remark: 'Good' },
  { grade: 'D', min: 50, max: 59.99, remark: 'Credit' },
  { grade: 'E', min: 40, max: 49.99, remark: 'Pass' },
  { grade: 'F', min: 0, max: 39.99, remark: 'Fail' },
];

export const defaultPsychomotor = ['Verbal Fluency', 'Musical Skills', 'Handling Tools', 'Drawing & Painting', 'Games/Sports', 'Accuracy', 'Dexterity', 'Handwriting', 'Legibility'];
export const defaultAffective = ['Punctuality', 'Neatness', 'Attendance', 'Co-operative', 'Emotional Stability', 'Health', 'Attentiveness', 'Honesty', 'Helping Others', 'Leadership', 'Perseverance', 'Reliability'];

export const defaultCognitiveSubjects = [
  'English Language', 'Creative Arts', 'Christian Religious Studies', 'Mathematics', 'Social Studies',
  'Health Science', 'Primary Science', 'Handwriting', 'Poem', 'Computer Science', 'Quantitative Reasoning', 'Verbal Reasoning',
];

export const defaultRemarksBank = {
  classTeacher: ['Excellent result, keep it up.', 'Very good result, you can do even better.', 'A good result overall.', 'More effort is required next term.', 'Impressive improvement this term.'],
  headmaster: ['Excellent performance.', 'Very good result.', 'Good result.', 'Needs to work harder next term.', 'Commendable progress.'],
};

export function defaultResultConfig() {
  return {
    classes: CLASS_LIST.map((c) => ({ name: c.name, section: c.section, arms: ['A'] })),
    subjects: [...defaultCognitiveSubjects],
    psychomotor: [...defaultPsychomotor],
    affective: [...defaultAffective],
    grading: defaultGrading.map((g) => ({ ...g })),
    maxScores: { ha: 10, ca1: 15, ca2: 15, exam: 60 },
    remarksBank: { classTeacher: [...defaultRemarksBank.classTeacher], headmaster: [...defaultRemarksBank.headmaster] },
    termInfo: [],
    sheetSettings: {
      logo: '', stampByTerm: {},
      schoolLogo: true, studentPassport: false, studentWeight: false, armAlternative: false, decimalPoint: false,
      showPosition: true, showGrade: true,
    },
    students: [],
    scores: {},
  };
}
