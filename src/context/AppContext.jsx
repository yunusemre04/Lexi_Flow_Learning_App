import confetti from 'canvas-confetti';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { useToasts } from '../hooks/useToasts';
import { useAudioSettings } from '../hooks/useAudioSettings';
import { useDatabase } from '../hooks/useDatabase';
import { useGoogleDriveSync } from '../hooks/useGoogleDriveSync';
import { useGrammarSession } from '../hooks/useGrammarSession';
import { usePracticeSession } from '../hooks/usePracticeSession';
import { useReadingSession } from '../hooks/useReadingSession';
import { useTheme } from '../hooks/useTheme';
import { FOCUS_SET_ID, filterWords } from '../lib/filterWords';
import { DEFAULT_LANGUAGE, translate } from '../lib/i18n';

const AppContext = createContext(null);
const LANGUAGE_STORAGE_KEY = 'lexiflow_language';

function loadStoredLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY) || DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function AppProvider({ children }) {
  const [language, setLanguageState] = useState(loadStoredLanguage);
  const t = useCallback((key, vars) => translate(language, key, vars), [language]);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      /* non-fatal: preference just won't persist across reloads */
    }
  }, []);

  const { toasts, showToast, dismissToast } = useToasts();
  const theme = useTheme();
  const audio = useAudioSettings(showToast, t);
  const database = useDatabase(showToast, t);
  const drive = useGoogleDriveSync({ database, showToast, t });
  const practice = usePracticeSession({
    words: database.words,
    recordAttempt: database.recordAttempt,
    audio,
    showToast,
    t,
    confettiFn: confetti,
  });
  const grammar = useGrammarSession({
    grammarProgress: database.grammarProgress,
    recordGrammarAttempt: database.recordGrammarAttempt,
    openGrammarLesson: database.openGrammarLesson,
    setGrammarLessonStudied: database.setGrammarLessonStudied,
    resetGrammarTopic: database.resetGrammarTopic,
    audio,
    showToast,
    t,
    confettiFn: confetti,
  });
  const reading = useReadingSession({
    readingProgress: database.readingProgress,
    recordReadingAttempt: database.recordReadingAttempt,
    saveReadingExamResult: database.saveReadingExamResult,
    openReadingLesson: database.openReadingLesson,
    setReadingLessonStudied: database.setReadingLessonStudied,
    resetReadingLevel: database.resetReadingLevel,
    audio,
    showToast,
    t,
    confettiFn: confetti,
  });

  const [activeTab, setActiveTab] = useState('practice');
  const [focusPageOpen, setFocusPageOpen] = useState(false);
  const [detailWordId, setDetailWordId] = useState(null);
  // Library navigation: null = show the Sets grid; 'all' = every word; a number = one specific set.
  const [activeSetId, setActiveSetId] = useState(null);
  const [activePackId, setActivePackId] = useState(null);
  const [wordsFilter, setWordsFilter] = useState({ search: '', level: 'all', mastery: 'all' });
  const [wordModal, setWordModal] = useState({ open: false, editingId: null, defaultSetId: null });
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, english: '' });
  const [moveCopyModal, setMoveCopyModal] = useState({ open: false, wordIds: [], mode: 'copy', sourceSetId: null });
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [csvExportModalOpen, setCsvExportModalOpen] = useState(false);
  const [csvImportModalOpen, setCsvImportModalOpen] = useState(false);
  const [csvPromptModalOpen, setCsvPromptModalOpen] = useState(false);
  const [csvSummary, setCsvSummary] = useState(null);
  const [printJob, setPrintJob] = useState(null);

  const switchTab = useCallback((tab) => {
    audio.playClick();
    setDetailWordId(null);
    if (tab === 'words') setActiveSetId(null); // nav click always returns to the Sets grid
    if (tab === 'packs') setActivePackId(null); // nav click always returns to the Word Packs grid
    if (tab === 'practice') {
      practice.setSettingsOpen(false); // nav click returns to Portal mode grid
      grammar.backToTopics();
      reading.backToLevels();
    }
    if (tab === 'stats') setFocusPageOpen(false);
    setActiveTab(tab);
  }, [audio, practice, grammar, reading]);

  const openWordDetail = useCallback(
    (id) => {
      audio.playClick();
      setDetailWordId(id);
    },
    [audio]
  );

  const closeWordDetail = useCallback(() => {
    audio.playClick();
    setDetailWordId(null);
  }, [audio]);

  const practiceSpecificWord = useCallback(
    (word) => {
      setDetailWordId(null);
      grammar.setPortalCategory('vocabulary');
      setActiveTab('practice');
      practice.startPracticeForWord(word);
    },
    [grammar, practice]
  );

  const openSetWords = useCallback(
    (setId) => {
      audio.playClick();
      setDetailWordId(null);
      setActiveTab('words');
      setActiveSetId(setId);
    },
    [audio]
  );

  const backToSetsGrid = useCallback(() => {
    audio.playClick();
    setActiveSetId(null);
  }, [audio]);

  const openWordPack = useCallback(
    (packId) => {
      audio.playClick();
      setDetailWordId(null);
      setActiveTab('packs');
      setActivePackId(packId);
    },
    [audio]
  );

  const backToWordPacks = useCallback(() => {
    audio.playClick();
    setActivePackId(null);
  }, [audio]);

  const openFocusPage = useCallback(() => {
    audio.playClick();
    setDetailWordId(null);
    setActiveTab('stats');
    setFocusPageOpen(true);
  }, [audio]);

  const closeFocusPage = useCallback(() => {
    audio.playClick();
    setFocusPageOpen(false);
  }, [audio]);

  const practiceFocusList = useCallback(() => {
    audio.playClick();
    setDetailWordId(null);
    grammar.setPortalCategory('vocabulary');
    practice.setLobbyConfig((c) => ({ ...c, setIds: [FOCUS_SET_ID] }));
    practice.setSettingsOpen(false);
    practice.returnToLobby();
    setActiveTab('practice');
  }, [audio, grammar, practice]);

  const openGrammarSection = useCallback(
    (topicId = null) => {
      audio.playClick();
      setDetailWordId(null);
      setFocusPageOpen(false);
      grammar.setPortalCategory('grammar');
      if (topicId) {
        grammar.openTopic(topicId);
      } else {
        grammar.backToTopics();
      }
      setActiveTab('practice');
    },
    [audio, grammar]
  );

  const openReadingSection = useCallback(
    (levelId = null) => {
      audio.playClick();
      setDetailWordId(null);
      setFocusPageOpen(false);
      grammar.setPortalCategory('reading');
      if (levelId) {
        reading.openLevel(levelId);
      } else {
        reading.backToLevels();
      }
      setActiveTab('practice');
    },
    [audio, grammar, reading]
  );

  const openAddWordModal = useCallback(
    (defaultSetId = null) => {
      audio.playClick();
      setWordModal({ open: true, editingId: null, defaultSetId });
    },
    [audio]
  );

  const openEditWordModal = useCallback(
    (id) => {
      audio.playClick();
      setWordModal({ open: true, editingId: id, defaultSetId: null });
    },
    [audio]
  );

  const closeWordModal = useCallback(() => setWordModal({ open: false, editingId: null, defaultSetId: null }), []);

  const openDeleteModal = useCallback(
    (id, english) => {
      audio.playClick();
      setDeleteModal({ open: true, id, english });
    },
    [audio]
  );
  const closeDeleteModal = useCallback(() => setDeleteModal({ open: false, id: null, english: '' }), []);

  const openMoveCopyModal = useCallback(
    (wordIds, mode, sourceSetId = null) => {
      if (!wordIds || wordIds.length === 0) return;
      audio.playClick();
      setMoveCopyModal({ open: true, wordIds, mode, sourceSetId });
    },
    [audio]
  );

  const closeMoveCopyModal = useCallback(
    () => setMoveCopyModal({ open: false, wordIds: [], mode: 'copy', sourceSetId: null }),
    []
  );

  const confirmMoveCopy = useCallback(
    async (targetSetId, newSetName) => {
      let finalSetId = targetSetId;
      if (!finalSetId && newSetName && newSetName.trim()) {
        finalSetId = await database.addSet(newSetName.trim());
      }
      if (!finalSetId) {
        showToast(t('moveCopyModal.pickSetError'), 'error');
        return;
      }
      const { wordIds, mode, sourceSetId } = moveCopyModal;
      if (mode === 'copy') {
        await database.copyWordsToSet(wordIds, finalSetId);
        showToast(t('moveCopyModal.copiedToast', { count: wordIds.length }), 'success');
      } else {
        await database.moveWordsToSet(wordIds, finalSetId, sourceSetId);
        showToast(t('moveCopyModal.movedToast', { count: wordIds.length }), 'success');
      }
      closeMoveCopyModal();
    },
    [moveCopyModal, database, showToast, t, closeMoveCopyModal]
  );

  const confirmDeleteWord = useCallback(async () => {
    if (!deleteModal.id) return;
    const deletedId = deleteModal.id;
    await database.removeWord(deletedId);
    showToast(t('toast.wordRemoved'), 'success');
    closeDeleteModal();
    if (detailWordId === deletedId) {
      setDetailWordId(null);
      setActiveTab('words');
    }
  }, [deleteModal.id, database, showToast, t, closeDeleteModal, detailWordId]);

  const openPdfModal = useCallback(() => {
    audio.playClick();
    setPdfModalOpen(true);
  }, [audio]);
  const closePdfModal = useCallback(() => setPdfModalOpen(false), []);

  const openHelpModal = useCallback(() => {
    audio.playClick();
    setHelpModalOpen(true);
  }, [audio]);
  const closeHelpModal = useCallback(() => setHelpModalOpen(false), []);

  const openCsvExportModal = useCallback(() => {
    audio.playClick();
    setCsvExportModalOpen(true);
  }, [audio]);
  const closeCsvExportModal = useCallback(() => setCsvExportModalOpen(false), []);

  const openCsvImportModal = useCallback(() => {
    audio.playClick();
    setCsvImportModalOpen(true);
  }, [audio]);
  const closeCsvImportModal = useCallback(() => setCsvImportModalOpen(false), []);

  const openCsvPromptModal = useCallback(() => {
    audio.playClick();
    setCsvPromptModalOpen(true);
  }, [audio]);
  const closeCsvPromptModal = useCallback(() => setCsvPromptModalOpen(false), []);

  const triggerPrint = useCallback(
    (job) => {
      audio.playClick();
      setPdfModalOpen(false);
      // A fresh object reference (even for repeat prints) re-fires the printable doc's effect.
      setPrintJob({ ...job, requestedAt: Date.now() });
    },
    [audio]
  );
  const clearPrintJob = useCallback(() => setPrintJob(null), []);

  const runCsvExport = useCallback(
    (setIds) => {
      database.exportCsv(setIds);
      setCsvExportModalOpen(false);
    },
    [database]
  );

  const handleCsvImport = useCallback(
    async (source, options) => {
      const summary = await database.importCsv(source, options);
      if (summary) {
        setCsvImportModalOpen(false);
        audio.playSuccess();
        setCsvSummary(summary);
      }
      return summary;
    },
    [database, audio]
  );

  const closeCsvSummaryModal = useCallback(() => {
    setCsvSummary(null);
    setActiveTab('words');
    setActiveSetId(null);
  }, []);

  const librarySetFilter = activeSetId === null ? 'all' : activeSetId;
  const filteredLibraryWords = useMemo(
    () => filterWords(database.words, { ...wordsFilter, setId: librarySetFilter }),
    [database.words, wordsFilter, librarySetFilter]
  );
  const focusListWords = useMemo(
    () => filterWords(database.words, { setId: FOCUS_SET_ID }),
    [database.words]
  );
  const catalogWordIds = useMemo(
    () =>
      (activeTab === 'stats' && focusPageOpen) || (activeTab === 'words' && activeSetId === FOCUS_SET_ID)
        ? focusListWords.map((w) => w.id)
        : filteredLibraryWords.map((w) => w.id),
    [activeTab, focusPageOpen, activeSetId, focusListWords, filteredLibraryWords]
  );

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      dismissToast,
      language,
      setLanguage,
      theme,
      t,
      audio,
      database,
      drive,
      practice,
      grammar,
      reading,
      activeTab,
      switchTab,
      focusPageOpen,
      openFocusPage,
      closeFocusPage,
      practiceFocusList,
      openGrammarSection,
      openReadingSection,
      detailWordId,
      openWordDetail,
      closeWordDetail,
      practiceSpecificWord,
      activeSetId,
      openSetWords,
      backToSetsGrid,
      activePackId,
      openWordPack,
      backToWordPacks,
      wordModal,
      openAddWordModal,
      openEditWordModal,
      closeWordModal,
      deleteModal,
      openDeleteModal,
      closeDeleteModal,
      confirmDeleteWord,
      moveCopyModal,
      openMoveCopyModal,
      closeMoveCopyModal,
      confirmMoveCopy,
      pdfModalOpen,
      openPdfModal,
      closePdfModal,
      helpModalOpen,
      openHelpModal,
      closeHelpModal,
      csvExportModalOpen,
      openCsvExportModal,
      closeCsvExportModal,
      csvImportModalOpen,
      openCsvImportModal,
      closeCsvImportModal,
      csvPromptModalOpen,
      openCsvPromptModal,
      closeCsvPromptModal,
      runCsvExport,
      csvSummary,
      handleCsvImport,
      closeCsvSummaryModal,
      wordsFilter,
      setWordsFilter,
      filteredLibraryWords,
      catalogWordIds,
      printJob,
      triggerPrint,
      clearPrintJob,
    }),
    [
      toasts, showToast, dismissToast, language, setLanguage, theme, t, audio, database, drive, practice, grammar, reading, activeTab,
      switchTab, focusPageOpen, openFocusPage, closeFocusPage, practiceFocusList, openGrammarSection, openReadingSection,
      detailWordId, openWordDetail, closeWordDetail, practiceSpecificWord, activeSetId, openSetWords,
      backToSetsGrid, activePackId, openWordPack, backToWordPacks, wordModal, openAddWordModal, openEditWordModal, closeWordModal, deleteModal,
      openDeleteModal, closeDeleteModal, confirmDeleteWord, moveCopyModal, openMoveCopyModal, closeMoveCopyModal,
      confirmMoveCopy, pdfModalOpen, openPdfModal, closePdfModal,
      helpModalOpen, openHelpModal, closeHelpModal, csvExportModalOpen, openCsvExportModal,
      closeCsvExportModal, csvImportModalOpen, openCsvImportModal, closeCsvImportModal,
      csvPromptModalOpen, openCsvPromptModal, closeCsvPromptModal, runCsvExport,
      csvSummary, handleCsvImport, closeCsvSummaryModal, wordsFilter, filteredLibraryWords, catalogWordIds,
      printJob, triggerPrint, clearPrintJob,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
}
