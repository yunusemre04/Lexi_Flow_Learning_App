import { HelpCircle, LineChart, Layers, Moon, Play, Sparkles, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AudioDropdown from './AudioDropdown';
import DriveSyncDropdown from './DriveSyncDropdown';
import ExportDropdown from './ExportDropdown';
import LanguageDropdown from './LanguageDropdown';

export default function Header() {
  const { activeTab, switchTab, openHelpModal, drive, theme, audio, t } = useApp();

  let statusDotClass = 'bg-emerald-500';
  let statusText = t('app.workspaceSynced');
  if (drive.status === 'offline') {
    statusDotClass = 'bg-slate-400';
    statusText = t('drive.statusOffline');
  } else if (drive.status === 'syncing' || drive.status === 'connecting') {
    statusDotClass = 'bg-indigo-500 animate-pulse';
    statusText = t('drive.statusSyncing');
  } else if (drive.status === 'conflict') {
    statusDotClass = 'bg-amber-500';
    statusText = t('drive.statusConflict');
  } else if (drive.connected && drive.status === 'synced') {
    statusDotClass = 'bg-emerald-500';
    statusText = t('drive.statusSynced');
  }

  const NAV_ITEMS = [
    { key: 'practice', label: t('nav.portal'), Icon: Play },
    { key: 'words', label: t('nav.library'), Icon: Layers },
    { key: 'stats', label: t('nav.analytics'), Icon: LineChart },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 h-16">
          <div className="flex items-center space-x-2.5 sm:space-x-3.5 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-200 flex-shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center space-x-2">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-800 dark:from-indigo-400 dark:via-violet-400 dark:to-indigo-300 bg-clip-text text-transparent truncate">
                  LexiFlow
                </span>
                <span className="hidden sm:inline-block text-[11px] px-2 py-0.5 font-semibold text-slate-500 bg-slate-100 rounded-full flex-shrink-0">{t('app.tagline')}</span>
              </div>
              <div className="flex items-center text-xs text-slate-500 space-x-1.5 min-w-0">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${statusDotClass}`} />
                <span className="font-medium text-[11px] text-slate-500 truncate">{statusText}</span>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200">
            {NAV_ITEMS.map(({ key, label, Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => switchTab(key)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                    active ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900 font-medium'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                audio.playClick();
                theme.toggleTheme();
              }}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition"
              title={theme.isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
              aria-label={theme.isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
            >
              {theme.isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={openHelpModal}
              className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition"
              title={t('help.buttonTitle')}
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <LanguageDropdown />
            <AudioDropdown />
            <DriveSyncDropdown />
            <ExportDropdown />
          </div>
        </div>

        <div className="flex md:hidden border-t border-slate-200 py-2 justify-around">
          {NAV_ITEMS.map(({ key, label, Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => switchTab(key)}
                className={`text-xs font-medium flex flex-col items-center ${active ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}
              >
                <Icon className="w-4 h-4 mb-0.5" /> {label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
