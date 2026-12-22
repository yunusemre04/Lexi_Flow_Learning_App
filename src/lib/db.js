import { CURATED_SEED } from './seedData';
import { loadWorkspace, persistWorkspace } from './storage';

let SQL = null;

/**
 * Boots sql.js (WASM) exactly like the original vanilla build: loaded from the
 * cdnjs CDN via the <script> tag in index.html, wasm binary located the same way.
 */
async function loadSqlJsEngine() {
  if (SQL) return SQL;
  SQL = await window.initSqlJs({
    locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`,
  });
  return SQL;
}

export function ensureSchema(db) {
  db.run(`
    CREATE TABLE IF NOT EXISTS words (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      english TEXT NOT NULL,
      turkish TEXT NOT NULL,
      word_level TEXT DEFAULT 'A1',
      img_path TEXT,
      example1 TEXT,
      example2 TEXT,
      example3 TEXT,
      correct_count INTEGER DEFAULT 0,
      wrong_count INTEGER DEFAULT 0,
      mastery_level INTEGER DEFAULT 0,
      last_practiced DATETIME
    );
  `);

  // Sets: named collections of words. Each set gets an auto-incrementing id (1, 2, 3...).
  db.run(`
    CREATE TABLE IF NOT EXISTS sets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at DATETIME DEFAULT (datetime('now', 'localtime'))
    );
  `);

  // word_sets: many-to-many membership. A word can belong to several sets at once.
  db.run(`
    CREATE TABLE IF NOT EXISTS word_sets (
      word_id INTEGER NOT NULL,
      set_id INTEGER NOT NULL,
      PRIMARY KEY (word_id, set_id)
    );
  `);

  // grammar_question_progress: per-question practice stats for Grammar Portal.
  db.run(`
    CREATE TABLE IF NOT EXISTS grammar_question_progress (
      question_id TEXT PRIMARY KEY,
      topic_id TEXT NOT NULL,
      question_type TEXT NOT NULL,
      correct_count INTEGER DEFAULT 0,
      wrong_count INTEGER DEFAULT 0,
      mastery_level INTEGER DEFAULT 0,
      last_practiced DATETIME
    );
  `);

  // grammar_lesson_progress: tracks whether a grammar lesson has been opened/studied.
  db.run(`
    CREATE TABLE IF NOT EXISTS grammar_lesson_progress (
      topic_id TEXT PRIMARY KEY,
      studied INTEGER DEFAULT 0,
      completed_at DATETIME,
      last_opened DATETIME
    );
  `);

  // reading_lesson_progress: tracks whether a CEFR reading strategy lesson has been opened/studied.
  db.run(`
    CREATE TABLE IF NOT EXISTS reading_lesson_progress (
      level_id TEXT PRIMARY KEY,
      studied INTEGER DEFAULT 0,
      completed_at DATETIME,
      last_opened DATETIME
    );
  `);

  // reading_exam_progress: tracks best score, accuracy, attempts, and pass status per reading exam.
  db.run(`
    CREATE TABLE IF NOT EXISTS reading_exam_progress (
      exam_id TEXT PRIMARY KEY,
      level_id TEXT NOT NULL,
      exam_number INTEGER NOT NULL,
      best_score INTEGER DEFAULT 0,
      best_accuracy INTEGER DEFAULT 0,
      last_score INTEGER DEFAULT 0,
      attempts INTEGER DEFAULT 0,
      passed INTEGER DEFAULT 0,
      last_practiced DATETIME
    );
  `);

  // reading_question_progress: per-question practice stats for the Reading section.
  db.run(`
    CREATE TABLE IF NOT EXISTS reading_question_progress (
      question_id TEXT PRIMARY KEY,
      level_id TEXT NOT NULL,
      exam_id TEXT NOT NULL,
      question_type TEXT NOT NULL,
      correct_count INTEGER DEFAULT 0,
      wrong_count INTEGER DEFAULT 0,
      mastery_level INTEGER DEFAULT 0,
      last_practiced DATETIME
    );
  `);

  try {
    const tableInfo = db.exec('PRAGMA table_info(words);');
    if (tableInfo.length > 0 && tableInfo[0].values) {
      const colNames = tableInfo[0].values.map((c) => c[1]);
      if (!colNames.includes('word_level')) {
        db.run("ALTER TABLE words ADD COLUMN word_level TEXT DEFAULT 'A1';");
        db.run("UPDATE words SET word_level = 'A1' WHERE word_level IS NULL;");
      }
      if (!colNames.includes('example1')) db.run('ALTER TABLE words ADD COLUMN example1 TEXT;');
      if (!colNames.includes('example2')) db.run('ALTER TABLE words ADD COLUMN example2 TEXT;');
      if (!colNames.includes('example3')) db.run('ALTER TABLE words ADD COLUMN example3 TEXT;');
    }
  } catch (e) {
    /* non-fatal migration guard, mirrors original */
  }
}

function populateInitialSeed(db) {
  const stmt = db.prepare(`
    INSERT INTO words (english, turkish, word_level, img_path, example1, example2, example3, correct_count, wrong_count, mastery_level)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertedIds = [];
  CURATED_SEED.forEach((w) => {
    stmt.run([
      w.english,
      w.turkish,
      w.word_level || 'A1',
      w.img_path,
      w.example1,
      w.example2 || null,
      w.example3 || null,
      0,
      0,
      0,
    ]);
    const idRow = db.exec('SELECT last_insert_rowid() as id;');
    insertedIds.push(idRow[0].values[0][0]);
  });
  stmt.free();

  // Give new users one starter set containing the curated seed words.
  db.run("INSERT INTO sets (name) VALUES ('General');");
  const setIdRow = db.exec('SELECT last_insert_rowid() as id;');
  const generalSetId = setIdRow[0].values[0][0];
  const linkStmt = db.prepare('INSERT OR IGNORE INTO word_sets (word_id, set_id) VALUES (?, ?);');
  insertedIds.forEach((wordId) => linkStmt.run([wordId, generalSetId]));
  linkStmt.free();
}

/** Boots (or restores) the workspace database. Returns a ready sql.js Database instance. */
export async function initWorkspace() {
  const sql = await loadSqlJsEngine();
  const savedData = await loadWorkspace();

  let db;
  if (savedData) {
    db = new sql.Database(savedData);
    ensureSchema(db);
  } else {
    db = new sql.Database();
    ensureSchema(db);
    populateInitialSeed(db);
    await persistWorkspace(db);
  }
  return db;
}

/** Converts a db.exec()-style result set into an array of plain row objects. */
export function execToObjects(db, sql, params = []) {
  const rows = [];
  const stmt = db.prepare(sql);
  if (params.length) stmt.bind(params);
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

// ---- Words -----------------------------------------------------------

/** All words, each annotated with a `set_ids` array of the sets it belongs to. */
export function getAllWords(db) {
  const words = execToObjects(db, 'SELECT * FROM words ORDER BY id DESC;');
  const map = getWordSetMap(db);
  words.forEach((w) => {
    w.set_ids = map[w.id] || [];
  });
  return words;
}

export function getWordById(db, id) {
  const rows = execToObjects(db, 'SELECT * FROM words WHERE id = ?', [id]);
  return rows[0] || null;
}

export function insertWord(db, word) {
  db.run(
    `
    INSERT INTO words (english, turkish, word_level, img_path, example1, example2, example3, correct_count, wrong_count, mastery_level)
    VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, 0);
  `,
    [word.english, word.turkish, word.word_level, word.img_path, word.example1, word.example2, word.example3]
  );
  const idRow = db.exec('SELECT last_insert_rowid() as id;');
  const newId = idRow[0].values[0][0];
  if (word.set_ids && word.set_ids.length > 0) {
    setWordSets(db, newId, word.set_ids);
  }
  return newId;
}

export function updateWord(db, id, word) {
  db.run(
    `
    UPDATE words
    SET english = ?, turkish = ?, word_level = ?, img_path = ?, example1 = ?, example2 = ?, example3 = ?
    WHERE id = ?;
  `,
    [word.english, word.turkish, word.word_level, word.img_path, word.example1, word.example2, word.example3, id]
  );
  if (word.set_ids) {
    setWordSets(db, id, word.set_ids);
  }
}

export function deleteWord(db, id) {
  db.run('DELETE FROM word_sets WHERE word_id = ?;', [id]);
  db.run('DELETE FROM words WHERE id = ?;', [id]);
}

export function deleteWords(db, ids) {
  if (!ids || ids.length === 0) return;
  const setsStmt = db.prepare('DELETE FROM word_sets WHERE word_id = ?;');
  const wordsStmt = db.prepare('DELETE FROM words WHERE id = ?;');
  ids.forEach((id) => setsStmt.run([id]));
  ids.forEach((id) => wordsStmt.run([id]));
  setsStmt.free();
  wordsStmt.free();
}

export function updateWordPracticeStats(db, wordId, wasCorrect) {
  if (wasCorrect) {
    db.run(
      `
      UPDATE words
      SET correct_count = correct_count + 1,
          last_practiced = datetime('now', 'localtime'),
          mastery_level = CASE
            WHEN (correct_count + 1) >= 8 THEN 3
            WHEN (correct_count + 1) >= 5 THEN 2
            WHEN (correct_count + 1) >= 2 THEN 1
            ELSE 0
          END
      WHERE id = ?;
    `,
      [wordId]
    );
  } else {
    db.run(
      `
      UPDATE words
      SET wrong_count = wrong_count + 1,
          last_practiced = datetime('now', 'localtime'),
          mastery_level = CASE
            WHEN mastery_level > 0 AND (wrong_count + 1) > (correct_count + 2) THEN mastery_level - 1
            ELSE mastery_level
          END
      WHERE id = ?;
    `,
      [wordId]
    );
  }
}

// ---- Sets --------------------------------------------------------------

/** All sets with their id, name, and current word count. */
export function getAllSets(db) {
  return execToObjects(
    db,
    `
    SELECT s.id AS id, s.name AS name, COUNT(ws.word_id) AS word_count
    FROM sets s
    LEFT JOIN word_sets ws ON ws.set_id = s.id
    GROUP BY s.id
    ORDER BY s.id ASC;
  `
  );
}

/** Map of { wordId: [setId, setId, ...] } for every word_sets row. */
export function getWordSetMap(db) {
  const rows = execToObjects(db, 'SELECT word_id, set_id FROM word_sets;');
  const map = {};
  rows.forEach((r) => {
    if (!map[r.word_id]) map[r.word_id] = [];
    map[r.word_id].push(r.set_id);
  });
  return map;
}

export function createSet(db, name) {
  db.run('INSERT INTO sets (name) VALUES (?);', [name]);
  const idRow = db.exec('SELECT last_insert_rowid() as id;');
  return idRow[0].values[0][0];
}

export function renameSet(db, id, name) {
  db.run('UPDATE sets SET name = ? WHERE id = ?;', [name, id]);
}

export function deleteSet(db, id) {
  db.run('DELETE FROM word_sets WHERE set_id = ?;', [id]);
  db.run('DELETE FROM sets WHERE id = ?;', [id]);
}

/** Replaces a word's full set membership with exactly the given set ids. */
export function setWordSets(db, wordId, setIds) {
  db.run('DELETE FROM word_sets WHERE word_id = ?;', [wordId]);
  if (!setIds || setIds.length === 0) return;
  const stmt = db.prepare('INSERT OR IGNORE INTO word_sets (word_id, set_id) VALUES (?, ?);');
  setIds.forEach((setId) => stmt.run([wordId, setId]));
  stmt.free();
}

/** Adds words to sets without removing any existing membership (used by CSV import, copy-to-set). */
export function addWordsToSets(db, wordIds, setIds) {
  if (!wordIds || wordIds.length === 0 || !setIds || setIds.length === 0) return;
  const stmt = db.prepare('INSERT OR IGNORE INTO word_sets (word_id, set_id) VALUES (?, ?);');
  wordIds.forEach((wordId) => {
    setIds.forEach((setId) => stmt.run([wordId, setId]));
  });
  stmt.free();
}

/** Removes the given words from one or more specific sets, leaving their other set memberships untouched (used by move-to-set). */
export function removeWordsFromSet(db, wordIds, setIds) {
  if (!wordIds || wordIds.length === 0 || setIds == null) return;
  const ids = Array.isArray(setIds) ? setIds : [setIds];
  if (ids.length === 0) return;
  const stmt = db.prepare('DELETE FROM word_sets WHERE word_id = ? AND set_id = ?;');
  wordIds.forEach((wordId) => {
    ids.forEach((setId) => stmt.run([wordId, setId]));
  });
  stmt.free();
}

/** Finds a set by exact (case-insensitive) name, or creates it. Returns its id. */
export function findOrCreateSetByName(db, name) {
  const trimmed = name.trim();
  if (!trimmed) return null;
  const escaped = trimmed.replace(/'/g, "''");
  const existing = db.exec(`SELECT id FROM sets WHERE LOWER(TRIM(name)) = LOWER(TRIM('${escaped}'));`);
  if (existing.length && existing[0].values.length > 0) {
    return existing[0].values[0][0];
  }
  return createSet(db, trimmed);
}

const GENERIC_PLACEHOLDER_FRAGMENT = 'unsplash.com/photo-1546410531-bb4caa6b424d';

/**
 * Atomically imports a batch of prepared pack words into a target or newly created set.
 * Preserves existing mastery/attempt stats for words already present in the library.
 */
export function importWordPackBatch(
  db,
  { words = [], targetSetId = null, newSetName = '', updateExistingMeaning = false } = {}
) {
  const list = Array.isArray(words) ? words : [];
  let setId = null;
  let setName = '';
  let addedCount = 0;
  let linkedCount = 0;
  let updatedMeaningCount = 0;

  let findWordStmt = null;
  let insertWordStmt = null;
  let updateWordStmt = null;
  let linkStmt = null;

  const freeStatements = () => {
    if (findWordStmt) {
      findWordStmt.free();
      findWordStmt = null;
    }
    if (insertWordStmt) {
      insertWordStmt.free();
      insertWordStmt = null;
    }
    if (updateWordStmt) {
      updateWordStmt.free();
      updateWordStmt = null;
    }
    if (linkStmt) {
      linkStmt.free();
      linkStmt = null;
    }
  };

  db.run('BEGIN TRANSACTION;');
  try {
    if (targetSetId != null && targetSetId !== '') {
      setId = Number(targetSetId);
      const setRows = execToObjects(db, 'SELECT name FROM sets WHERE id = ?;', [setId]);
      setName = setRows[0]?.name || 'Set';
    } else {
      const trimmedName = String(newSetName || '').trim();
      if (!trimmedName) {
        throw new Error('Set name required');
      }
      const existingSets = execToObjects(
        db,
        'SELECT id, name FROM sets WHERE LOWER(TRIM(name)) = LOWER(TRIM(?));',
        [trimmedName]
      );
      if (existingSets.length > 0) {
        setId = existingSets[0].id;
        setName = existingSets[0].name;
      } else {
        db.run('INSERT INTO sets (name) VALUES (?);', [trimmedName]);
        const setIdRow = db.exec('SELECT last_insert_rowid() as id;');
        setId = setIdRow[0].values[0][0];
        setName = trimmedName;
      }
    }

    findWordStmt = db.prepare(
      'SELECT id, turkish, example1, example2, example3, img_path FROM words WHERE LOWER(TRIM(english)) = LOWER(TRIM(?));'
    );
    insertWordStmt = db.prepare(`
      INSERT INTO words (english, turkish, word_level, img_path, example1, example2, example3, correct_count, wrong_count, mastery_level)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, 0);
    `);
    updateWordStmt = db.prepare(`
      UPDATE words
      SET turkish = ?, example1 = ?, example2 = ?, example3 = ?, img_path = ?
      WHERE id = ?;
    `);
    linkStmt = db.prepare('INSERT OR IGNORE INTO word_sets (word_id, set_id) VALUES (?, ?);');

    for (const word of list) {
      const english = String(word?.english || '').trim();
      if (!english) continue;

      findWordStmt.bind([english]);
      const exists = findWordStmt.step();
      const row = exists ? findWordStmt.getAsObject() : null;
      findWordStmt.reset();

      let wordId;
      if (!row) {
        insertWordStmt.run([
          english,
          word.turkish || '',
          word.word_level || 'A1',
          word.img_path || null,
          word.example1 || null,
          word.example2 || null,
          word.example3 || null,
        ]);
        const idRow = db.exec('SELECT last_insert_rowid() as id;');
        wordId = idRow[0].values[0][0];
        addedCount += 1;
      } else {
        wordId = row.id;
        let currentTurkish = row.turkish;
        let currentEx1 = row.example1;
        let currentEx2 = row.example2;
        let currentEx3 = row.example3;
        let currentImg = row.img_path;
        let needsUpdate = false;

        if (!currentEx1 && word.example1) {
          currentEx1 = word.example1;
          needsUpdate = true;
        }
        if (!currentEx2 && word.example2) {
          currentEx2 = word.example2;
          needsUpdate = true;
        }
        if (!currentEx3 && word.example3) {
          currentEx3 = word.example3;
          needsUpdate = true;
        }

        const isGenericPlaceholder =
          !currentImg ||
          !String(currentImg).trim() ||
          String(currentImg).includes(GENERIC_PLACEHOLDER_FRAGMENT);
        if (
          isGenericPlaceholder &&
          word.img_path &&
          !String(word.img_path).includes(GENERIC_PLACEHOLDER_FRAGMENT)
        ) {
          currentImg = word.img_path;
          needsUpdate = true;
        }

        const nextTurkish = String(word.turkish || '').trim();
        if (
          updateExistingMeaning &&
          nextTurkish &&
          nextTurkish !== String(row.turkish || '').trim()
        ) {
          currentTurkish = nextTurkish;
          needsUpdate = true;
          updatedMeaningCount += 1;
        }

        if (needsUpdate) {
          updateWordStmt.run([
            currentTurkish,
            currentEx1,
            currentEx2,
            currentEx3,
            currentImg,
            wordId,
          ]);
        }
        linkedCount += 1;
      }

      linkStmt.run([wordId, setId]);
    }

    freeStatements();
    db.run('COMMIT;');
  } catch (err) {
    freeStatements();
    try {
      db.run('ROLLBACK;');
    } catch {
      /* ignore rollback error */
    }
    throw err;
  }

  return {
    setId,
    setName,
    addedCount,
    linkedCount,
    updatedMeaningCount,
    totalProcessed: list.length,
  };
}

// ---- Grammar Progress --------------------------------------------------

export function getAllGrammarProgress(db) {
  const questionRows = execToObjects(db, 'SELECT * FROM grammar_question_progress;');
  const lessonRows = execToObjects(db, 'SELECT * FROM grammar_lesson_progress;');

  const questionProgress = {};
  questionRows.forEach((row) => {
    questionProgress[row.question_id] = row;
  });

  const lessonProgress = {};
  lessonRows.forEach((row) => {
    lessonProgress[row.topic_id] = row;
  });

  return { questionProgress, lessonProgress };
}

export function updateGrammarQuestionStats(db, { questionId, topicId, questionType, wasCorrect }) {
  const existing = execToObjects(
    db,
    'SELECT question_id FROM grammar_question_progress WHERE question_id = ?;',
    [questionId]
  );

  if (existing.length === 0) {
    db.run(
      `
      INSERT INTO grammar_question_progress
        (question_id, topic_id, question_type, correct_count, wrong_count, mastery_level, last_practiced)
      VALUES (?, ?, ?, ?, ?, 0, datetime('now', 'localtime'));
    `,
      [questionId, topicId, questionType, wasCorrect ? 1 : 0, wasCorrect ? 0 : 1]
    );
    return;
  }

  if (wasCorrect) {
    db.run(
      `
      UPDATE grammar_question_progress
      SET topic_id = ?,
          question_type = ?,
          correct_count = correct_count + 1,
          last_practiced = datetime('now', 'localtime'),
          mastery_level = CASE
            WHEN (correct_count + 1) >= 8 THEN 3
            WHEN (correct_count + 1) >= 5 THEN 2
            WHEN (correct_count + 1) >= 2 THEN 1
            ELSE 0
          END
      WHERE question_id = ?;
    `,
      [topicId, questionType, questionId]
    );
  } else {
    db.run(
      `
      UPDATE grammar_question_progress
      SET topic_id = ?,
          question_type = ?,
          wrong_count = wrong_count + 1,
          last_practiced = datetime('now', 'localtime'),
          mastery_level = CASE
            WHEN mastery_level > 0 AND (wrong_count + 1) > (correct_count + 2) THEN mastery_level - 1
            ELSE mastery_level
          END
      WHERE question_id = ?;
    `,
      [topicId, questionType, questionId]
    );
  }
}

export function markGrammarLessonOpened(db, topicId) {
  const existing = execToObjects(
    db,
    'SELECT topic_id FROM grammar_lesson_progress WHERE topic_id = ?;',
    [topicId]
  );

  if (existing.length === 0) {
    db.run(
      `
      INSERT INTO grammar_lesson_progress (topic_id, studied, completed_at, last_opened)
      VALUES (?, 0, NULL, datetime('now', 'localtime'));
    `,
      [topicId]
    );
  } else {
    db.run(
      `
      UPDATE grammar_lesson_progress
      SET last_opened = datetime('now', 'localtime')
      WHERE topic_id = ?;
    `,
      [topicId]
    );
  }
}

export function markGrammarLessonStudied(db, topicId, studied = true) {
  const studiedFlag = studied ? 1 : 0;
  const existing = execToObjects(
    db,
    'SELECT topic_id FROM grammar_lesson_progress WHERE topic_id = ?;',
    [topicId]
  );

  if (existing.length === 0) {
    if (studiedFlag === 1) {
      db.run(
        `
        INSERT INTO grammar_lesson_progress (topic_id, studied, completed_at, last_opened)
        VALUES (?, 1, datetime('now', 'localtime'), datetime('now', 'localtime'));
      `,
        [topicId]
      );
    } else {
      db.run(
        `
        INSERT INTO grammar_lesson_progress (topic_id, studied, completed_at, last_opened)
        VALUES (?, 0, NULL, datetime('now', 'localtime'));
      `,
        [topicId]
      );
    }
    return;
  }

  if (studiedFlag === 1) {
    db.run(
      `
      UPDATE grammar_lesson_progress
      SET studied = 1,
          completed_at = datetime('now', 'localtime'),
          last_opened = datetime('now', 'localtime')
      WHERE topic_id = ?;
    `,
      [topicId]
    );
  } else {
    db.run(
      `
      UPDATE grammar_lesson_progress
      SET studied = 0,
          completed_at = NULL,
          last_opened = datetime('now', 'localtime')
      WHERE topic_id = ?;
    `,
      [topicId]
    );
  }
}

export function resetGrammarTopicProgress(db, topicId) {
  db.run('DELETE FROM grammar_question_progress WHERE topic_id = ?;', [topicId]);
  db.run('DELETE FROM grammar_lesson_progress WHERE topic_id = ?;', [topicId]);
}

// ---- Reading Progress --------------------------------------------------

export function getAllReadingProgress(db) {
  const lessonRows = execToObjects(db, 'SELECT * FROM reading_lesson_progress;');
  const examRows = execToObjects(db, 'SELECT * FROM reading_exam_progress;');
  const questionRows = execToObjects(db, 'SELECT * FROM reading_question_progress;');

  const lessonProgress = {};
  lessonRows.forEach((row) => {
    lessonProgress[row.level_id] = row;
  });

  const examProgress = {};
  examRows.forEach((row) => {
    examProgress[row.exam_id] = row;
  });

  const questionProgress = {};
  questionRows.forEach((row) => {
    questionProgress[row.question_id] = row;
  });

  return { lessonProgress, examProgress, questionProgress };
}

export function updateReadingQuestionStats(db, { questionId, levelId, examId, questionType, wasCorrect }) {
  const existing = execToObjects(
    db,
    'SELECT question_id FROM reading_question_progress WHERE question_id = ?;',
    [questionId]
  );

  if (existing.length === 0) {
    db.run(
      `
      INSERT INTO reading_question_progress
        (question_id, level_id, exam_id, question_type, correct_count, wrong_count, mastery_level, last_practiced)
      VALUES (?, ?, ?, ?, ?, ?, 0, datetime('now', 'localtime'));
    `,
      [questionId, levelId, examId, questionType, wasCorrect ? 1 : 0, wasCorrect ? 0 : 1]
    );
    return;
  }

  if (wasCorrect) {
    db.run(
      `
      UPDATE reading_question_progress
      SET level_id = ?,
          exam_id = ?,
          question_type = ?,
          correct_count = correct_count + 1,
          last_practiced = datetime('now', 'localtime'),
          mastery_level = CASE
            WHEN (correct_count + 1) >= 8 THEN 3
            WHEN (correct_count + 1) >= 5 THEN 2
            WHEN (correct_count + 1) >= 2 THEN 1
            ELSE 0
          END
      WHERE question_id = ?;
    `,
      [levelId, examId, questionType, questionId]
    );
  } else {
    db.run(
      `
      UPDATE reading_question_progress
      SET level_id = ?,
          exam_id = ?,
          question_type = ?,
          wrong_count = wrong_count + 1,
          last_practiced = datetime('now', 'localtime'),
          mastery_level = CASE
            WHEN mastery_level > 0 AND (wrong_count + 1) > (correct_count + 2) THEN mastery_level - 1
            ELSE mastery_level
          END
      WHERE question_id = ?;
    `,
      [levelId, examId, questionType, questionId]
    );
  }
}

export function recordReadingExamResult(db, { examId, levelId, examNumber, score, total }) {
  const safeScore = Math.max(0, Number(score) || 0);
  const safeTotal = Math.max(1, Number(total) || 1);
  const accuracy = Math.round((safeScore / safeTotal) * 100);
  const passed = accuracy >= 70 ? 1 : 0;

  const existing = execToObjects(
    db,
    'SELECT best_score, best_accuracy, attempts, passed FROM reading_exam_progress WHERE exam_id = ?;',
    [examId]
  );

  if (existing.length === 0) {
    db.run(
      `
      INSERT INTO reading_exam_progress
        (exam_id, level_id, exam_number, best_score, best_accuracy, last_score, attempts, passed, last_practiced)
      VALUES (?, ?, ?, ?, ?, ?, 1, ?, datetime('now', 'localtime'));
    `,
      [examId, levelId, examNumber, safeScore, accuracy, safeScore, passed]
    );
    return;
  }

  const prev = existing[0];
  const bestScore = Math.max(Number(prev.best_score || 0), safeScore);
  const bestAccuracy = Math.max(Number(prev.best_accuracy || 0), accuracy);
  const nextAttempts = Number(prev.attempts || 0) + 1;
  const nextPassed = Math.max(Number(prev.passed || 0), passed);

  db.run(
    `
    UPDATE reading_exam_progress
    SET level_id = ?,
        exam_number = ?,
        best_score = ?,
        best_accuracy = ?,
        last_score = ?,
        attempts = ?,
        passed = ?,
        last_practiced = datetime('now', 'localtime')
    WHERE exam_id = ?;
  `,
    [levelId, examNumber, bestScore, bestAccuracy, safeScore, nextAttempts, nextPassed, examId]
  );
}

export function markReadingLessonOpened(db, levelId) {
  const existing = execToObjects(
    db,
    'SELECT level_id FROM reading_lesson_progress WHERE level_id = ?;',
    [levelId]
  );

  if (existing.length === 0) {
    db.run(
      `
      INSERT INTO reading_lesson_progress (level_id, studied, completed_at, last_opened)
      VALUES (?, 0, NULL, datetime('now', 'localtime'));
    `,
      [levelId]
    );
  } else {
    db.run(
      `
      UPDATE reading_lesson_progress
      SET last_opened = datetime('now', 'localtime')
      WHERE level_id = ?;
    `,
      [levelId]
    );
  }
}

export function markReadingLessonStudied(db, levelId, studied = true) {
  const studiedFlag = studied ? 1 : 0;
  const existing = execToObjects(
    db,
    'SELECT level_id FROM reading_lesson_progress WHERE level_id = ?;',
    [levelId]
  );

  if (existing.length === 0) {
    if (studiedFlag === 1) {
      db.run(
        `
        INSERT INTO reading_lesson_progress (level_id, studied, completed_at, last_opened)
        VALUES (?, 1, datetime('now', 'localtime'), datetime('now', 'localtime'));
      `,
        [levelId]
      );
    } else {
      db.run(
        `
        INSERT INTO reading_lesson_progress (level_id, studied, completed_at, last_opened)
        VALUES (?, 0, NULL, datetime('now', 'localtime'));
      `,
        [levelId]
      );
    }
    return;
  }

  if (studiedFlag === 1) {
    db.run(
      `
      UPDATE reading_lesson_progress
      SET studied = 1,
          completed_at = datetime('now', 'localtime'),
          last_opened = datetime('now', 'localtime')
      WHERE level_id = ?;
    `,
      [levelId]
    );
  } else {
    db.run(
      `
      UPDATE reading_lesson_progress
      SET studied = 0,
          completed_at = NULL,
          last_opened = datetime('now', 'localtime')
      WHERE level_id = ?;
    `,
      [levelId]
    );
  }
}

export function resetReadingLevelProgress(db, levelId) {
  db.run('DELETE FROM reading_question_progress WHERE level_id = ?;', [levelId]);
  db.run('DELETE FROM reading_exam_progress WHERE level_id = ?;', [levelId]);
  db.run('DELETE FROM reading_lesson_progress WHERE level_id = ?;', [levelId]);
}

export function restoreDatabaseFromBytes(bytes) {
  const restoredDb = new SQL.Database(bytes);
  restoredDb.exec('SELECT count(*) FROM words;');
  ensureSchema(restoredDb);
  return restoredDb;
}
