import { LEVEL_A1 } from './levelA1';
import { LEVEL_A2 } from './levelA2';
import { LEVEL_B1 } from './levelB1';
import { LEVEL_B2 } from './levelB2';
import { LEVEL_C1 } from './levelC1';
import { LEVEL_C2 } from './levelC2';
import { READING_LESSONS_TR } from './lessons/tr';
import { READING_LESSONS_ES } from './lessons/es';
import { READING_LESSONS_DE } from './lessons/de';
import { READING_LESSONS_FR } from './lessons/fr';

const READING_LESSON_LOCALES = {
  tr: READING_LESSONS_TR,
  es: READING_LESSONS_ES,
  de: READING_LESSONS_DE,
  fr: READING_LESSONS_FR,
};

export function getLocalizedReadingLevel(level, lang = 'en') {
  if (!level || !lang || lang === 'en') return level;
  const localized = READING_LESSON_LOCALES[lang]?.[level.id];
  if (!localized) return level;
  return {
    ...level,
    title: localized.title || level.title,
    shortDesc: localized.shortDesc || level.shortDesc,
    lesson: localized.lesson
      ? {
          ...level.lesson,
          ...localized.lesson,
          workedExample: localized.lesson.workedExample
            ? {
                ...level.lesson?.workedExample,
                ...localized.lesson.workedExample,
              }
            : level.lesson?.workedExample,
        }
      : level.lesson,
  };
}

export const READING_LEVELS = [LEVEL_A1, LEVEL_A2, LEVEL_B1, LEVEL_B2, LEVEL_C1, LEVEL_C2].sort(
  (a, b) => a.order - b.order
);

export const READING_QUESTION_TYPES = [
  {
    key: 'main_idea',
    titleKey: 'reading.typeMainIdea',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    key: 'detail',
    titleKey: 'reading.typeDetail',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    key: 'inference',
    titleKey: 'reading.typeInference',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200',
  },
  {
    key: 'vocabulary',
    titleKey: 'reading.typeVocabulary',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    key: 'purpose',
    titleKey: 'reading.typePurpose',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    key: 'tone',
    titleKey: 'reading.typeTone',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    key: 'reference',
    titleKey: 'reading.typeReference',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    key: 'true_false',
    titleKey: 'reading.typeTrueFalse',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    key: 'logical_next',
    titleKey: 'reading.typeLogicalNext',
    badgeClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  },
];

