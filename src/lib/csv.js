export function formatCsvField(val) {
  if (val === null || val === undefined) return '';
  let str = String(val);
  if (/[",\r\n]/.test(str)) {
    str = '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

export function buildVocabularyCsv(rows) {
  const headers = [
    'English',
    'Turkish',
    'Level',
    'Image_URL',
    'Example_1',
    'Example_2',
    'Example_3',
    'Mastery_Level',
    'Correct_Count',
    'Wrong_Count',
    'Sets',
  ];
  const csvLines = [headers.join(',')];
  rows.forEach((r) => {
    csvLines.push(
      [
        formatCsvField(r.english),
        formatCsvField(r.turkish),
        formatCsvField(r.word_level || 'A1'),
        formatCsvField(r.img_path || ''),
        formatCsvField(r.example1 || ''),
        formatCsvField(r.example2 || ''),
        formatCsvField(r.example3 || ''),
        formatCsvField(r.mastery_level || 0),
        formatCsvField(r.correct_count || 0),
        formatCsvField(r.wrong_count || 0),
        formatCsvField(r.set_names || ''),
      ].join(',')
    );
  });
  const bom = '\uFEFF';
  return bom + csvLines.join('\r\n');
}

export function downloadTextFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function downloadBinaryFile(bytes, filename, mime) {
  const blob = new Blob([bytes], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Robust RFC 4180 CSV Text Parser supporting quotes, commas, escapes, and embedded newlines
export function parseCsvText(text) {
  if (!text) return [];
  if (text.charCodeAt(0) === 0xfeff) {
    text = text.slice(1);
  }

  const rows = [];
  let currentRow = [];
  let currentField = '';
  let insideQuotes = false;
  let i = 0;
  const len = text.length;

  while (i < len) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (insideQuotes && nextChar === '"') {
        currentField += '"';
        i += 2;
        continue;
      } else {
        insideQuotes = !insideQuotes;
        i++;
        continue;
      }
    }

    if (!insideQuotes) {
      if (char === ',') {
        currentRow.push(currentField);
        currentField = '';
        i++;
        continue;
      } else if (char === '\r') {
        if (nextChar === '\n') i++;
        currentRow.push(currentField);
        currentField = '';
        rows.push(currentRow);
        currentRow = [];
        i++;
        continue;
      } else if (char === '\n') {
        currentRow.push(currentField);
        currentField = '';
        rows.push(currentRow);
        currentRow = [];
        i++;
        continue;
      }
    }

    currentField += char;
    i++;
  }

  if (currentField !== '' || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows.filter((row) => row.some((cell) => cell.trim().length > 0));
}

const VALID_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const DEFAULT_IMG =
  'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=600&auto=format&fit=crop&q=80';

function stripMarkdownCodeFences(rawText) {
  if (!rawText) return '';
  let text = rawText;
  if (text.charCodeAt(0) === 0xfeff) {
    text = text.slice(1);
  }
  const fenceMatch = text.match(/(?:^|\r?\n)```(?:csv|txt|text)?[ \t]*\r?\n([\s\S]*?)\r?\n?```(?:\s*$|\r?\n)/i);
  if (fenceMatch && fenceMatch[1]) {
    return fenceMatch[1].trim();
  }
  return text;
}

/**
 * Parses raw CSV text into normalized word rows plus a summary, using the same
 * flexible header-detection rules as the original importer. Does NOT touch the
 * database itself — callers decide how to merge (see useDatabase.importCsv).
 */
export function parseVocabularyCsv(rawText) {
  const cleanedText = stripMarkdownCodeFences(rawText);
  const parsedRows = parseCsvText(cleanedText);
  if (parsedRows.length === 0) {
    return { entries: [], skippedCount: 0, totalProcessed: 0 };
  }

  const firstRow = parsedRows[0].map((c) => c.trim().toLowerCase().replace(/[\s_-]+/g, ''));
  let hasHeader = false;
  const colMap = {
    english: -1,
    turkish: -1,
    level: -1,
    image: -1,
    example1: -1,
    example2: -1,
    example3: -1,
    mastery: -1,
    correct: -1,
    wrong: -1,
    sets: -1,
  };

  firstRow.forEach((colName, idx) => {
    if (['english', 'word', 'englishword', 'term', 'vocab'].includes(colName)) {
      colMap.english = idx;
      hasHeader = true;
    } else if (['turkish', 'meaning', 'translation', 'turkishmeaning', 'turkce', 'anlam'].includes(colName)) {
      colMap.turkish = idx;
      hasHeader = true;
    } else if (['level', 'wordlevel', 'cefr', 'cefrlevel', 'grade'].includes(colName)) {
      colMap.level = idx;
    } else if (['image', 'img', 'imageurl', 'imgurl', 'imgpath', 'photo', 'photourl'].includes(colName)) {
      colMap.image = idx;
    } else if (['example1', 'example_1', 'sentence1', 'ex1', 'example'].includes(colName)) {
      colMap.example1 = idx;
    } else if (['example2', 'example_2', 'sentence2', 'ex2'].includes(colName)) {
      colMap.example2 = idx;
    } else if (['example3', 'example_3', 'sentence3', 'ex3'].includes(colName)) {
      colMap.example3 = idx;
    } else if (['masterylevel', 'mastery', 'status'].includes(colName)) {
      colMap.mastery = idx;
    } else if (['correctcount', 'correct', 'corrects'].includes(colName)) {
      colMap.correct = idx;
    } else if (['wrongcount', 'wrong', 'wrongs', 'mistakes'].includes(colName)) {
      colMap.wrong = idx;
    } else if (['sets', 'set', 'setnames', 'collections', 'collection'].includes(colName)) {
      colMap.sets = idx;
    }
  });

  if (!hasHeader || colMap.english === -1 || colMap.turkish === -1) {
    colMap.english = 0;
    colMap.turkish = 1;
    colMap.level = 2;
    colMap.image = 3;
    colMap.example1 = 4;
    colMap.example2 = 5;
    colMap.example3 = 6;
  }

  const dataRows = hasHeader ? parsedRows.slice(1) : parsedRows;
  const entries = [];
  let skippedCount = 0;

  dataRows.forEach((row) => {
    const english = (row[colMap.english] || '').trim();
    const turkish = (row[colMap.turkish] || '').trim();

    if (!english || !turkish) {
      skippedCount++;
      return;
    }

    let level = colMap.level !== -1 && row[colMap.level] ? row[colMap.level].trim().toUpperCase() : 'A1';
    if (!VALID_LEVELS.includes(level)) level = 'A1';

    const imgPath = (colMap.image !== -1 && row[colMap.image] ? row[colMap.image].trim() : '') || DEFAULT_IMG;
    const ex1 = (colMap.example1 !== -1 && row[colMap.example1] ? row[colMap.example1].trim() : '') || null;
    const ex2 = (colMap.example2 !== -1 && row[colMap.example2] ? row[colMap.example2].trim() : '') || null;
    const ex3 = (colMap.example3 !== -1 && row[colMap.example3] ? row[colMap.example3].trim() : '') || null;

    const mastery = (colMap.mastery !== -1 && row[colMap.mastery] ? parseInt(row[colMap.mastery], 10) : 0) || 0;
    const correct = (colMap.correct !== -1 && row[colMap.correct] ? parseInt(row[colMap.correct], 10) : 0) || 0;
    const wrong = (colMap.wrong !== -1 && row[colMap.wrong] ? parseInt(row[colMap.wrong], 10) : 0) || 0;
    const setNames =
      colMap.sets !== -1 && row[colMap.sets]
        ? row[colMap.sets].split(/[;|]/).map((n) => n.trim()).filter(Boolean)
        : [];

    entries.push({ english, turkish, level, imgPath, ex1, ex2, ex3, mastery, correct, wrong, setNames });
  });

  return { entries, skippedCount, totalProcessed: dataRows.length };
}
