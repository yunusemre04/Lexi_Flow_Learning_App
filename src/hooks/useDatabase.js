import { useCallback, useEffect, useRef, useState } from 'react';
import {
  addWordsToSets,
  createSet,
  deleteSet,
  deleteWord,
  deleteWords,
  findOrCreateSetByName,
  getAllSets,
  getAllWords,
  initWorkspace,
  insertWord,
  removeWordsFromSet,
  renameSet,
  restoreDatabaseFromBytes,
  updateWord,
  updateWordPracticeStats,
} from '../lib/db';
import { persistWorkspace } from '../lib/storage';
import { buildVocabularyCsv, downloadBinaryFile, downloadTextFile, parseVocabularyCsv } from '../lib/csv';
import { matchesSetSelection } from '../lib/filterWords';

export function useDatabase(showToast, t) {
  const dbRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [words, setWords] = useState([]);
  const [sets, setSets] = useState([]);
  const [startupError, setStartupError] = useState(false);
  const [dataVersion, setDataVersion] = useState(0);

  const refreshWords = useCallback(() => {
    if (!dbRef.current) return;
    setWords(getAllWords(dbRef.current));
  }, []);

  const refreshSets = useCallback(() => {
    if (!dbRef.current) return;
    setSets(getAllSets(dbRef.current));
  }, []);

  const refreshAll = useCallback(() => {
    refreshWords();
    refreshSets();
  }, [refreshWords, refreshSets]);

  useEffect(() => {
    let cancelled = false;
    initWorkspace()
      .then((db) => {
        if (cancelled) return;
        dbRef.current = db;
        setWords(getAllWords(db));
        setSets(getAllSets(db));
        setReady(true);
      })
      .catch((err) => {
        console.error('Workspace startup error:', err);
        if (!cancelled) setStartupError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const persist = useCallback(async ({ markLocalChange = true } = {}) => {
    await persistWorkspace(dbRef.current, { markLocalChange });
    if (markLocalChange) {
      setDataVersion((v) => v + 1);
    }
  }, []);

  const exportBytes = useCallback(() => {
    if (!dbRef.current) return null;
    return dbRef.current.export();
  }, []);

  const replaceFromBytes = useCallback(
    async (bytes, { markLocalChange = false } = {}) => {
      const restored = restoreDatabaseFromBytes(bytes);
      dbRef.current = restored;
      await persist({ markLocalChange });
      refreshAll();
    },
    [persist, refreshAll]
  );

  const addWord = useCallback(
    async (word) => {
      insertWord(dbRef.current, word);
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  const editWord = useCallback(
    async (id, word) => {
      updateWord(dbRef.current, id, word);
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  const removeWord = useCallback(
    async (id) => {
      deleteWord(dbRef.current, id);
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  const removeWords = useCallback(
    async (ids) => {
      deleteWords(dbRef.current, ids);
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  const recordAttempt = useCallback(
    async (wordId, wasCorrect) => {
      try {
        updateWordPracticeStats(dbRef.current, wordId, wasCorrect);
        refreshWords();
        await persist();
      } catch (err) {
        console.error('Failed to update stats:', err);
      }
    },
    [persist, refreshWords]
  );

  // ---- Sets ------------------------------------------------------------

  const addSet = useCallback(
    async (name) => {
      const trimmed = (name || '').trim();
      if (!trimmed) return null;
      const id = createSet(dbRef.current, trimmed);
      await persist();
      refreshSets();
      return id;
    },
    [persist, refreshSets]
  );

  const editSet = useCallback(
    async (id, name) => {
      const trimmed = (name || '').trim();
      if (!trimmed) return;
      renameSet(dbRef.current, id, trimmed);
      await persist();
      refreshSets();
    },
    [persist, refreshSets]
  );

  const removeSet = useCallback(
    async (id) => {
      deleteSet(dbRef.current, id);
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  const copyWordsToSet = useCallback(
    async (wordIds, targetSetId) => {
      addWordsToSets(dbRef.current, wordIds, [targetSetId]);
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  const moveWordsToSet = useCallback(
    async (wordIds, targetSetId, sourceSetId) => {
      addWordsToSets(dbRef.current, wordIds, [targetSetId]);
      const sourceIds = (Array.isArray(sourceSetId) ? sourceSetId : [sourceSetId]).filter(
        (id) => id != null && id !== 'all' && id !== 'focus'
      );
      if (sourceIds.length > 0) {
        removeWordsFromSet(dbRef.current, wordIds, sourceIds);
      }
      await persist();
      refreshAll();
    },
    [persist, refreshAll]
  );

  // ---- CSV ---------------------------------------------------------------

  const exportCsv = useCallback(
    (setIds = []) => {
      if (!dbRef.current) {
        showToast(t('toast.dbNotReady'), 'error');
        return;
      }
      let rows = getAllWords(dbRef.current).slice().sort((a, b) => a.id - b.id);
      if (setIds && setIds.length > 0) {
        rows = rows.filter((w) => matchesSetSelection(w, setIds));
      }
      if (rows.length === 0) {
        showToast(t('toast.noWordsToExport'), 'info');
        return;
      }
      try {
        const setNameById = Object.fromEntries(sets.map((s) => [s.id, s.name]));
        const withSetNames = rows.map((r) => ({
          ...r,
          set_names: (r.set_ids || []).map((id) => setNameById[id]).filter(Boolean).join(';'),
        }));
        const csvString = buildVocabularyCsv(withSetNames);
        downloadTextFile(csvString, 'lexiflow-vocabulary.csv', 'text/csv;charset=utf-8;');
        showToast(t('toast.csvExported', { count: rows.length }), 'success');
      } catch (err) {
        console.error('CSV Export error:', err);
        showToast(t('toast.csvExportFailed'), 'error');
      }
    },
    [showToast, t, sets]
  );

  const importCsv = useCallback(
    async (source, { targetSetIds = [], newSetName = '', sourceName = '' } = {}) => {
      const isString = typeof source === 'string';
      const rawText = isString ? source : await source.text();
      const resolvedFileName = isString
        ? sourceName || t('csvImportModal.pastedSourceName')
        : source?.name || sourceName || 'import.csv';

      if (!rawText || !rawText.trim()) {
        showToast(t('toast.csvEmpty'), 'error');
        return null;
      }

      let parsed;
      try {
        parsed = parseVocabularyCsv(rawText);
      } catch (err) {
        console.error('CSV Import Error:', err);
        showToast(t('toast.csvParseFailed'), 'error');
        return null;
      }

      if (parsed.totalProcessed === 0) {
        showToast(t('toast.csvEmpty'), 'error');
        return null;
      }

      const db = dbRef.current;
      let addedCount = 0;
      let preservedCount = 0;
      let enrichedCount = 0;

      const baseSetIds = [...targetSetIds];
      if (newSetName && newSetName.trim()) {
        baseSetIds.push(findOrCreateSetByName(db, newSetName));
      }

      parsed.entries.forEach((entry) => {
        const escaped = entry.english.replace(/'/g, "''");
        const existingRes = db.exec(
          `SELECT id, example1, example2, example3, img_path FROM words WHERE LOWER(TRIM(english)) = LOWER(TRIM('${escaped}'));`
        );

        const rowSetIds = [...baseSetIds];
        (entry.setNames || []).forEach((name) => {
          rowSetIds.push(findOrCreateSetByName(db, name));
        });

        let wordId;
        if (!existingRes.length || existingRes[0].values.length === 0) {
          wordId = insertWord(db, {
            english: entry.english,
            turkish: entry.turkish,
            word_level: entry.level,
            img_path: entry.imgPath,
            example1: entry.ex1,
            example2: entry.ex2,
            example3: entry.ex3,
          });
          if (entry.correct || entry.wrong || entry.mastery) {
            db.run('UPDATE words SET correct_count = ?, wrong_count = ?, mastery_level = ? WHERE id = ?;', [
              entry.correct,
              entry.wrong,
              entry.mastery,
              wordId,
            ]);
          }
          addedCount++;
        } else {
          const cols = existingRes[0].columns;
          const vals = existingRes[0].values[0];
          const row = Object.fromEntries(cols.map((c, i) => [c, vals[i]]));
          wordId = row.id;

          let currentEx1 = row.example1;
          let currentEx2 = row.example2;
          let currentEx3 = row.example3;
          let currentImg = row.img_path;
          let needsUpdate = false;

          if (!currentEx1 && entry.ex1) { currentEx1 = entry.ex1; needsUpdate = true; }
          if (!currentEx2 && entry.ex2) { currentEx2 = entry.ex2; needsUpdate = true; }
          if (!currentEx3 && entry.ex3) { currentEx3 = entry.ex3; needsUpdate = true; }
          if (
            (!currentImg || currentImg.includes('unsplash.com/photo-1546410531-bb4caa6b424d')) &&
            entry.imgPath &&
            !entry.imgPath.includes('unsplash.com/photo-1546410531-bb4caa6b424d')
          ) {
            currentImg = entry.imgPath;
            needsUpdate = true;
          }

          if (needsUpdate) {
            db.run('UPDATE words SET example1 = ?, example2 = ?, example3 = ?, img_path = ? WHERE id = ?;', [
              currentEx1,
              currentEx2,
              currentEx3,
              currentImg,
              row.id,
            ]);
            enrichedCount++;
          }
          preservedCount++;
        }

        if (rowSetIds.length > 0) {
          addWordsToSets(db, [wordId], rowSetIds);
        }
      });

      await persist();
      refreshAll();

      return {
        fileName: resolvedFileName,
        addedCount,
        preservedCount,
        enrichedCount,
        skippedCount: parsed.skippedCount,
        totalProcessed: parsed.totalProcessed,
      };
    },
    [persist, refreshAll, showToast, t]
  );

  const backupDb = useCallback(() => {
    if (!dbRef.current) {
      showToast(t('toast.dbNotReady'), 'error');
      return;
    }
    try {
      const binaryData = dbRef.current.export();
      const dateStr = new Date().toISOString().slice(0, 10);
      downloadBinaryFile(binaryData, `lexiflow_vocab_${dateStr}.sqlite`, 'application/x-sqlite3');
      showToast(t('toast.backupSaved'), 'success');
    } catch (err) {
      console.error(err);
      showToast(t('toast.backupFailed'), 'error');
    }
  }, [showToast, t]);

  const restoreDb = useCallback(
    async (file) => {
      try {
        const buffer = await file.arrayBuffer();
        const restored = restoreDatabaseFromBytes(new Uint8Array(buffer));
        dbRef.current = restored;
        await persist();
        refreshAll();
        showToast(t('toast.restored', { name: file.name }), 'success');
      } catch (err) {
        console.error(err);
        showToast(t('toast.restoreFailed'), 'error');
      }
    },
    [persist, refreshAll, showToast, t]
  );

  return {
    ready,
    startupError,
    words,
    sets,
    dataVersion,
    exportBytes,
    replaceFromBytes,
    addWord,
    editWord,
    removeWord,
    removeWords,
    recordAttempt,
    addSet,
    editSet,
    removeSet,
    copyWordsToSet,
    moveWordsToSet,
    exportCsv,
    importCsv,
    backupDb,
    restoreDb,
  };
}
