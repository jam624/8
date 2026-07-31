// Result Management data layer — per-school configuration mirroring a real
// Nigerian primary/secondary school CBT/CA result system: Cognitive subjects,
// Psychomotor & Affective domains (rated 1-5), a configurable grading scale,
// a remarks bank, per-class term info, and result-sheet branding/toggles.
//
// Everything here is keyed by schoolId so each tenant has its own setup —
// same pattern as SCHOOL_DB.

import {
  CLASS_LIST as CLASS_LIST_SECTIONED, SECTION_LABELS, classesForSections, sectionOfClassName,
  defaultGrading, defaultPsychomotor, defaultAffective, defaultCognitiveSubjects, defaultRemarksBank,
} from './resultConfigDefaults';
import { getRegisteredSchool } from './tenantStore';

export { SECTION_LABELS, classesForSections, CLASS_LIST_SECTIONED, sectionOfClassName };

// Kept as a flat string array for backward compatibility with screens that
// don't need section-awareness (they just need "every class name").
export const CLASS_LIST = CLASS_LIST_SECTIONED.map((c) => c.name);

// Returns only the classes the current user should see: if they logged in
// through a specific section (Primary or Secondary), only that section's
// classes; otherwise (e.g. School Admin with no section picked) every class.
export function visibleClassesForUser(user) {
  if (user?.section) return classesForSections([user.section]);
  return CLASS_LIST;
}

function genPortalStudent(id, first, last, gender) {
  return { id, first, last, gender, cls: 'PRE_NURSERY', arm: 'A' };
}

const demoStudents = [
  genPortalStudent('7001', 'Andy', 'King Influential', 'Female'),
  genPortalStudent('7002', 'David', 'Harmony', 'Female'),
  genPortalStudent('7003', 'Emmanuel', 'Treasure', 'Female'),
  genPortalStudent('7004', 'Gift', 'Christian', 'Female'),
  genPortalStudent('7005', 'Harry', 'Frends Oilwell', 'Female'),
  genPortalStudent('7006', 'Levi', 'Blessed', 'Female'),
  genPortalStudent('7007', 'Louis', 'U. Flourish', 'Female'),
  genPortalStudent('7008', 'Melody', 'Alinna Wealth', 'Female'),
  genPortalStudent('7009', 'Ajie', 'O. Perfect', 'Male'),
  genPortalStudent('7010', 'Chisom', 'Henry Excel', 'Male'),
];

