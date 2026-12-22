import { useMemo, useState } from 'react';
import {
  Award,
  BookCheck,
  BookOpen,
  Calendar,
  CheckCheck,
  Clock,
  GitBranch,
  GraduationCap,
  History,
  Layers,
  Link2,
  MapPin,
  MessageSquare,
  Repeat,
  Search,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  GRAMMAR_TOPICS,
  computeOverallGrammarStats,
  computeTopicStats,
  getLocalizedGrammarTopic,
} from '../../data/grammar';
import LevelBadge from '../common/LevelBadge';

const TOPIC_ICON_MAP = {
  clock: Clock,
  history: History,
  'check-check': CheckCheck,
  calendar: Calendar,
  shield: Shield,
  layers: Layers,
  'map-pin': MapPin,
  'git-branch': GitBranch,
  repeat: Repeat,
  'message-square': MessageSquare,
  link: Link2,
  sparkles: Sparkles,
};

const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CEFR_FILTERS = ['all', 'A1', 'A2', 'B1', 'B2', 'C1'];

export function getGrammarTopicIcon(iconName) {
  return TOPIC_ICON_MAP[iconName] || BookOpen;
}

function topicMatchesCefr(topic, filter) {
  if (filter === 'all') return true;
  if (topic.cefrBadge === filter) return true;
  const levelStr = String(topic.level || '').toUpperCase();
  if (levelStr.includes(filter)) return true;
  const rangeMatch = levelStr.match(/([A-C][12])\s*-\s*([A-C][12])/);
  if (rangeMatch) {
    const startIdx = CEFR_ORDER.indexOf(rangeMatch[1]);
    const endIdx = CEFR_ORDER.indexOf(rangeMatch[2]);
    const filterIdx = CEFR_ORDER.indexOf(filter);
    if (startIdx !== -1 && endIdx !== -1 && filterIdx !== -1) {
      return filterIdx >= Math.min(startIdx, endIdx) && filterIdx <= Math.max(startIdx, endIdx);
    }
  }
  return false;
}

export default function GrammarTopicsGrid() {
  const { grammar, database, language, audio, t } = useApp();
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');

  const overall = useMemo(
    () => computeOverallGrammarStats(database.grammarProgress),
    [database.grammarProgress]
  );

  const localizedTopics = useMemo(
    () => GRAMMAR_TOPICS.map((topic) => getLocalizedGrammarTopic(topic, language)),
    [language]
  );

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return localizedTopics.filter((topic) => {
      if (!topicMatchesCefr(topic, levelFilter)) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        String(topic.shortDesc || '').toLowerCase().includes(q) ||
        String(topic.level || '').toLowerCase().includes(q) ||
        String(topic.cefrBadge || '').toLowerCase().includes(q)
      );
    });
  }, [localizedTopics, search, levelFilter]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {t('grammar.portalTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5 leading-snug">
              {t('grammar.portalSubtitle')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-200">
            <BookCheck className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-amber-700 truncate">
                {t('grammar.statsLessonsStudied')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.lessonsStudied}/{overall.totalTopics}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200">
            <Target className="w-4 h-4 text-indigo-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-indigo-700 truncate">
                {t('grammar.statsPracticed')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.attemptedQuestions}/{overall.totalQuestions}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <Award className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-emerald-700 truncate">
                {t('grammar.statsMastered')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.masteredQuestions}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200">
            <TrendingUp className="w-4 h-4 text-sky-600 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-sky-700 truncate">
                {t('grammar.statsAccuracy')}
              </div>
              <div className="text-sm font-extrabold text-slate-900">
                {overall.accuracy === null ? '—' : `${overall.accuracy}%`}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('grammar.searchPlaceholder')}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="CEFR level filter">
          {CEFR_FILTERS.map((cefr) => {
            const active = levelFilter === cefr;
            return (
              <button
                key={cefr}
                type="button"
                onClick={() => {
                  audio.playClick();
                  setLevelFilter(cefr);
                }}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {cefr === 'all' ? t('grammar.filterAllLevels') : cefr}
              </button>
            );
          })}
        </div>
      </div>

      {filteredTopics.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-5 h-5" />
          </div>
          <p className="text-sm font-semibold text-slate-700">{t('grammar.noTopicsMatch')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTopics.map((topic) => {
            const Icon = getGrammarTopicIcon(topic.icon);
            const stats = computeTopicStats(topic, database.grammarProgress);
            const pct =
              stats.totalQuestions > 0
                ? Math.round((stats.attemptedQuestions / stats.totalQuestions) * 100)
                : 0;
            const allMastered =
              stats.totalQuestions > 0 && stats.masteredQuestions === stats.totalQuestions;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => grammar.openTopic(topic.id)}
                className="text-left relative p-5 rounded-2xl border-2 border-slate-200 hover:border-indigo-400 bg-white hover:shadow-md transition cursor-pointer group flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      <LevelBadge level={topic.cefrBadge} />
                      {topic.level && topic.level !== topic.cefrBadge && (
                        <span className="px-2 py-0.5 rounded-md font-mono font-semibold text-[11px] bg-slate-100 text-slate-600 border border-slate-200">
                          {topic.level}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-bold text-slate-900 text-base leading-snug group-hover:text-indigo-600 transition">
                      {topic.title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {topic.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                    <span>
                      {t('grammar.practicedProgress', {
                        done: stats.attemptedQuestions,
                        total: stats.totalQuestions,
                      })}
                    </span>
                    {stats.accuracy !== null && (
                      <span className="text-indigo-600 font-bold">
                        {t('grammar.accuracyLabel', { acc: stats.accuracy })}
                      </span>
                    )}
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        allMastered ? 'bg-emerald-500' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      {stats.lessonStudied ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <BookCheck className="w-3 h-3" />
                          <span>{t('grammar.studiedBadge')}</span>
                        </span>
                      ) : allMastered ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <Award className="w-3 h-3" />
                          <span>{t('grammar.masteredBadge')}</span>
                        </span>
                      ) : stats.attemptedQuestions > 0 ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                          {t('grammar.inProgressBadge')}
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                          {t('grammar.notReadBadge')}
                        </span>
                      )}
                    </div>

                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 flex-shrink-0">
                      {stats.totalQuestions}{' '}
                      {stats.totalQuestions === 1
                        ? t('grammar.questionUnit')
                        : t('grammar.questionsUnit')}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
