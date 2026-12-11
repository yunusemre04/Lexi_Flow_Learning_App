import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { escapeRegExp } from '../lib/levels';
import { filterWordsBySelection, matchesSetSelection } from '../lib/filterWords';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FALLBACK_QUIZ_WORDS = ['Guitar', 'Forest', 'Mountain', 'Sunrise', 'Coffee', 'Bicycle', 'Whisper', 'Journey'];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export function usePracticeSession({ words, recordAttempt, audio, showToast, t, confettiFn }) {
  const [view, setView] = useState('lobby'); // 'lobby' | 'session' | 'summary'
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [lobbyConfig, setLobbyConfig] = useState({
    mode: 'blank',
    count: '10',
    customCount: '',
    timer: '15',
    setIds: [],
    level: 'all',
    mastery: 'all',
    optionPool: 'selected',
    optionCount: '4',
  });
  const [activeSession, setActiveSession] = useState(null);
  const [feedback, setFeedback] = useState(null); // { correct, timedOut, correctWord }
  const [timerPct, setTimerPct] = useState(100);
  const [timerSecondsRemaining, setTimerSecondsRemaining] = useState(0);

  // Complete-the-word puzzle state
  const [puzzleTiles, setPuzzleTiles] = useState([]); // [{id, char, used}]
  const [puzzleSlots, setPuzzleSlots] = useState([]); // [tileId|null]

  // Quiz state
  const [quizChoices, setQuizChoices] = useState([]);
  const [quizAnswered, setQuizAnswered] = useState(null); // choice string once answered

  // Blank state
  const [blankInput, setBlankInput] = useState('');
  const [blankSentence, setBlankSentence] = useState('');
  const [blankLocked, setBlankLocked] = useState(false);

  const timerIntervalRef = useRef(null);
  const sessionConfigRef = useRef({
    mode: 'blank',
    count: 10,
    timerSeconds: 15,
    setIds: [],
    level: 'all',
    mastery: 'all',
    optionPool: 'selected',
    optionCount: 4,
  });
  const hasAnsweredRef = useRef(false);

  const currentPracticeWord = activeSession
    ? activeSession.words[activeSession.currentIndex] || null
    : null;

  const stopTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const wordsPoolPreview = useCallback(
    (selection) => filterWordsBySelection(words, selection),
    [words]
  );

  const setupBlankMode = useCallback((word) => {
    const candidates = [word.example1, word.example2, word.example3].filter((s) => s && s.trim().length > 0);
    let sentence =
      candidates.length > 0
        ? candidates[Math.floor(Math.random() * candidates.length)]
        : `The English word for "${word.turkish}" is _____.`;

    if (!sentence.includes('_____')) {
      const regex = new RegExp(`\\b${escapeRegExp(word.english)}\\b`, 'gi');
      sentence = regex.test(sentence) ? sentence.replace(regex, '_____') : `${sentence} (Target: _____)`;
    }
    setBlankSentence(sentence);
    setBlankInput('');
    setBlankLocked(false);
  }, []);

  const setupCompleteMode = useCallback((word) => {
    const target = word.english.toUpperCase();
    let pool = target.split('');
    const distractorsCount = Math.min(3, Math.max(1, 8 - pool.length));
    for (let i = 0; i < distractorsCount; i++) {
      pool.push(ALPHABET[Math.floor(Math.random() * ALPHABET.length)]);
    }
    pool = shuffle(pool);
    setPuzzleTiles(pool.map((char, index) => ({ id: index, char, used: false })));
    setPuzzleSlots(new Array(target.length).fill(null));
  }, []);

  const setupQuizMode = useCallback(
    (word) => {
      const { optionPool, setIds, optionCount = 4 } = sessionConfigRef.current;
      const neededDistractors = Math.max(1, optionCount - 1);
      let candidateWords = words;
      if (optionPool === 'selected' && setIds && setIds.length > 0) {
        candidateWords = words.filter((w) => matchesSetSelection(w, setIds));
      }

      let distractors = shuffle(
        candidateWords
          .filter((w) => w.id !== word.id && w.english.toLowerCase() !== word.english.toLowerCase())
          .map((w) => w.english)
      ).slice(0, neededDistractors);

      if (distractors.length < neededDistractors && candidateWords !== words) {
        const extra = shuffle(
          words
            .filter(
              (w) =>
                w.id !== word.id &&
                w.english.toLowerCase() !== word.english.toLowerCase() &&
                !distractors.some((d) => d.toLowerCase() === w.english.toLowerCase())
            )
            .map((w) => w.english)
        ).slice(0, neededDistractors - distractors.length);
        distractors = [...distractors, ...extra];
      }

      while (distractors.length < neededDistractors) {
        const item = FALLBACK_QUIZ_WORDS[Math.floor(Math.random() * FALLBACK_QUIZ_WORDS.length)];
        if (
          item.toLowerCase() !== word.english.toLowerCase() &&
          !distractors.some((d) => d.toLowerCase() === item.toLowerCase())
        ) {
          distractors.push(item);
        }
      }
      setQuizChoices(shuffle([word.english, ...distractors]));
      setQuizAnswered(null);
    },
    [words]
  );

  const loadQuestion = useCallback(
    (session) => {
      stopTimer();
      setFeedback(null);
      hasAnsweredRef.current = false;

      if (session.currentIndex >= session.words.length) {
        finishSessionRef.current(session);
        return;
      }

      const word = session.words[session.currentIndex];
      const mode = sessionConfigRef.current.mode;
      if (mode === 'blank') setupBlankMode(word);
      else if (mode === 'complete') setupCompleteMode(word);
      else if (mode === 'test') setupQuizMode(word);
      else if (mode === 'sentence_quiz') {
        setupBlankMode(word);
        setupQuizMode(word);
      }

      const timerSeconds = sessionConfigRef.current.timerSeconds;
      if (timerSeconds > 0) {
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
            handleFailureRef.current(true);
          }
        }, 100);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [setupBlankMode, setupCompleteMode, setupQuizMode, stopTimer]
  );

  const handleSuccessRef = useRef(() => {});
  const handleFailureRef = useRef(() => {});
  const finishSessionRef = useRef(() => {});

  const handleSuccess = useCallback(
    (word, session) => {
      audio.playSuccess();
      audio.speak(word.english);
      const nextStreak = session.streak + 1;
      const updated = {
        ...session,
        streak: nextStreak,
        score: session.score + (10 + nextStreak * 2),
        results: { ...session.results, correct: [...session.results.correct, word] },
      };
      if (nextStreak % 5 === 0 && confettiFn) {
        confettiFn({ particleCount: 50, spread: 65, origin: { y: 0.6 } });
      }
      recordAttempt(word.id, true);
      setActiveSession(updated);
      setFeedback({ correct: true, timedOut: false, correctWord: word.english, turkish: word.turkish, isLast: updated.currentIndex + 1 >= updated.words.length });
    },
    [audio, recordAttempt, confettiFn]
  );

  const handleFailure = useCallback(
    (timedOut, word, session) => {
      audio.playError();
      audio.speak(word.english);
      const updated = {
        ...session,
        streak: 0,
        results: { ...session.results, missed: [...session.results.missed, word] },
      };
      recordAttempt(word.id, false);
      setActiveSession(updated);
      setFeedback({ correct: false, timedOut, correctWord: word.english, isLast: updated.currentIndex + 1 >= updated.words.length });
    },
    [audio, recordAttempt]
  );

  const finishSession = useCallback(
    (session) => {
      stopTimer();
      audio.playSuccess();
      const total = session.words.length;
      const correct = session.results.correct.length;
      const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
      if (acc >= 75 && confettiFn) {
        confettiFn({ particleCount: 90, spread: 80, origin: { y: 0.5 } });
      }
      setActiveSession(session);
      setView('summary');
    },
    [audio, confettiFn, stopTimer]
  );

  // Keep refs current so the timer's setInterval closure always calls the latest logic
  useEffect(() => {
    handleSuccessRef.current = () => {
      if (!activeSession || !currentPracticeWord) return;
      handleSuccess(currentPracticeWord, activeSession);
    };
    handleFailureRef.current = (timedOut) => {
      if (!activeSession || !currentPracticeWord) return;
      handleFailure(timedOut, currentPracticeWord, activeSession);
    };
    finishSessionRef.current = finishSession;
  });

  const startSession = useCallback(
    (overrides = {}) => {
      audio.playClick();
      const config = { ...lobbyConfig, ...overrides };
      const pool = filterWordsBySelection(words, { setIds: config.setIds, level: config.level, mastery: config.mastery });
      if (pool.length === 0) {
        showToast(t('toast.noWordsInPool'), 'error');
        return;
      }

      let countNum;
      if (config.count === 'all') {
        countNum = pool.length;
      } else if (config.count === 'custom') {
        const parsed = parseInt(config.customCount, 10);
        if (!Number.isInteger(parsed) || parsed < 1 || parsed > pool.length) {
          showToast(t('toast.invalidCustomCount', { max: pool.length }), 'error');
          return;
        }
        countNum = parsed;
      } else {
        countNum = parseInt(config.count, 10);
      }

      const timerSeconds = parseInt(config.timer, 10);
      const optionCount = parseInt(config.optionCount, 10) === 5 ? 5 : 4;
      sessionConfigRef.current = {
        mode: config.mode,
        count: countNum,
        timerSeconds,
        setIds: config.setIds,
        level: config.level,
        mastery: config.mastery,
        optionPool: config.optionPool || 'selected',
        optionCount,
      };

      const selected = shuffle(pool).slice(0, Math.min(pool.length, countNum));
      const session = {
        words: selected,
        currentIndex: 0,
        streak: 0,
        score: 0,
        results: { correct: [], missed: [] },
      };
      setActiveSession(session);
      setView('session');
      loadQuestion(session);
    },
    [audio, lobbyConfig, words, showToast, t, loadQuestion]
  );

  const startPracticeForWord = useCallback(
    (word) => {
      sessionConfigRef.current = {
        mode: lobbyConfig.mode,
        count: 1,
        timerSeconds: parseInt(lobbyConfig.timer, 10),
        setIds: [],
        level: 'all',
        mastery: 'all',
        optionPool: lobbyConfig.optionPool || 'selected',
        optionCount: parseInt(lobbyConfig.optionCount, 10) === 5 ? 5 : 4,
      };
      const session = {
        words: [word],
        currentIndex: 0,
        streak: 0,
        score: 0,
        results: { correct: [], missed: [] },
      };
      setActiveSession(session);
      setView('session');
      loadQuestion(session);
      showToast(t('toast.practicingWord', { word: word.english }), 'info');
    },
    [lobbyConfig.mode, lobbyConfig.timer, lobbyConfig.optionPool, lobbyConfig.optionCount, loadQuestion, showToast, t]
  );

  const openModeSettings = useCallback(
    (modeKey) => {
      audio.playClick();
      setLobbyConfig((c) => ({ ...c, mode: modeKey }));
      setSettingsOpen(true);
      setView('lobby');
    },
    [audio]
  );

  const backToModesGrid = useCallback(() => {
    audio.playClick();
    stopTimer();
    setActiveSession(null);
    setSettingsOpen(false);
    setView('lobby');
  }, [audio, stopTimer]);

  const abortSession = useCallback(() => {
    stopTimer();
    audio.playClick();
    setActiveSession(null);
    setView('lobby');
  }, [audio, stopTimer]);

  const returnToLobby = useCallback(() => {
    audio.playClick();
    stopTimer();
    setActiveSession(null);
    setView('lobby');
  }, [audio, stopTimer]);

  const advance = useCallback(() => {
    audio.playClick();
    if (!activeSession) return;
    const nextSession = { ...activeSession, currentIndex: activeSession.currentIndex + 1 };
    setActiveSession(nextSession);
    loadQuestion(nextSession);
  }, [audio, activeSession, loadQuestion]);

  const submitBlank = useCallback(() => {
    if (hasAnsweredRef.current || !activeSession || !currentPracticeWord) return;
    const guess = blankInput.trim().toLowerCase();
    if (!guess) {
      showToast(t('toast.typeAnswerFirst'), 'info');
      return;
    }
    hasAnsweredRef.current = true;
    stopTimer();
    setBlankLocked(true);
    const target = currentPracticeWord.english.trim().toLowerCase();
    if (guess === target) handleSuccess(currentPracticeWord, activeSession);
    else handleFailure(false, currentPracticeWord, activeSession);
  }, [activeSession, currentPracticeWord, blankInput, showToast, stopTimer, handleSuccess, handleFailure]);

  const pickPuzzleLetter = useCallback(
    (tile) => {
      if (hasAnsweredRef.current) return;
      audio.playClick();
      setPuzzleSlots((slots) => {
        const firstEmpty = slots.findIndex((s) => s === null);
        if (firstEmpty === -1) return slots;
        const next = [...slots];
        next[firstEmpty] = tile;
        if (!next.includes(null)) {
          hasAnsweredRef.current = true;
          stopTimer();
          const spelling = next.map((t) => t.char).join('').toUpperCase();
          const target = currentPracticeWord.english.toUpperCase();
          setTimeout(() => {
            if (spelling === target) handleSuccess(currentPracticeWord, activeSession);
            else handleFailure(false, currentPracticeWord, activeSession);
          }, 0);
        }
        return next;
      });
      setPuzzleTiles((tiles) => tiles.map((t) => (t.id === tile.id ? { ...t, used: true } : t)));
    },
    [audio, currentPracticeWord, activeSession, handleSuccess, handleFailure, stopTimer]
  );

  const removePuzzleLetter = useCallback(
    (slotIdx) => {
      if (hasAnsweredRef.current) return;
      audio.playClick();
      setPuzzleSlots((slots) => {
        const tile = slots[slotIdx];
        if (!tile) return slots;
        setPuzzleTiles((tiles) => tiles.map((t) => (t.id === tile.id ? { ...t, used: false } : t)));
        const next = [...slots];
        next[slotIdx] = null;
        return next;
      });
    },
    [audio]
  );

  const clearPuzzleSlots = useCallback(() => {
    if (hasAnsweredRef.current) return;
    audio.playClick();
    setPuzzleTiles((tiles) => tiles.map((t) => ({ ...t, used: false })));
    setPuzzleSlots((slots) => slots.map(() => null));
  }, [audio]);

  const selectQuizChoice = useCallback(
    (choice) => {
      if (hasAnsweredRef.current || !activeSession || !currentPracticeWord) return;
      hasAnsweredRef.current = true;
      stopTimer();
      setQuizAnswered(choice);
      const isCorrect = choice.toLowerCase() === currentPracticeWord.english.toLowerCase();
      if (isCorrect) handleSuccess(currentPracticeWord, activeSession);
      else handleFailure(false, currentPracticeWord, activeSession);
    },
    [activeSession, currentPracticeWord, stopTimer, handleSuccess, handleFailure]
  );

  const revealHint = useCallback(() => {
    audio.playClick();
    if (!currentPracticeWord) return;
    const hint =
      currentPracticeWord.example1 || currentPracticeWord.example2 || currentPracticeWord.example3 ||
      `First letter is "${currentPracticeWord.english[0]}" (${currentPracticeWord.english.length} letters)`;
    showToast(t('toast.hint', { hint }), 'info');
  }, [audio, currentPracticeWord, showToast]);

  useEffect(() => stopTimer, [stopTimer]);

  return {
    view,
    settingsOpen,
    setSettingsOpen,
    openModeSettings,
    backToModesGrid,
    lobbyConfig,
    setLobbyConfig,
    wordsPoolPreview,
    startSession,
    startPracticeForWord,
    abortSession,
    returnToLobby,
    activeSession,
    currentPracticeWord,
    feedback,
    advance,
    timerPct,
    timerSecondsRemaining,
    timerEnabled: sessionConfigRef.current.timerSeconds > 0,
    // blank
    blankInput,
    setBlankInput,
    blankSentence,
    blankLocked,
    submitBlank,
    // complete
    puzzleTiles,
    puzzleSlots,
    pickPuzzleLetter,
    removePuzzleLetter,
    clearPuzzleSlots,
    // quiz
    quizChoices,
    quizAnswered,
    selectQuizChoice,
    revealHint,
    mode: sessionConfigRef.current.mode,
  };
}
