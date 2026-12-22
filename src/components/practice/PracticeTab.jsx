import { BookOpen, FileText, GraduationCap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { GRAMMAR_TOPICS } from '../../data/grammar';
import { READING_LEVELS } from '../../data/reading';
import GrammarTab from '../grammar/GrammarTab';
import ReadingTab from '../reading/ReadingTab';
import PracticeLobby from './PracticeLobby';
import PracticeSession from './PracticeSession';
import PracticeSummary from './PracticeSummary';

export default function PracticeTab() {
  const { practice, grammar, reading, database, audio, t } = useApp();

  const showCategoryNav =
    (grammar.portalCategory === 'vocabulary' && practice.view === 'lobby' && !practice.settingsOpen) ||
    (grammar.portalCategory === 'grammar' && grammar.view === 'topics') ||
    (grammar.portalCategory === 'reading' && reading.view === 'levels');

  const categories = [
    {
      key: 'vocabulary',
      label: t('nav.vocabulary'),
      Icon: BookOpen,
      count: database.words.length,
    },
    {
      key: 'grammar',
      label: t('nav.grammar'),
      Icon: GraduationCap,
      count: GRAMMAR_TOPICS.length,
    },
    {
      key: 'reading',
      label: t('nav.reading'),
      Icon: FileText,
      count: READING_LEVELS.length,
    },
  ];

  function handleSelectCategory(key) {
    audio.playClick();
    grammar.setPortalCategory(key);
  }

  return (
    <section className="space-y-6">
      {showCategoryNav && (
        <div className="flex justify-center sm:justify-start">
          <div
            role="tablist"
            aria-label={t('nav.portal')}
            className="inline-flex flex-wrap sm:flex-nowrap w-full sm:w-auto items-center justify-center gap-1 bg-slate-100/90 p-1 sm:p-1.5 rounded-2xl border border-slate-200 shadow-sm"
          >
            {categories.map(({ key, label, Icon, count }) => {
              const active = grammar.portalCategory === key;
              return (
                <button
                  key={key}
                  id={`portal-tab-${key}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`portal-panel-${key}`}
                  onClick={() => handleSelectCategory(key)}
                  className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{label}</span>
                  <span
                    className={`text-[10px] sm:text-[11px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full leading-none ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {grammar.portalCategory === 'vocabulary' && (
        <div
          id="portal-panel-vocabulary"
          role="tabpanel"
          aria-labelledby="portal-tab-vocabulary"
          className="space-y-6"
        >
          {practice.view === 'lobby' && <PracticeLobby />}
          {practice.view === 'session' && <PracticeSession />}
          {practice.view === 'summary' && <PracticeSummary />}
        </div>
      )}

      {grammar.portalCategory === 'grammar' && (
        <div
          id="portal-panel-grammar"
          role="tabpanel"
          aria-labelledby="portal-tab-grammar"
          className="space-y-6"
        >
          <GrammarTab />
        </div>
      )}

      {grammar.portalCategory === 'reading' && (
        <div
          id="portal-panel-reading"
          role="tabpanel"
          aria-labelledby="portal-tab-reading"
          className="space-y-6"
        >
          <ReadingTab />
        </div>
      )}
    </section>
  );
}
