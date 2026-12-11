import { ArrowLeft, CheckCircle, Info, PenTool, Play, Puzzle, Quote, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SetSelector from '../common/SetSelector';
import Dropdown from '../common/Dropdown';

export default function PracticeLobby() {
  const { practice, database, t } = useApp();
  const {
    settingsOpen,
    openModeSettings,
    backToModesGrid,
    lobbyConfig,
    setLobbyConfig,
    wordsPoolPreview,
    startSession,
  } = practice;

  const matchedCount = wordsPoolPreview({
    setIds: lobbyConfig.setIds,
    level: lobbyConfig.level,
    mastery: lobbyConfig.mastery,
  }).length;

  const MODES = [
    { key: 'blank', Icon: PenTool, title: t('lobby.modeBlankTitle'), desc: t('lobby.modeBlankDesc'), eyebrow: t('blank.contextSentence') },
    { key: 'complete', Icon: Puzzle, title: t('lobby.modeCompleteTitle'), desc: t('lobby.modeCompleteDesc'), eyebrow: t('complete.eyebrow') },
    { key: 'test', Icon: CheckCircle, title: t('lobby.modeQuizTitle'), desc: t('lobby.modeQuizDesc'), eyebrow: t('quiz.eyebrow') },
    { key: 'sentence_quiz', Icon: Quote, title: t('lobby.modeSentenceQuizTitle'), desc: t('lobby.modeSentenceQuizDesc'), eyebrow: t('sentenceQuiz.eyebrow') },
  ];

  function toggleSet(setId) {
    setLobbyConfig((c) => {
      if (setId === null) return { ...c, setIds: [] };
      const has = c.setIds.includes(setId);
      return { ...c, setIds: has ? c.setIds.filter((id) => id !== setId) : [...c.setIds, setId] };
    });
  }

  if (!settingsOpen) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <Play className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold text-slate-900 truncate leading-tight">{t('lobby.title')}</h1>
              <p className="text-xs text-slate-500 truncate">{t('lobby.modeLabel')}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {MODES.map(({ key, Icon, title, desc, eyebrow }) => (
            <div
              key={key}
              role="button"
              tabIndex={0}
              onClick={() => openModeSettings(key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModeSettings(key);
                }
              }}
              className="relative p-4 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between min-h-[110px]"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-2.5">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-snug">{desc}</p>
              </div>

              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] font-mono font-bold text-slate-400 truncate mr-2">{eyebrow}</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold flex-shrink-0">
                  {database.words.length} {t('stats.wordsUnit')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const selectedMode = MODES.find((m) => m.key === lobbyConfig.mode) || MODES[0];
  const SelectedIcon = selectedMode.Icon;
  const hasQuizOptions = lobbyConfig.mode === 'test' || lobbyConfig.mode === 'sentence_quiz';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-start sm:items-center gap-3.5">
            <button
              type="button"
              onClick={backToModesGrid}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition flex-shrink-0 mt-1 sm:mt-0"
              title={t('lobby.title')}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <SelectedIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">{selectedMode.eyebrow}</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">{selectedMode.title}</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">{t('lobby.subtitle')}</p>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 shadow-inner self-end sm:self-auto">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('lobby.countLabel')}</label>
            <Dropdown
              buttonClassName="py-3"
              value={lobbyConfig.count}
              onChange={(val) =>
                setLobbyConfig((c) => ({
                  ...c,
                  count: val,
                  customCount:
                    val === 'custom' && !c.customCount
                      ? matchedCount > 0
                        ? String(Math.min(10, matchedCount))
                        : ''
                      : c.customCount,
                }))
              }
              options={[
                { value: '5', label: t('lobby.count5') },
                { value: '10', label: t('lobby.count10') },
                { value: '15', label: t('lobby.count15') },
                { value: '20', label: t('lobby.count20') },
                { value: 'all', label: t('lobby.countAll') },
                { value: 'custom', label: t('lobby.countCustom') },
              ]}
            />
            {lobbyConfig.count === 'custom' && (() => {
              const parsed = parseInt(lobbyConfig.customCount, 10);
              const outOfRange =
                lobbyConfig.customCount !== '' &&
                (Number.isNaN(parsed) || parsed < 1 || (matchedCount > 0 && parsed > matchedCount));
              return (
                <div className="space-y-1 pt-1">
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, matchedCount)}
                    step={1}
                    value={lobbyConfig.customCount}
                    onChange={(e) => setLobbyConfig((c) => ({ ...c, customCount: e.target.value }))}
                    placeholder={t('lobby.customCountPlaceholder', { max: Math.max(1, matchedCount) })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-semibold outline-none transition ${
                      outOfRange
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 text-rose-700'
                        : 'border-slate-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 text-slate-800'
                    }`}
                  />
                  {matchedCount > 0 && (
                    <p className={`text-[11px] font-medium ${outOfRange ? 'text-rose-500' : 'text-slate-400'}`}>
                      {t('lobby.customCountHint', { max: matchedCount })}
                    </p>
                  )}
                </div>
              );
            })()}
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('lobby.timerLabel')}</label>
            <Dropdown
              buttonClassName="py-3"
              value={lobbyConfig.timer}
              onChange={(val) => setLobbyConfig((c) => ({ ...c, timer: val }))}
              options={[
                { value: '0', label: t('lobby.timer0') },
                { value: '10', label: t('lobby.timer10') },
                { value: '15', label: t('lobby.timer15') },
                { value: '30', label: t('lobby.timer30') },
                { value: '45', label: t('lobby.timer45') },
              ]}
            />
          </div>
        </div>

        <SetSelector
          sets={database.sets}
          selectedIds={lobbyConfig.setIds}
          onToggle={toggleSet}
          label={t('lobby.setsLabel')}
          hint={t('lobby.setsHint')}
          allOptionLabel={t('lobby.setsAllOption')}
          includeFocusOption
        />

        {hasQuizOptions && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('lobby.optionCountLabel')}</label>
              <Dropdown
                buttonClassName="py-3"
                value={lobbyConfig.optionCount || '4'}
                onChange={(val) => setLobbyConfig((c) => ({ ...c, optionCount: val }))}
                options={[
                  { value: '4', label: t('lobby.optionCount4') },
                  { value: '5', label: t('lobby.optionCount5') },
                ]}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('lobby.optionPoolLabel')}</label>
              <Dropdown
                buttonClassName="py-3"
                value={lobbyConfig.optionPool || 'selected'}
                onChange={(val) => setLobbyConfig((c) => ({ ...c, optionPool: val }))}
                options={[
                  { value: 'selected', label: t('lobby.optionPoolSelected') },
                  { value: 'all', label: t('lobby.optionPoolAll') },
                ]}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('lobby.levelLabel')}</label>
            <Dropdown
              buttonClassName="py-3"
              value={lobbyConfig.level}
              onChange={(val) => setLobbyConfig((c) => ({ ...c, level: val }))}
              options={[
                { value: 'all', label: t('lobby.levelAll') },
                { value: 'A1', label: 'A1' },
                { value: 'A2', label: 'A2' },
                { value: 'B1', label: 'B1' },
                { value: 'B2', label: 'B2' },
                { value: 'C1', label: 'C1' },
                { value: 'C2', label: 'C2' },
              ]}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">{t('lobby.masteryLabel')}</label>
            <Dropdown
              buttonClassName="py-3"
              value={lobbyConfig.mastery}
              onChange={(val) => setLobbyConfig((c) => ({ ...c, mastery: val }))}
              options={[
                { value: 'all', label: t('words.allMastery') },
                { value: '0', label: t('words.masteryNew') },
                { value: '1', label: t('words.masteryLearning') },
                { value: '2', label: t('words.masteryFamiliar') },
                { value: '3', label: t('words.masteryMastered') },
              ]}
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center space-x-2 text-indigo-900 font-medium">
            <Info className="w-4 h-4 text-indigo-600" />
            <span>{t('lobby.poolInfo')}</span>
          </div>
          <span className="font-extrabold text-indigo-700 bg-white px-3 py-1 rounded-full shadow-sm border border-indigo-200">
            {matchedCount} {matchedCount === 1 ? t('lobby.poolWord') : t('lobby.poolWords')}
          </span>
        </div>

        <button
          onClick={() => startSession()}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-extrabold text-base shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transition transform active:scale-[0.98] flex items-center justify-center space-x-2"
        >
          <Play className="w-5 h-5" />
          <span>{t('lobby.startButton')}</span>
        </button>
      </div>
    </div>
  );
}
