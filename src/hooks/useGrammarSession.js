import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getGrammarQuestions,
  getGrammarTopicById,
  isFillBlankCorrect,
  isSentenceOrderCorrect,
} from '../data/grammar';

const DEFAULT_SETTINGS = {
  count: 'all',
  customCount: '',
  timer: '0',
  filter: 'all',
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function filterQuestionsByProgress(questions, questionProgressMap = {}, filter = 'all') {
  if (!Array.isArray(questions) || questions.length === 0) return [];
  if (filter === 'unanswered') {
    return questions.filter((q) => {
      const row = questionProgressMap?.[q.id];
      const total = Number(row?.correct_count || 0) + Number(row?.wrong_count || 0);
      return total === 0;
    });
  }
  if (filter === 'weak') {
    const strict = questions.filter((q) => {
      const row = questionProgressMap?.[q.id];
      const correct = Number(row?.correct_count || 0);
      const wrong = Number(row?.wrong_count || 0);
      const mastery = Number(row?.mastery_level || 0);
      return wrong > 0 && (wrong / Math.max(1, correct + wrong) >= 0.3 || mastery <= 1);
    });
    if (strict.length > 0) return strict;
    return questions.filter((q) => Number(questionProgressMap?.[q.id]?.wrong_count || 0) > 0);
  }
  return questions;
}

export function useGrammarSession({
  grammarProgress,
  recordGrammarAttempt,
  openGrammarLesson,
  setGrammarLessonStudied,
  resetGrammarTopic,
  audio,
  showToast,
  t,
  confettiFn,
}) {
  const [portalCategory, setPortalCategory] = useState('vocabulary'); // 'vocabulary' | 'grammar'
  const [view, setView] = useState('topics'); // 'topics' | 'topic_menu' | 'lesson' | 'settings' | 'session' | 'summary'
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [activeSession, setActiveSession] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [timerPct, setTimerPct] = useState(100);
  const [timerSecondsRemaining, setTimerSecondsRemaining] = useState(0);

  // Multiple choice state
  const [mcAnswered, setMcAnswered] = useState(null);

  // Fill blank state
  const [blankInput, setBlankInput] = useState('');
  const [blankLocked, setBlankLocked] = useState(false);

  // Error correction state
  const [ecAnswered, setEcAnswered] = useState(null);

  // Sentence order state
  const [orderTiles, setOrderTiles] = useState([]); // [{ id, text, used }]
  const [orderSlots, setOrderSlots] = useState([]); // [tile | null]

  const timerIntervalRef = useRef(null);
  const hasAnsweredRef = useRef(false);
  const handleTimeoutRef = useRef(() => {});
  const sessionTimerSecondsRef = useRef(0);

  const selectedTopic = useMemo(
    () => (selectedTopicId ? getGrammarTopicById(selectedTopicId) : null),
    [selectedTopicId]
  );

  const currentQuestion = activeSession
    ? activeSession.questions[activeSession.currentIndex] || null
    : null;

  const stopTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const filteredQuestionsPreview = useCallback(
    (topicId, typeKey, filter = 'all') => {
      const pool = getGrammarQuestions(topicId, typeKey);
      return filterQuestionsByProgress(pool, grammarProgress?.questionProgress || {}, filter);
    },
    [grammarProgress]
  );

  const setupSentenceOrder = useCallback((question) => {
    const tokens = Array.isArray(question?.tokens) ? question.tokens : [];
    const baseTiles = tokens.map((text, idx) => ({ id: idx, text, used: false }));
    let shuffled = shuffle(baseTiles);
    if (tokens.length > 2 && new Set(tokens).size > 1) {
      let attempts = 0;
      while (attempts < 3 && shuffled.every((item, idx) => item.text === tokens[idx])) {
        shuffled = shuffle(baseTiles);
        attempts += 1;
      }
    }
    setOrderTiles(shuffled);
    setOrderSlots(new Array(tokens.length).fill(null));
  }, []);

  const resetQuestionInputs = useCallback(
    (questionType, question) => {
      setMcAnswered(null);
      setBlankInput('');
      setBlankLocked(false);
      setEcAnswered(null);
      if (questionType === 'sentence_order') {
        setupSentenceOrder(question);
      } else {
        setOrderTiles([]);
        setOrderSlots([]);
      }
    },
    [setupSentenceOrder]
  );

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

  const loadQuestion = useCallback(
    (session) => {
      stopTimer();
      setFeedback(null);
      hasAnsweredRef.current = false;

      const question = session.questions[session.currentIndex];
      if (!question) {
        setView('summary');
        return;
      }

      resetQuestionInputs(session.questionType, question);
      startTimer(sessionTimerSecondsRef.current);
    },
    [resetQuestionInputs, startTimer, stopTimer]
  );

  const recordResult = useCallback(
    (session, question, { correct, timedOut, userAnswer }) => {
      const entry = {
        id: question.id,
        question,
        userAnswer: userAnswer ?? '',
        timedOut: Boolean(timedOut),
      };

      let nextStreak = 0;
      let nextScore = session.score;
      let results;

      if (correct) {
        audio?.playSuccess?.();
        nextStreak = session.streak + 1;
        nextScore = session.score + (10 + nextStreak * 2);
        results = {
          ...session.results,
          correct: [...session.results.correct, entry],
        };
        if (nextStreak % 5 === 0 && confettiFn) {
          confettiFn({ particleCount: 50, spread: 65, origin: { y: 0.6 } });
        }
      } else {
        audio?.playError?.();
        nextStreak = 0;
        results = {
          ...session.results,
          missed: [...session.results.missed, entry],
        };
      }

      recordGrammarAttempt?.(question.id, session.topicId, session.questionType, Boolean(correct));

      const updatedSession = {
        ...session,
        streak: nextStreak,
        score: nextScore,
        results,
      };
      setActiveSession(updatedSession);
      setFeedback({
        correct: Boolean(correct),
        timedOut: Boolean(timedOut),
        userAnswer: userAnswer ?? '',
        correctAnswer: question.answer || '',
        explanation: question.explanation || '',
        hint: question.hint || '',
        errorFocus: question.errorFocus || '',
        isLast: session.currentIndex + 1 >= session.questions.length,
      });
    },
    [audio, confettiFn, recordGrammarAttempt]
  );

  // Keep timeout handler pointing at latest session/question closures.
  useEffect(() => {
    handleTimeoutRef.current = () => {
      if (!activeSession || !currentQuestion) return;
      if (activeSession.questionType === 'fill_blank') {
        setBlankLocked(true);
      }
      recordResult(activeSession, currentQuestion, {
        correct: false,
        timedOut: true,
        userAnswer: '',
      });
    };
  });

  const openTopic = useCallback(
    (topicId) => {
      if (!topicId) return;
      audio?.playClick?.();
      stopTimer();
      setSelectedTopicId(topicId);
      setSelectedType(null);
      setActiveSession(null);
      setFeedback(null);
      setView('topic_menu');
    },
    [audio, stopTimer]
  );

  const backToTopics = useCallback(() => {
    if (view !== 'topics') {
      audio?.playClick?.();
    }
    stopTimer();
    setActiveSession(null);
    setFeedback(null);
    setSelectedTopicId(null);
    setSelectedType(null);
    setView('topics');
  }, [audio, stopTimer, view]);

  const backToTopicMenu = useCallback(() => {
    audio?.playClick?.();
    stopTimer();
    setActiveSession(null);
    setFeedback(null);
    setSelectedType(null);
    setView(selectedTopicId ? 'topic_menu' : 'topics');
  }, [audio, selectedTopicId, stopTimer]);

  const openLesson = useCallback(
    (topicId) => {
      const targetId = topicId || selectedTopicId;
      if (!targetId) return;
      audio?.playClick?.();
      stopTimer();
      setSelectedTopicId(targetId);
      setActiveSession(null);
      setFeedback(null);
      setView('lesson');
      openGrammarLesson?.(targetId);
    },
    [audio, openGrammarLesson, selectedTopicId, stopTimer]
  );

  const toggleLessonStudied = useCallback(
    async (topicId, explicitVal) => {
      const targetId = topicId || selectedTopicId;
      if (!targetId) return;
      const currentRow = grammarProgress?.lessonProgress?.[targetId];
      const currentStudied = Boolean(currentRow && Number(currentRow.studied) === 1);
      const nextStudied = explicitVal === undefined ? !currentStudied : Boolean(explicitVal);
      audio?.playClick?.();
      await setGrammarLessonStudied?.(targetId, nextStudied);
      if (nextStudied) {
        showToast?.(t('grammar.lessonStudiedToast'), 'success');
      }
    },
    [audio, grammarProgress, selectedTopicId, setGrammarLessonStudied, showToast, t]
  );

  const openTypeSettings = useCallback(
    (typeKey) => {
      audio?.playClick?.();
      stopTimer();
      setSelectedType(typeKey);
      setActiveSession(null);
      setFeedback(null);
      setSettings((prev) => ({
        count: 'all',
        customCount: '',
        timer: prev.timer || '0',
        filter: 'all',
      }));
      setView('settings');
    },
    [audio, stopTimer]
  );

  const startSession = useCallback(
    (override = {}) => {
      const topicId = override?.topicId || selectedTopicId;
      const questionType = override?.questionType || selectedType;
      const topic = topicId ? getGrammarTopicById(topicId) : null;
      if (!topic || !questionType) return;

      audio?.playClick?.();
      stopTimer();

      const timerSeconds = Math.max(0, parseInt(override?.timer ?? settings.timer, 10) || 0);
      let selectedQuestions;

      if (Array.isArray(override?.onlyQuestions)) {
        if (override.onlyQuestions.length === 0) {
          showToast?.(t('grammar.toastNoQuestions'), 'error');
          return;
        }
        selectedQuestions = [...override.onlyQuestions];
      } else {
        const filter = override?.filter ?? settings.filter ?? 'all';
        const pool = filteredQuestionsPreview(topicId, questionType, filter);
        if (pool.length === 0) {
          showToast?.(
            t(filter === 'all' ? 'grammar.toastNoQuestions' : 'grammar.toastTopicEmptyFilter'),
            'error'
          );
          return;
        }

        const rawCount = override?.count ?? settings.count ?? 'all';
        let countNum;
        if (rawCount === 'all') {
          countNum = pool.length;
        } else if (rawCount === 'custom') {
          const parsed = parseInt(override?.customCount ?? settings.customCount, 10);
          if (!Number.isInteger(parsed) || parsed < 1 || parsed > pool.length) {
            showToast?.(t('lobby.customCountHint', { max: pool.length }), 'error');
            return;
          }
          countNum = parsed;
        } else {
          const parsed = parseInt(rawCount, 10);
          countNum = Number.isInteger(parsed) && parsed > 0 ? Math.min(pool.length, parsed) : pool.length;
        }

        selectedQuestions = shuffle(pool).slice(0, countNum);
      }

      sessionTimerSecondsRef.current = timerSeconds;
      setSelectedTopicId(topic.id);
      setSelectedType(questionType);

      const session = {
        topicId: topic.id,
        topicTitle: topic.title,
        questionType,
        questions: selectedQuestions,
        currentIndex: 0,
        streak: 0,
        score: 0,
        timerSeconds,
        results: { correct: [], missed: [] },
      };

      setActiveSession(session);
      setView('session');
      loadQuestion(session);
    },
    [
      audio,
      filteredQuestionsPreview,
      loadQuestion,
      selectedTopicId,
      selectedType,
      settings,
      showToast,
      stopTimer,
      t,
    ]
  );

  const practiceMissedQuestions = useCallback(() => {
    if (!activeSession || !activeSession.results?.missed?.length) return;
    const missedQuestions = activeSession.results.missed.map((entry) => entry.question).filter(Boolean);
    if (missedQuestions.length === 0) return;
    startSession({
      topicId: activeSession.topicId,
      questionType: activeSession.questionType,
      onlyQuestions: missedQuestions,
      timer: String(activeSession.timerSeconds ?? settings.timer ?? '0'),
    });
  }, [activeSession, settings.timer, startSession]);

  const submitMultipleChoice = useCallback(
    (option) => {
      if (hasAnsweredRef.current || !activeSession || !currentQuestion) return;
      hasAnsweredRef.current = true;
      stopTimer();
      setMcAnswered(option);
      const isCorrect = option === currentQuestion.answer;
      recordResult(activeSession, currentQuestion, {
        correct: isCorrect,
        timedOut: false,
        userAnswer: option,
      });
    },
    [activeSession, currentQuestion, recordResult, stopTimer]
  );

  const submitFillBlank = useCallback(() => {
    if (hasAnsweredRef.current || !activeSession || !currentQuestion) return;
    const trimmed = blankInput.trim();
    if (!trimmed) {
      showToast?.(t('toast.typeAnswerFirst'), 'info');
      return;
    }
    hasAnsweredRef.current = true;
    stopTimer();
    setBlankLocked(true);
    const isCorrect = isFillBlankCorrect(trimmed, currentQuestion);
    recordResult(activeSession, currentQuestion, {
      correct: isCorrect,
      timedOut: false,
      userAnswer: trimmed,
    });
  }, [activeSession, blankInput, currentQuestion, recordResult, showToast, stopTimer, t]);

  const submitErrorCorrection = useCallback(
    (option) => {
      if (hasAnsweredRef.current || !activeSession || !currentQuestion) return;
      hasAnsweredRef.current = true;
      stopTimer();
      setEcAnswered(option);
      const isCorrect = option === currentQuestion.answer;
      recordResult(activeSession, currentQuestion, {
        correct: isCorrect,
        timedOut: false,
        userAnswer: option,
      });
    },
    [activeSession, currentQuestion, recordResult, stopTimer]
  );

  const pickOrderTile = useCallback(
    (tile) => {
      if (hasAnsweredRef.current || !tile || tile.used) return;
      audio?.playClick?.();
      setOrderSlots((slots) => {
        if (slots.some((slot) => slot && slot.id === tile.id)) return slots;
        const firstEmpty = slots.findIndex((slot) => slot === null);
        if (firstEmpty === -1) return slots;
        const next = [...slots];
        next[firstEmpty] = tile;
        return next;
      });
      setOrderTiles((tiles) =>
        tiles.map((item) => (item.id === tile.id ? { ...item, used: true } : item))
      );
    },
    [audio]
  );

  const removeOrderSlot = useCallback(
    (slotIdx) => {
      if (hasAnsweredRef.current) return;
      const tile = orderSlots[slotIdx];
      if (!tile) return;
      audio?.playClick?.();
      setOrderSlots((slots) => {
        const next = [...slots];
        next[slotIdx] = null;
        return next;
      });
      setOrderTiles((tiles) =>
        tiles.map((item) => (item.id === tile.id ? { ...item, used: false } : item))
      );
    },
    [audio, orderSlots]
  );

  const clearOrderSlots = useCallback(() => {
    if (hasAnsweredRef.current) return;
    audio?.playClick?.();
    setOrderTiles((tiles) => tiles.map((item) => ({ ...item, used: false })));
    setOrderSlots((slots) => slots.map(() => null));
  }, [audio]);

  const submitSentenceOrder = useCallback(() => {
    if (hasAnsweredRef.current || !activeSession || !currentQuestion) return;
    if (orderSlots.length === 0 || orderSlots.some((slot) => slot === null)) return;
    hasAnsweredRef.current = true;
    stopTimer();
    const tokens = orderSlots.map((slot) => slot.text);
    const userAnswer = `${tokens.join(' ')}${currentQuestion.punctuation || ''}`;
    const isCorrect = isSentenceOrderCorrect(tokens, currentQuestion);
    recordResult(activeSession, currentQuestion, {
      correct: isCorrect,
      timedOut: false,
      userAnswer,
    });
  }, [activeSession, currentQuestion, orderSlots, recordResult, stopTimer]);

  const advance = useCallback(() => {
    if (!activeSession) return;
    audio?.playClick?.();
    const nextIndex = activeSession.currentIndex + 1;
    if (nextIndex >= activeSession.questions.length) {
      stopTimer();
      setFeedback(null);
      audio?.playSuccess?.();
      const total = activeSession.questions.length;
      const correctCount = activeSession.results.correct.length;
      const acc = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      if (acc >= 70 && confettiFn) {
        confettiFn({ particleCount: 90, spread: 80, origin: { y: 0.5 } });
      }
      setView('summary');
      return;
    }
    const nextSession = { ...activeSession, currentIndex: nextIndex };
    setActiveSession(nextSession);
    loadQuestion(nextSession);
  }, [activeSession, audio, confettiFn, loadQuestion, stopTimer]);

  const quitSession = useCallback(() => {
    stopTimer();
    audio?.playClick?.();
    setFeedback(null);
    setActiveSession(null);
    setView(selectedTopicId ? 'topic_menu' : 'topics');
  }, [audio, selectedTopicId, stopTimer]);

  const resetTopicProgress = useCallback(
    async (topicId) => {
      const targetId = topicId || selectedTopicId;
      if (!targetId) return;
      audio?.playClick?.();
      await resetGrammarTopic?.(targetId);
      showToast?.(t('grammar.resetToast'), 'info');
    },
    [audio, resetGrammarTopic, selectedTopicId, showToast, t]
  );

  useEffect(() => stopTimer, [stopTimer]);

  return {
    portalCategory,
    setPortalCategory,
    view,
    selectedTopicId,
    selectedTopic,
    selectedType,
    settings,
    setSettings,
    filteredQuestionsPreview,
    activeSession,
    currentQuestion,
    feedback,
    timerPct,
    timerSecondsRemaining,
    mcAnswered,
    blankInput,
    setBlankInput,
    blankLocked,
    ecAnswered,
    orderTiles,
    orderSlots,
    openTopic,
    backToTopics,
    backToTopicMenu,
    openLesson,
    toggleLessonStudied,
    openTypeSettings,
    startSession,
    practiceMissedQuestions,
    submitMultipleChoice,
    submitFillBlank,
    submitErrorCorrection,
    pickOrderTile,
    removeOrderSlot,
    clearOrderSlots,
    submitSentenceOrder,
    advance,
    quitSession,
    resetTopicProgress,
  };
}
