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

export function restoreDatabaseFromBytes(bytes) {
  const restoredDb = new SQL.Database(bytes);
  restoredDb.exec('SELECT count(*) FROM words;');
  ensureSchema(restoredDb);
  return restoredDb;
}
