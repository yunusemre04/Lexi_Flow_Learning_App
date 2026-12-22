import { useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookCheck,
  BookOpen,
  CheckCircle,
  Info,
  PenTool,
  Play,
  Puzzle,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GRAMMAR_QUESTION_TYPES, computeTypeStats, getGrammarTopicById } from '../../data/grammar/index.js';
import Dropdown from '../common/Dropdown';
import LevelBadge from '../common/LevelBadge';

const TYPE_ICONS = {
  multiple_choice: CheckCircle,
  fill_blank: PenTool,
  error_correction: AlertCircle,
  sentence_order: Puzzle,
};

export default function GrammarSettings() {
  const { grammar, database, t } = useApp();
  const {
    selectedTopicId,
    selectedTopic,
    selectedType,
    settings,
    setSettings,
    filteredQuestionsPreview,
    backToTopicMenu,
    openLesson,
    startSession,
  } = grammar;

  const topic = selectedTopic || getGrammarTopicById(selectedTopicId);
  const typeMeta = GRAMMAR_QUESTION_TYPES.find((item) => item.key === selectedType) || GRAMMAR_QUESTION_TYPES[0];
  const TypeIcon = TYPE_ICONS[typeMeta.key] || CheckCircle;

  const filterValue = settings.filter || 'all';
  const matchedQuestions = topic ? filteredQuestionsPreview(topic.id, typeMeta.key, filterValue) : [];
  const matchedCount = matchedQuestions.length;

  useEffect(() => {
    if (!topic) return;
    const isNumericCount = settings.count !== 'all' && settings.count !== 'custom';
    if (matchedCount === 0 && settings.count !== 'all') {
      setSettings((prev) => ({ ...prev, count: 'all', customCount: '' }));
    } else if (isNumericCount && Number(settings.count) > matchedCount) {
      setSettings((prev) => ({ ...prev, count: 'all' }));
    }
  }, [topic, matchedCount, settings.count, setSettings]);

  if (!topic) return null;

  const progressMap = database?.grammarProgress?.questionProgress || {};
  const lessonProgress = database?.grammarProgress?.lessonProgress?.[topic.id];
  const lessonStudied = Boolean(lessonProgress?.studied);
  const typeStats = computeTypeStats(topic, typeMeta.key, progressMap);
  const isTypeMastered = typeStats.total > 0 && typeStats.mastered === typeStats.total;

  const countOptions = [];
  if (matchedCount >= 5) countOptions.push({ value: '5', label: `5 ${t('grammar.questionsUnit')}` });
  if (matchedCount >= 8) countOptions.push({ value: '8', label: `8 ${t('grammar.questionsUnit')}` });
  if (matchedCount >= 10) countOptions.push({ value: '10', label: `10 ${t('grammar.questionsUnit')}` });
  if (matchedCount >= 15) countOptions.push({ value: '15', label: `15 ${t('grammar.questionsUnit')}` });
  countOptions.push({
    value: 'all',
    label: t('grammar.countAllOption', { count: matchedCount }),
  });
  if (matchedCount > 0) {
    countOptions.push({ value: 'custom', label: t('grammar.countCustom') });
  }

  const parsedCustom = parseInt(settings.customCount, 10);
  const customOutOfRange =
    settings.count === 'custom' &&
    settings.customCount !== '' &&
    (Number.isNaN(parsedCustom) || parsedCustom < 1 || (matchedCount > 0 && parsedCustom > matchedCount));
  const customMissing = settings.count === 'custom' && settings.customCount === '';
  const startDisabled = matchedCount === 0 || customOutOfRange || customMissing;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={backToTopicMenu}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition flex-shrink-0 mt-1 sm:mt-0"
              title={t('grammar.backToTopic')}
              aria-label={t('grammar.backToTopic')}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <TypeIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {t(typeMeta.eyebrowKey)}
                </span>
                <LevelBadge level={topic.cefrBadge} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5 leading-tight">
                {t(typeMeta.titleKey)}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {topic.title} &middot; {t('grammar.settingsSubtitle')}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    isTypeMastered
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : typeStats.attempted > 0
                        ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {isTypeMastered
                    ? t('grammar.masteredBadge')
                    : t('grammar.practicedProgress', {
                        done: typeStats.attempted,
                        total: typeStats.total,
                      })}
                </span>
                {typeStats.accuracy !== null && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {t('grammar.accuracyLabel', { acc: typeStats.accuracy })}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 shadow-inner self-end sm:self-auto">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('grammar.countLabel')}
            </label>
            <Dropdown
              buttonClassName="py-3"
              value={settings.count}
              onChange={(val) =>
                setSettings((prev) => ({
                  ...prev,
                  count: val,
                  customCount:
                    val === 'custom' && !prev.customCount
                      ? matchedCount > 0
                        ? String(Math.min(5, matchedCount))
                        : ''
                      : prev.customCount,
                }))
              }
              options={countOptions}
            />
            {settings.count === 'custom' && matchedCount > 0 && (
              <div className="space-y-1 pt-1">
                <input
                  type="number"
                  min={1}
                  max={Math.max(1, matchedCount)}
                  step={1}
                  value={settings.customCount}
                  onChange={(e) => setSettings((prev) => ({ ...prev, customCount: e.target.value }))}
                  placeholder={t('lobby.customCountPlaceholder', { max: Math.max(1, matchedCount) })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none transition ${
                    customOutOfRange
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 text-rose-700'
                      : 'border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-800'
                  }`}
                />
                <p className={`text-[11px] font-medium ${customOutOfRange ? 'text-rose-500' : 'text-slate-400'}`}>
                  {t('lobby.customCountHint', { max: matchedCount })}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('grammar.filterLabel')}
            </label>
            <Dropdown
              buttonClassName="py-3"
              value={filterValue}
              onChange={(val) => setSettings((prev) => ({ ...prev, filter: val }))}
              options={[
                { value: 'all', label: t('grammar.filterAll') },
                { value: 'unanswered', label: t('grammar.filterUnanswered') },
                { value: 'weak', label: t('grammar.filterWeak') },
              ]}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              {t('grammar.timerLabel')}
            </label>
            <Dropdown
              buttonClassName="py-3"
              value={settings.timer}
              onChange={(val) => setSettings((prev) => ({ ...prev, timer: val }))}
              options={[
                { value: '0', label: t('grammar.timerOff') },
                { value: '15', label: t('grammar.timerSec', { sec: 15 }) },
                { value: '30', label: t('grammar.timerSec', { sec: 30 }) },
                { value: '45', label: t('grammar.timerSec', { sec: 45 }) },
                { value: '60', label: t('grammar.timerSec', { sec: 60 }) },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 text-xs sm:text-sm">
          <div className="flex items-center space-x-2 text-indigo-900 font-medium">
            <Info className="w-4 h-4 text-indigo-600 flex-shrink-0" />
            <span>{t('grammar.poolAvailable')}</span>
          </div>
          <span className="font-extrabold text-indigo-700 bg-white px-3 py-1 rounded-full shadow-sm border border-indigo-200 self-start sm:self-auto">
            {matchedCount} {matchedCount === 1 ? t('grammar.questionUnit') : t('grammar.questionsUnit')}
          </span>
        </div>

        {matchedCount === 0 && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-800 font-medium">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <span>{t('grammar.emptyPoolWarning')}</span>
          </div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            disabled={startDisabled}
            onClick={() => startSession()}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-base shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transition transform active:scale-[0.98] flex items-center justify-center space-x-2"
          >
            <Play className="w-5 h-5" />
            <span>{t('grammar.startSessionBtn')}</span>
          </button>

          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => openLesson(topic.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 transition"
            >
              {lessonStudied ? (
                <BookCheck className="w-4 h-4 text-emerald-600" />
              ) : (
                <BookOpen className="w-4 h-4 text-amber-600" />
              )}
              <span>{lessonStudied ? t('grammar.reviewLessonBtn') : t('grammar.readLessonBtn')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
