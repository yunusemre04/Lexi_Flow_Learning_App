import { CORE_TENSES_TOPICS } from './topicsCoreTenses';
import { STRUCTURE_TOPICS } from './topicsStructure';
import { ADVANCED_TOPICS } from './topicsAdvanced';
import { GRAMMAR_LESSONS_TR } from './lessons/tr';
import { GRAMMAR_LESSONS_ES } from './lessons/es';
import { GRAMMAR_LESSONS_DE } from './lessons/de';
import { GRAMMAR_LESSONS_FR } from './lessons/fr';

const GRAMMAR_LESSON_LOCALES = {
  tr: GRAMMAR_LESSONS_TR,
  es: GRAMMAR_LESSONS_ES,
  de: GRAMMAR_LESSONS_DE,
  fr: GRAMMAR_LESSONS_FR,
};

export function getLocalizedGrammarTopic(topic, lang = 'en') {
  if (!topic || !lang || lang === 'en') return topic;
  const localized = GRAMMAR_LESSON_LOCALES[lang]?.[topic.id];
  if (!localized) return topic;
  return {
    ...topic,
    title: localized.title || topic.title,
    shortDesc: localized.shortDesc || topic.shortDesc,
    lesson: localized.lesson
      ? {
          ...topic.lesson,
          ...localized.lesson,
        }
      : topic.lesson,
  };
}

export const GRAMMAR_TOPICS = [...CORE_TENSES_TOPICS, ...STRUCTURE_TOPICS, ...ADVANCED_TOPICS].sort(
  (a, b) => a.order - b.order
);

export const GRAMMAR_QUESTION_TYPES = [
  {
    key: 'multiple_choice',
    titleKey: 'grammar.typeMcTitle',
    descKey: 'grammar.typeMcDesc',
    eyebrowKey: 'grammar.typeMcEyebrow',
  },
  {
    key: 'fill_blank',
    titleKey: 'grammar.typeFbTitle',
    descKey: 'grammar.typeFbDesc',
    eyebrowKey: 'grammar.typeFbEyebrow',
  },
  {
    key: 'error_correction',
    titleKey: 'grammar.typeEcTitle',
    descKey: 'grammar.typeEcDesc',
    eyebrowKey: 'grammar.typeEcEyebrow',
  },
  {
    key: 'sentence_order',
    titleKey: 'grammar.typeSoTitle',
    descKey: 'grammar.typeSoDesc',
    eyebrowKey: 'grammar.typeSoEyebrow',
  },
];

export function getGrammarTopicById(topicId) {
  return GRAMMAR_TOPICS.find((topic) => topic.id === topicId) || null;
}

export function getGrammarQuestions(topicId, questionType) {
  const topic = getGrammarTopicById(topicId);
  return topic?.questions?.[questionType] || [];
}

export function normalizeGrammarAnswer(str) {
  return String(str ?? '')
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/\s*[.?!]+$/g, '')
    .trim();
}

export function isFillBlankCorrect(input, question) {
  if (!question) return false;
  const normalizedInput = normalizeGrammarAnswer(input);
  if (!normalizedInput) return false;
  const candidates = [
    question.answer,
    ...(Array.isArray(question.acceptedAnswers) ? question.acceptedAnswers : []),
  ].filter((value) => value != null && String(value).trim().length > 0);
  return candidates.some((candidate) => normalizeGrammarAnswer(candidate) === normalizedInput);
}

export function isSentenceOrderCorrect(tokens, question) {
  if (!Array.isArray(tokens) || !question) return false;
  const joined = tokens.join(' ').trim();
  if (!joined) return false;
  const withPunctuation = `${joined}${question.punctuation || ''}`;
  const normWith = normalizeGrammarAnswer(withPunctuation);
  const normWithout = normalizeGrammarAnswer(joined);
  const candidates = [
    question.answer,
    ...(Array.isArray(question.acceptedAnswers) ? question.acceptedAnswers : []),
  ].filter((value) => value != null && String(value).trim().length > 0);
  return candidates.some((candidate) => {
    const normCandidate = normalizeGrammarAnswer(candidate);
    return normWith === normCandidate || normWithout === normCandidate;
  });
}

export function computeTypeStats(topic, typeKey, questionProgressMap = {}) {
  const questions = topic?.questions?.[typeKey] || [];
  let attempted = 0;
  let mastered = 0;
  let correctTotal = 0;
  let wrongTotal = 0;

  for (const question of questions) {
    const row = questionProgressMap?.[question.id];
    const correct = Number(row?.correct_count || 0);
    const wrong = Number(row?.wrong_count || 0);
    const mastery = Number(row?.mastery_level || 0);
    if (correct + wrong > 0) attempted += 1;
    if (mastery >= 3) mastered += 1;
    correctTotal += correct;
    wrongTotal += wrong;
  }

  const totalAttempts = correctTotal + wrongTotal;
  const accuracy = totalAttempts > 0 ? Math.round((correctTotal / totalAttempts) * 100) : null;

  return {
    total: questions.length,
    attempted,
    mastered,
    correctTotal,
    wrongTotal,
    accuracy,
  };
}

export function computeTopicStats(topic, grammarProgress = {}) {
  const questionProgressMap = grammarProgress?.questionProgress || {};
  const lessonProgressMap = grammarProgress?.lessonProgress || {};
  const byType = {};

  let totalQuestions = 0;
  let attemptedQuestions = 0;
  let masteredQuestions = 0;
  let correctTotal = 0;
  let wrongTotal = 0;

  for (const typeDef of GRAMMAR_QUESTION_TYPES) {
    const stats = computeTypeStats(topic, typeDef.key, questionProgressMap);
    byType[typeDef.key] = stats;
    totalQuestions += stats.total;
    attemptedQuestions += stats.attempted;
    masteredQuestions += stats.mastered;
    correctTotal += stats.correctTotal;
    wrongTotal += stats.wrongTotal;
  }

  const totalAttempts = correctTotal + wrongTotal;
  const accuracy = totalAttempts > 0 ? Math.round((correctTotal / totalAttempts) * 100) : null;
  const lessonRow = topic ? lessonProgressMap[topic.id] : null;
  const lessonStudied = Boolean(lessonRow && Number(lessonRow.studied) === 1);
  const lessonOpened = Boolean(lessonRow && (lessonRow.last_opened || lessonStudied));

  return {
    totalQuestions,
    attemptedQuestions,
    masteredQuestions,
    correctTotal,
    wrongTotal,
    accuracy,
    lessonStudied,
    lessonOpened,
    byType,
  };
}

export function computeOverallGrammarStats(grammarProgress = {}) {
  let lessonsStudied = 0;
  let totalQuestions = 0;
  let attemptedQuestions = 0;
  let masteredQuestions = 0;
  let correctTotal = 0;
  let wrongTotal = 0;

  for (const topic of GRAMMAR_TOPICS) {
    const stats = computeTopicStats(topic, grammarProgress);
    if (stats.lessonStudied) lessonsStudied += 1;
    totalQuestions += stats.totalQuestions;
    attemptedQuestions += stats.attemptedQuestions;
    masteredQuestions += stats.masteredQuestions;
    correctTotal += stats.correctTotal;
    wrongTotal += stats.wrongTotal;
  }

  const totalAttempts = correctTotal + wrongTotal;
  const accuracy = totalAttempts > 0 ? Math.round((correctTotal / totalAttempts) * 100) : null;

  return {
    totalTopics: GRAMMAR_TOPICS.length,
    lessonsStudied,
    totalQuestions,
    attemptedQuestions,
    masteredQuestions,
    correctTotal,
    wrongTotal,
    accuracy,
  };
}