export const READING_DIFFICULTIES = [
  {
    key: 'beginner',
    labelKey: 'reading.diffBeginner',
    optionCount: 4,
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    key: 'medium',
    labelKey: 'reading.diffMedium',
    optionCount: 5,
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    key: 'hard',
    labelKey: 'reading.diffHard',
    optionCount: 5,
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
];

export function getReadingLevelById(levelId) {
  return READING_LEVELS.find((level) => level.id === levelId) || null;
}

export function getReadingExamById(examId) {
  for (const level of READING_LEVELS) {
    const found = (level.exams || []).find((exam) => exam.id === examId);
    if (found) return found;
  }
  return null;
}

export function getReadingQuestionTypeMeta(typeKey) {
  return (
    READING_QUESTION_TYPES.find((item) => item.key === typeKey) || {
      key: typeKey || 'detail',
      titleKey: 'reading.typeDetail',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    }
  );
}

export function computeExamStats(exam, readingProgress = {}) {
  const row = exam ? readingProgress?.examProgress?.[exam.id] : null;
  return {
    examId: exam?.id || '',
    bestScore: Number(row?.best_score || 0),
    bestAccuracy: Number(row?.best_accuracy || 0),
    lastScore: Number(row?.last_score || 0),
    attempts: Number(row?.attempts || 0),
    passed: Boolean(row && Number(row.passed) === 1),
    lastPracticed: row?.last_practiced || null,
    totalQuestions: exam?.questions?.length || 0,
    paragraphCount: exam?.paragraphs?.length || 0,
    optionCount: exam?.optionCount || 4,
    difficulty: exam?.difficulty || 'beginner',
  };
}

export function computeLevelStats(level, readingProgress = {}) {
  const exams = level?.exams || [];
  const questionProgressMap = readingProgress?.questionProgress || {};
  const lessonProgressMap = readingProgress?.lessonProgress || {};

  let completedExams = 0;
  let passedExams = 0;
  let bestAccuracySum = 0;
  let totalParagraphs = 0;
  let totalQuestions = 0;
  let attemptedQuestions = 0;
  let masteredQuestions = 0;
  let correctTotal = 0;
  let wrongTotal = 0;

  for (const exam of exams) {
    const stats = computeExamStats(exam, readingProgress);
    totalParagraphs += stats.paragraphCount;
    totalQuestions += stats.totalQuestions;
    if (stats.attempts > 0) {
      completedExams += 1;
      bestAccuracySum += stats.bestAccuracy;
    }
    if (stats.passed) passedExams += 1;

    for (const question of exam.questions || []) {
      const qRow = questionProgressMap?.[question.id];
      const correct = Number(qRow?.correct_count || 0);
      const wrong = Number(qRow?.wrong_count || 0);
      const mastery = Number(qRow?.mastery_level || 0);
      if (correct + wrong > 0) attemptedQuestions += 1;
      if (mastery >= 3) masteredQuestions += 1;
      correctTotal += correct;
      wrongTotal += wrong;
    }
  }

  const totalAttempts = correctTotal + wrongTotal;
  const accuracy = totalAttempts > 0 ? Math.round((correctTotal / totalAttempts) * 100) : null;
  const avgBestAccuracy = completedExams > 0 ? Math.round(bestAccuracySum / completedExams) : null;
  const lessonRow = level ? lessonProgressMap[level.id] : null;
  const lessonStudied = Boolean(lessonRow && Number(lessonRow.studied) === 1);
  const lessonOpened = Boolean(lessonRow && (lessonRow.last_opened || lessonStudied));

  return {
    totalExams: exams.length,
    completedExams,
    passedExams,
    totalParagraphs,
    totalQuestions,
    attemptedQuestions,
    masteredQuestions,
    correctTotal,
    wrongTotal,
    accuracy,
    avgBestAccuracy,
    lessonStudied,
    lessonOpened,
  };
}

export function computeOverallReadingStats(readingProgress = {}) {
  let lessonsStudied = 0;
  let totalExams = 0;
  let completedExams = 0;
  let passedExams = 0;
  let totalParagraphs = 0;
  let totalQuestions = 0;
  let attemptedQuestions = 0;
  let masteredQuestions = 0;
  let correctTotal = 0;
  let wrongTotal = 0;

  for (const level of READING_LEVELS) {
    const stats = computeLevelStats(level, readingProgress);
    if (stats.lessonStudied) lessonsStudied += 1;
    totalExams += stats.totalExams;
    completedExams += stats.completedExams;
    passedExams += stats.passedExams;
    totalParagraphs += stats.totalParagraphs;
    totalQuestions += stats.totalQuestions;
    attemptedQuestions += stats.attemptedQuestions;
    masteredQuestions += stats.masteredQuestions;
    correctTotal += stats.correctTotal;
    wrongTotal += stats.wrongTotal;
  }

  const totalAttempts = correctTotal + wrongTotal;
  const accuracy = totalAttempts > 0 ? Math.round((correctTotal / totalAttempts) * 100) : null;

  return {
    totalLevels: READING_LEVELS.length,
    lessonsStudied,
    totalExams,
    completedExams,
    passedExams,
    totalParagraphs,
    totalQuestions,
    attemptedQuestions,
    masteredQuestions,
    accuracy,
  };
}

export function computeExamSkillBreakdown(results = {}) {
  const byType = new Map();
  const addItems = (items, isCorrect) => {
    for (const item of items || []) {
      const type = item?.question?.questionType || 'detail';
      const entry = byType.get(type) || { type, total: 0, correct: 0 };
      entry.total += 1;
      if (isCorrect) entry.correct += 1;
      byType.set(type, entry);
    }
  };

  addItems(results?.correct, true);
  addItems(results?.missed, false);

  return Array.from(byType.values())
    .map((entry) => ({
      ...entry,
      accuracy: entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total || a.type.localeCompare(b.type));
}
