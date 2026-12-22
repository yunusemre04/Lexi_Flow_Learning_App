import { useEffect, useRef, useState } from 'react';
import { Bell, Languages, Moon, Settings, Speech, Sun } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LANGUAGES } from '../../lib/i18n';

function ToggleSwitch({ on, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
        on ? 'bg-indigo-600' : 'bg-slate-300'
      }`}
      role="switch"
      aria-checked={on}
    >
      <span
        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          on ? 'translate-x-4' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function MobileSettingsDropdown() {
  const { theme, language, setLanguage, audio, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('click', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const { sfxEnabled, ttsEnabled, toggleSfx, toggleTts } = audio;

  let audioStatusLabel = t('audio.statusActive');
  let audioStatusClass = 'text-emerald-600 bg-emerald-50';
  if (!sfxEnabled && !ttsEnabled) {
    audioStatusLabel = t('audio.statusMuted');
    audioStatusClass = 'text-rose-600 bg-rose-50';
  } else if (!(sfxEnabled && ttsEnabled)) {
    audioStatusLabel = t('audio.statusPartial');
    audioStatusClass = 'text-amber-600 bg-amber-50';
  }

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          audio.playClick();
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        className={`p-2 sm:p-2.5 rounded-xl border transition ${
          open
            ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
            : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
        }`}
        title={t('header.settingsTitle')}
        aria-label={t('header.settingsTitle')}
      >
        <Settings className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-45' : ''}`} />
      </button>

      {open && (
        <div className="fixed inset-x-3 top-[4.25rem] sm:absolute sm:inset-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80 rounded-2xl bg-white shadow-2xl border border-slate-200 p-3 z-50 transition-all origin-top-right max-h-[80vh] overflow-y-auto custom-scrollbar space-y-3">
          <div className="flex items-center space-x-2 px-2 pb-2 border-b border-slate-100">
            <Settings className="w-3.5 h-3.5 text-indigo-600" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {t('header.settingsTitle')}
            </span>
          </div>

          <div className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 select-none">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0">
                {theme.isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-600" />
                )}
              </div>
              <span className="text-xs font-bold text-slate-800 truncate">
                {theme.isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
              </span>
            </div>
            <ToggleSwitch
              on={theme.isDark}
              onClick={(e) => {
                e.stopPropagation();
                audio.playClick();
                theme.toggleTheme();
              }}
              label={theme.isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
            />
          </div>

          <div className="space-y-1.5 pt-1 border-t border-slate-100">
            <div className="flex items-center space-x-2 px-2 pt-1">
              <Languages className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {t('lang.title')}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {LANGUAGES.map((lang) => {
                const active = lang.code === language;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      audio.playClick();
                      setLanguage(lang.code);
                    }}
                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 border transition ${
                      active
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm leading-none">{lang.flag}</span>
                    <span className="truncate">{lang.native}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1 pt-1 border-t border-slate-100">
            <div className="flex items-center justify-between px-2 pt-1 pb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {t('audio.title')}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${audioStatusClass}`}>
                {audioStatusLabel}
              </span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition select-none">
              <div className="flex items-center space-x-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition ${
                    sfxEnabled ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Bell className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 truncate">{t('audio.sfxTitle')}</div>
                  <div className="text-[10px] text-slate-400 truncate">{t('audio.sfxDesc')}</div>
                </div>
              </div>
              <ToggleSwitch
                on={sfxEnabled}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSfx();
                }}
                label={t('audio.sfxTitle')}
              />
            </div>

            <div className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition select-none">
              <div className="flex items-center space-x-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition ${
                    ttsEnabled ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  <Speech className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 truncate">{t('audio.ttsTitle')}</div>
                  <div className="text-[10px] text-slate-400 truncate">{t('audio.ttsDesc')}</div>
                </div>
              </div>
              <ToggleSwitch
                on={ttsEnabled}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleTts();
                }}
                label={t('audio.ttsTitle')}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
