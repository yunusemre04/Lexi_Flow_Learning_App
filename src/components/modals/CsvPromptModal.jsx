import { useMemo, useState } from 'react';
import { Check, Copy, Download, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { downloadTextFile } from '../../lib/csv';
import Dropdown from '../common/Dropdown';

function parseWordsInput(input) {
  return input
    .split(',')
    .map((w) => w.trim())
    .filter(Boolean);
}

function formatExampleTurkish(meanings, maxTranslations) {
  const limited = meanings.slice(0, maxTranslations);
  const joined = limited.join(', ');
  return limited.length > 1 || joined.includes(',') ? `"${joined}"` : joined;
}

function buildAiCsvPrompt({ wordsList, level, maxTranslations }) {
  const maxT = Math.min(4, Math.max(1, parseInt(maxTranslations, 10) || 1));
  const header =
    'English,Turkish,Level,Image_URL,Example_1,Example_2,Example_3,Mastery_Level,Correct_Count,Wrong_Count';

  const exampleLevel = level === 'any' ? 'C1' : level;
  const ex1Turkish = formatExampleTurkish(
    ['Oluşturmak (belli bir kısmını)', 'Açıklamak', 'Hesabını vermek', 'Sorumlu olmak'],
    maxT
  );
  const ex2Turkish = formatExampleTurkish(
    ['Öne almak (tarih/saat)', 'Gündeme getirmek', 'Sunmak', 'İleri sürmek'],
    maxT
  );

  const exampleRow1 = `Account for,${ex1Turkish},${exampleLevel},https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80,Renewable energy sources now account for more than thirty percent of the nation's total electricity generation.,The suspect was unable to account for his whereabouts on the night the corporate vault was breached.,How do economists account for the sudden decline in consumer spending despite rising household incomes?,0,0,0`;
  const exampleRow2 = `Bring forward,${ex2Turkish},${exampleLevel},https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=80,"Due to the approaching hurricane, the organizing committee decided to bring forward the championship match by two days.",The opposition councilor plans to bring forward a motion addressing municipal housing shortages at tonight's session.,Defense attorneys failed to bring forward any credible evidence capable of exonerating their client.,0,0,0`;

  const wordsIntro =
    wordsList.length > 0
      ? `Generate a vocabulary CSV containing one row for each of the following ${wordsList.length} English word(s)/phrase(s):\n${wordsList.join(', ')}`
      : `Generate a vocabulary CSV for the following English words/phrases:\n[Write your comma-separated words here]`;

  const levelRule =
    level === 'any'
      ? '- Level: Accurate CEFR level for each word (A1, A2, B1, B2, C1, or C2).'
      : `- Level: Every row must use CEFR level ${level}.`;

  const translationRule =
    maxT === 1
      ? '- Turkish: Provide ONLY 1 single most common Turkish meaning per word (do NOT list multiple translations).'
      : `- Turkish: Provide between 1 and ${maxT} Turkish translations per word (at most ${maxT}, separated by commas). Always wrap the field in double quotes whenever it contains commas.`;

  return `${wordsIntro}

Return ONLY valid RFC 4180 CSV content inside a single \`\`\`csv code block with NO extra explanation before or after.

Use this exact header row:
${header}

Column rules:
- English: The English word or phrasal verb.
${translationRule}
${levelRule}
- Image_URL: A relevant Unsplash URL in the format https://images.unsplash.com/photo-...?w=600&auto=format&fit=crop&q=80 (or leave empty if unsure).
- Example_1, Example_2, Example_3: Three distinct, natural English sentences using the target word/phrase clearly in context. Always wrap any sentence containing commas or quotes in double quotes, and escape internal double quotes as "".
- Mastery_Level, Correct_Count, Wrong_Count: Always set to 0,0,0.

Strict CSV formatting rules:
- Every row must have exactly 10 columns.
- Do not include line breaks inside any field.
- Use UTF-8 characters directly for Turkish letters (ç, ğ, ı, İ, ö, ş, ü).

Example format:
${header}
${exampleRow1}
${exampleRow2}`;
}

export default function CsvPromptModal() {
  const { csvPromptModalOpen, closeCsvPromptModal, showToast, audio, t } = useApp();
  const [wordsInput, setWordsInput] = useState('');
  const [level, setLevel] = useState('any');
  const [maxTranslations, setMaxTranslations] = useState('2');
  const [copied, setCopied] = useState(false);

  const parsedWords = useMemo(() => parseWordsInput(wordsInput), [wordsInput]);

  const promptText = useMemo(
    () => buildAiCsvPrompt({ wordsList: parsedWords, level, maxTranslations }),
    [parsedWords, level, maxTranslations]
  );

  if (!csvPromptModalOpen) return null;

  async function handleCopy() {
    audio.playClick();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(promptText);
      } else {
        const temp = document.createElement('textarea');
        temp.value = promptText;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      showToast(t('toast.promptCopied'), 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(t('toast.promptCopyFailed'), 'error');
    }
  }

  function handleDownload() {
    audio.playClick();
    downloadTextFile(promptText, 'lexiflow-ai-csv-prompt.txt', 'text/plain;charset=utf-8;');
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 max-h-[92vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-fuchsia-100 text-fuchsia-600 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">{t('csvPromptModal.title')}</h3>
              <p className="text-xs text-slate-500">{t('csvPromptModal.subtitle')}</p>
            </div>
          </div>
          <button onClick={closeCsvPromptModal} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                {t('csvPromptModal.levelLabel')}
              </label>
              <Dropdown
                value={level}
                onChange={setLevel}
                options={[
                  { value: 'any', label: t('csvPromptModal.levelAny') },
                  { value: 'A1', label: 'A1' },
                  { value: 'A2', label: 'A2' },
                  { value: 'B1', label: 'B1' },
                  { value: 'B2', label: 'B2' },
                  { value: 'C1', label: 'C1' },
                  { value: 'C2', label: 'C2' },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                {t('csvPromptModal.maxTranslationsLabel')}
              </label>
              <Dropdown
                value={maxTranslations}
                onChange={setMaxTranslations}
                options={[
                  { value: '1', label: t('csvPromptModal.maxTranslations1') },
                  { value: '2', label: t('csvPromptModal.maxTranslationsN', { count: 2 }) },
                  { value: '3', label: t('csvPromptModal.maxTranslationsN', { count: 3 }) },
                  { value: '4', label: t('csvPromptModal.maxTranslationsN', { count: 4 }) },
                ]}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                {t('csvPromptModal.wordsLabel')}
              </label>
              {parsedWords.length > 0 && (
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200">
                  {parsedWords.length} {parsedWords.length === 1 ? t('lobby.poolWord') : t('lobby.poolWords')}
                </span>
              )}
            </div>
            <textarea
              rows={6}
              value={wordsInput}
              onChange={(e) => setWordsInput(e.target.value)}
              placeholder={t('csvPromptModal.wordsPlaceholder')}
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-800 leading-relaxed outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100 custom-scrollbar resize-none"
            />
          </div>

          <p className="text-[11px] text-fuchsia-900/80 bg-fuchsia-50/70 border border-fuchsia-100 rounded-xl p-3">
            {t('csvPromptModal.howToUse')}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={closeCsvPromptModal}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
          >
            {t('wordModal.cancel')}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 flex items-center space-x-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t('csvPromptModal.downloadButton')}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="px-6 py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-xs font-bold shadow-md shadow-fuchsia-200 flex items-center space-x-1.5 transition"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? t('csvPromptModal.copiedButton') : t('csvPromptModal.copyButton')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
