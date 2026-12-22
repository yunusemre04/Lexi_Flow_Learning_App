import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getReadingExamById, getReadingLevelById } from '../data/reading';

const FONT_SIZE_KEY = 'lexiflow_reading_font_size';
const VALID_FONT_SIZES = new Set(['sm', 'base', 'lg']);

function readInitialFontSize() {
  try {
    const saved = window.localStorage.getItem(FONT_SIZE_KEY);
    if (VALID_FONT_SIZES.has(saved)) return saved;
  } catch {
    /* ignore storage access errors */
  }
  return 'base';
}

export function useReadingSession({
  readingProgress,
  recordReadingAttempt,
  saveReadingExamResult,
  openReadingLesson,
  setReadingLessonStudied,
  resetReadingLevel,
  audio,
  showToast,
  t,
  confettiFn,
}) {
  const [view, setView] = useState('levels'); // 'levels' | 'level_menu' | 'lesson' | 'briefing' | 'session' | 'summary'
  const [selectedLevelId, setSelectedLevelId] = useState(null);
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [timerSetting, setTimerSetting] = useState('0');
  const [fontSize, setFontSizeState] = useState(readInitialFontSize);
  const [activeSession, setActiveSession] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [timerPct, setTimerPct] = useState(100);
  const [timerSecondsRemaining, setTimerSecondsRemaining] = useState(0);

  const timerIntervalRef = useRef(null);
  const hasAnsweredRef = useRef(false);
  const handleTimeoutRef = useRef(() => {});
  const sessionTimerSecondsRef = useRef(0);

  const setFontSize = useCallback((nextSize) => {
    const resolved = VALID_FONT_SIZES.has(nextSize) ? nextSize : 'base';
    setFontSizeState(resolved);
    try {
      window.localStorage.setItem(FONT_SIZE_KEY, resolved);
    } catch {
      /* ignore storage access errors */
    }
  }, []);

  const selectedLevel = useMemo(
    () => (selectedLevelId ? getReadingLevelById(selectedLevelId) : null),
    [selectedLevelId]
  );

  const selectedExam = useMemo(
    () => (selectedExamId ? getReadingExamById(selectedExamId) : null),
    [selectedExamId]
  );

  const currentQuestion = activeSession
    ? activeSession.questions[activeSession.currentIndex] || null
    : null;

  const currentParagraphIndex = useMemo(() => {
    if (!activeSession || !currentQuestion) return -1;
    return activeSession.paragraphs.findIndex((p) => p.id === currentQuestion.paragraphId);
  }, [activeSession, currentQuestion]);

  const currentParagraph =
    activeSession && currentParagraphIndex >= 0
      ? activeSession.paragraphs[currentParagraphIndex]
      : null;

  const isNewParagraph = useMemo(() => {
    if (!activeSession || !currentQuestion) return false;
    if (activeSession.currentIndex === 0) return true;
    const prevQuestion = activeSession.questions[activeSession.currentIndex - 1];
    return prevQuestion?.paragraphId !== currentQuestion.paragraphId;
  }, [activeSession, currentQuestion]);

  const stopTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const startTimer = useCallback(
    (timerSeconds) => {
      stopTimer();
      if (!timerSeconds || timerSeconds <= 0) {
        setTimerPct(100);
        setTimerSecondsRemaining(0);
        return;
      }
      setTimerPct(100);
      setTimerSecondsRemaining(timerSeconds);
      const totalMs = timerSeconds * 1000;
      const startTime = Date.now();
      timerIntervalRef.current = setInterval(() => {
        if (hasAnsweredRef.current) {
          stopTimer();
          return;
        }
        const elapsed = Date.now() - startTime;
        const remainingMs = Math.max(0, totalMs - elapsed);
        setTimerSecondsRemaining(Math.ceil(remainingMs / 1000));
        setTimerPct((remainingMs / totalMs) * 100);
        if (remainingMs <= 0) {
          stopTimer();
          hasAnsweredRef.current = true;
          handleTimeoutRef.current();
        }
      }, 100);
    },
    [stopTimer]
  );

  const recordResult = useCallback(
    (session, question, paragraph, { correct, timedOut, userAnswer }) => {
      const entry = {
        id: question.id,
        question,
        paragraph: paragraph || null,
        userAnswer: userAnswer ?? '',
        timedOut: Boolean(timedOut),
      };

      let nextScore = session.score;
      let results;
      if (correct) {
        audio?.playSuccess?.();
        nextScore = session.score + 1;
        results = {
          ...session.results,
          correct: [...session.results.correct, entry],
        };
      } else {
        audio?.playError?.();
        results = {
          ...session.results,
          missed: [...session.results.missed, entry],
        };
      }

      recordReadingAttempt?.(
        question.id,
        session.levelId,
        session.examId,
        question.questionType,
        Boolean(correct)
      );

      setActiveSession({
        ...session,
        score: nextScore,
        results,
      });

      setFeedback({
        correct: Boolean(correct),
        timedOut: Boolean(timedOut),
        userAnswer: userAnswer ?? '',
        correctAnswer: question.answer || '',
        explanation: question.explanation || '',
        hint: question.hint || '',
        evidence: question.evidence || '',
        questionType: question.questionType || 'detail',
        isLast: session.currentIndex + 1 >= session.questions.length,
      });
    },
    [audio, recordReadingAttempt]
  );

  useEffect(() => {
    handleTimeoutRef.current = () => {
      if (!activeSession || !currentQuestion) return;
      recordResult(activeSession, currentQuestion, currentParagraph, {
        correct: false,
        timedOut: true,
        userAnswer: '',
      });
    };
  });

  const openLevel = useCallback(
    (levelId) => {
      if (!levelId) return;
      audio?.playClick?.();
      stopTimer();
      setSelectedLevelId(levelId);
      setSelectedExamId(null);
      setActiveSession(null);
      setSelectedAnswer(null);
      setFeedback(null);
      setView('level_menu');
    },
    [audio, stopTimer]
  );

  const backToLevels = useCallback(() => {
    if (view !== 'levels') {
      audio?.playClick?.();
    }
    stopTimer();
    setActiveSession(null);
    setSelectedAnswer(null);
    setFeedback(null);
    setSelectedLevelId(null);
    setSelectedExamId(null);
    setView('levels');
  }, [audio, stopTimer, view]);

  const backToLevelMenu = useCallback(() => {
    audio?.playClick?.();
    stopTimer();
    setActiveSession(null);
    setSelectedAnswer(null);
    setFeedback(null);
    setSelectedExamId(null);
    setView(selectedLevelId ? 'level_menu' : 'levels');
  }, [audio, selectedLevelId, stopTimer]);

  const openLesson = useCallback(
    (levelId) => {
      const targetId = levelId || selectedLevelId;
      if (!targetId) return;
      audio?.playClick?.();
      stopTimer();
      setSelectedLevelId(targetId);
      setActiveSession(null);
      setSelectedAnswer(null);
      setFeedback(null);
      setView('lesson');
      openReadingLesson?.(targetId);
    },
    [audio, openReadingLesson, selectedLevelId, stopTimer]
  );

  const toggleLessonStudied = useCallback(
    async (levelId, explicitVal) => {
      const targetId = levelId || selectedLevelId;
      if (!targetId) return;
      const currentRow = readingProgress?.lessonProgress?.[targetId];
      const currentStudied = Boolean(currentRow && Number(currentRow.studied) === 1);
      const nextStudied = explicitVal === undefined ? !currentStudied : Boolean(explicitVal);
      audio?.playClick?.();
      await setReadingLessonStudied?.(targetId, nextStudied);
      if (nextStudied) {
        showToast?.(t('reading.lessonStudiedToast'), 'success');
      }
    },
    [audio, readingProgress, selectedLevelId, setReadingLessonStudied, showToast, t]
  );

  const openExamBriefing = useCallback(
    (examId) => {
      const exam = examId ? getReadingExamById(examId) : null;
      if (!exam) return;
      audio?.playClick?.();
      stopTimer();
      setSelectedLevelId(exam.level);
      setSelectedExamId(exam.id);
      setActiveSession(null);
      setSelectedAnswer(null);
      setFeedback(null);
      setView('briefing');
    },
    [audio, stopTimer]
  );

  const startExam = useCallback(
    (examIdOverride) => {
      const targetExamId = examIdOverride || selectedExamId;
      const exam = targetExamId ? getReadingExamById(targetExamId) : null;
      if (!exam || !Array.isArray(exam.questions) || exam.questions.length === 0) return;

      audio?.playClick?.();
      stopTimer();
      hasAnsweredRef.current = false;

      const prevRow = readingProgress?.examProgress?.[exam.id];
      const prevBestAccuracy = Number(prevRow?.best_accuracy || 0);
      const prevAttempts = Number(prevRow?.attempts || 0);
      const timerSeconds = Math.max(0, parseInt(timerSetting, 10) || 0);

      sessionTimerSecondsRef.current = timerSeconds;
      setSelectedLevelId(exam.level);
      setSelectedExamId(exam.id);
      setSelectedAnswer(null);
      setFeedback(null);

      // Keep authored paragraph & option order intact for accurate passage progression.
      const session = {
        levelId: exam.level,
        examId: exam.id,
        examNumber: exam.examNumber,
        examTitle: exam.title,
        difficulty: exam.difficulty,
        optionCount: exam.optionCount,
        paragraphs: exam.paragraphs || [],
        questions: exam.questions,
        currentIndex: 0,
        results: { correct: [], missed: [] },
        timerSeconds,
        score: 0,
        prevBestAccuracy,
        prevAttempts,
        isNewRecord: false,
      };

      setActiveSession(session);
      setView('session');
      startTimer(timerSeconds);
    },
    [audio, readingProgress, selectedExamId, startTimer, stopTimer, timerSetting]
  );

  const startNextExam = useCallback(() => {
    const levelId = activeSession?.levelId || selectedLevelId;
    const currentNumber = activeSession?.examNumber ?? selectedExam?.examNumber;
    if (!levelId || currentNumber == null) return;
    const level = getReadingLevelById(levelId);
    if (!level) return;
    const nextExam = (level.exams || []).find((exam) => exam.examNumber === currentNumber + 1);
    if (!nextExam) return;
    startExam(nextExam.id);
  }, [activeSession, selectedExam, selectedLevelId, startExam]);

  const submitAnswer = useCallback(
    (option) => {
      if (hasAnsweredRef.current || !activeSession || !currentQuestion) return;
      hasAnsweredRef.current = true;
      stopTimer();
      setSelectedAnswer(option);
      const isCorrect = option === currentQuestion.answer;
      recordResult(activeSession, currentQuestion, currentParagraph, {
        correct: isCorrect,
        timedOut: false,
        userAnswer: option,
      });
    },
    [activeSession, currentParagraph, currentQuestion, recordResult, stopTimer]
  );

  const advance = useCallback(() => {
    if (!activeSession) return;
    audio?.playClick?.();
    const nextIndex = activeSession.currentIndex + 1;

    if (nextIndex >= activeSession.questions.length) {
      stopTimer();
      setSelectedAnswer(null);
      setFeedback(null);

      const finalScore = activeSession.results.correct.length;
      const total = activeSession.questions.length;
      const finalAcc = total > 0 ? Math.round((finalScore / total) * 100) : 0;
      const isNewRecord =
        finalAcc > (activeSession.prevBestAccuracy || 0) || (activeSession.prevAttempts || 0) === 0;

      saveReadingExamResult?.(
        activeSession.examId,
        activeSession.levelId,
        activeSession.examNumber,
        finalScore,
        total
      );

      setActiveSession({
        ...activeSession,
        score: finalScore,
        isNewRecord,
      });

      audio?.playSuccess?.();
      if (finalAcc >= 70 && confettiFn) {
        confettiFn({ particleCount: 90, spread: 80, origin: { y: 0.5 } });
      }
      setView('summary');
      return;
    }

    hasAnsweredRef.current = false;
    setSelectedAnswer(null);
    setFeedback(null);
    setActiveSession({ ...activeSession, currentIndex: nextIndex });
    startTimer(sessionTimerSecondsRef.current);
  }, [activeSession, audio, confettiFn, saveReadingExamResult, startTimer, stopTimer]);

  const quitSession = useCallback(() => {
    stopTimer();
    audio?.playClick?.();
    setSelectedAnswer(null);
    setFeedback(null);
    setActiveSession(null);
    setView(selectedLevelId ? 'level_menu' : 'levels');
  }, [audio, selectedLevelId, stopTimer]);

  const resetLevelProgress = useCallback(
    async (levelId) => {
      const targetId = levelId || selectedLevelId;
      if (!targetId) return;
      audio?.playClick?.();
      await resetReadingLevel?.(targetId);
      showToast?.(t('reading.resetToast'), 'info');
    },
    [audio, resetReadingLevel, selectedLevelId, showToast, t]
  );

  useEffect(() => stopTimer, [stopTimer]);

  return {
    view,
    selectedLevelId,
    selectedLevel,
    selectedExamId,
    selectedExam,
    timerSetting,
    setTimerSetting,
    fontSize,
    setFontSize,
    activeSession,
    currentQuestion,
    currentParagraph,
    currentParagraphIndex,
    isNewParagraph,
    selectedAnswer,
    feedback,
    timerPct,
    timerSecondsRemaining,
    openLevel,
    backToLevels,
    backToLevelMenu,
    openLesson,
    toggleLessonStudied,
    openExamBriefing,
    startExam,
    startNextExam,
    submitAnswer,
    advance,
    quitSession,
    resetLevelProgress,
  };
}