// Score entries: studentId -> { cognitive: {subject: {ha,ca1,ca2,exam}}, psychomotor: {skill: 1-5}, affective: {skill: 1-5}, attendance: {daysPresent,startWeight,endWeight} }
const demoScores = {
  '7001': {
    cognitive: {
      'English Language': { ha: 10, ca1: 12, ca2: 13, exam: 38 },
      'Creative Arts': { ha: 10, ca1: 14, ca2: 15, exam: 40 },
      'Christian Religious Studies': { ha: 10, ca1: 15, ca2: 15, exam: 60 },
      'Mathematics': { ha: 10, ca1: 13, ca2: 12, exam: 55 },
      'Social Studies': { ha: 10, ca1: 15, ca2: 15, exam: 60 },
      'Health Science': { ha: 10, ca1: 15, ca2: 14, exam: 60 },
      'Primary Science': { ha: 10, ca1: 15, ca2: 15, exam: 48 },
      'Handwriting': { ha: 9, ca1: 10, ca2: 12, exam: 50 },
      'Poem': { ha: 8, ca1: 15, ca2: 15, exam: 60 },
    },
    psychomotor: { 'Verbal Fluency': 3, 'Musical Skills': 3, 'Handling Tools': 4, 'Drawing & Painting': 4, 'Games/Sports': 3, 'Accuracy': 3, 'Dexterity': 3, 'Handwriting': 3, 'Legibility': 3 },
    affective: { 'Punctuality': 3, 'Neatness': 4, 'Attendance': 3, 'Co-operative': 3, 'Emotional Stability': 3, 'Health': 3, 'Attentiveness': 3, 'Honesty': 3, 'Helping Others': 3, 'Leadership': 2, 'Perseverance': 2, 'Reliability': 3 },
    attendance: { daysPresent: 90, startWeight: 45, endWeight: 44 },
    remarks: { classTeacher: 'Excellent result, very impressive.', headmaster: 'Excellent performance.' },
    termHistory: { '1st Term': 80.00, '2nd Term': 84.33 },
  },
  '7025': {
    cognitive: {
      'English Language': { ha: 10, ca1: 10, ca2: 10, exam: 50 },
      'Creative Arts': { ha: 5, ca1: 13, ca2: 14, exam: 40 },
      'Christian Religious Studies': { ha: 10, ca1: 15, ca2: 15, exam: 60 },
      'Mathematics': { ha: null, ca1: 10, ca2: 10, exam: 50 },
      'Social Studies': { ha: 5, ca1: 14, ca2: 15, exam: 60 },
      'Health Science': { ha: 10, ca1: 10, ca2: 12, exam: 60 },
      'Primary Science': { ha: 5, ca1: 10, ca2: 12, exam: 56 },
      'Handwriting': { ha: 8, ca1: 8, ca2: 4, exam: 30 },
      'Poem': { ha: 10, ca1: 10, ca2: 12, exam: 50 },
    },
    psychomotor: { 'Verbal Fluency': 4, 'Musical Skills': 3, 'Handling Tools': 3, 'Drawing & Painting': 3, 'Games/Sports': 3, 'Accuracy': 3, 'Dexterity': 3, 'Handwriting': 3, 'Legibility': 3 },
    affective: { 'Punctuality': 4, 'Neatness': 4, 'Attendance': 3, 'Co-operative': 3, 'Emotional Stability': 3, 'Health': 3, 'Attentiveness': 4, 'Honesty': 4, 'Helping Others': 3, 'Leadership': 3, 'Perseverance': 3, 'Reliability': 3 },
    attendance: { daysPresent: 118, startWeight: 45, endWeight: 44 },
    remarks: { classTeacher: 'Excellent result, keep it on.', headmaster: 'Excellent performance.' },
    termHistory: { '1st Term': 83.67, '2nd Term': 54.11 },
  },
};

export const RESULT_CONFIG = {
  SCH001: {
    classes: CLASS_LIST.map((c) => ({ name: c, arms: ['A', 'B'] })),
    subjects: defaultCognitiveSubjects,
    psychomotor: defaultPsychomotor,
    affective: defaultAffective,
    grading: defaultGrading,
    maxScores: { ha: 10, ca1: 15, ca2: 15, exam: 60 },
    remarksBank: defaultRemarksBank,
    termInfo: [
      { session: '2025/2026', term: '3rd Term', cls: 'ALL', timesOpened: 118, endDate: '17/07/2026', nextTermBegins: '14/09/2026', nextTermFees: 17000 },
      { session: '2025/2026', term: '2nd Term', cls: 'ALL', timesOpened: 110, endDate: '27/03/2026', nextTermBegins: '20/04/2026', nextTermFees: 17000 },
    ],
    sheetSettings: {
      logo: '', stampByTerm: { '3rd_term_2025_2026': '' },
      schoolLogo: true, studentPassport: false, studentWeight: false, armAlternative: false, decimalPoint: false,
      showPosition: true, showGrade: true,
    },
    students: demoStudents,
    scores: demoScores,
  },
};

export function getResultConfig(schoolId) {
  const registered = schoolId ? getRegisteredSchool(schoolId) : null;
  if (registered) return registered.resultConfig;
  return RESULT_CONFIG[schoolId] || RESULT_CONFIG.SCH001;
}

export function computeTotal(entry, max) {
  if (!entry) return null;
  const { ha, ca1, ca2, exam } = entry;
  if ([ha, ca1, ca2, exam].some((v) => v === null || v === undefined || v === '')) return null;
  return Number(ha || 0) + Number(ca1 || 0) + Number(ca2 || 0) + Number(exam || 0);
}

export function gradeFor(total, grading) {
  if (total === null || total === undefined) return { grade: '-', remark: '-' };
  const band = grading.find((g) => total >= g.min && total <= g.max);
  return band ? { grade: band.grade, remark: band.remark } : { grade: '-', remark: '-' };
}

export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function ratingAverage(ratings) {
  const vals = Object.values(ratings).filter((v) => typeof v === 'number');
  if (!vals.length) return '0.00';
  return (vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(2);
}
