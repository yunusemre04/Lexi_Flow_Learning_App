import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Languages } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LANGUAGES } from '../../lib/i18n';

export default function LanguageDropdown({ mobileTopClass = 'top-[4.25rem]' }) {
  const { language, setLanguage, audio, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, []);

  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition flex items-center space-x-1.5"
        title={t('lang.title')}
      >
        <span className="text-base leading-none">{current.flag}</span>
        <ChevronDown className="hidden sm:block w-3 h-3 text-slate-400" />
      </button>

      {open && (
        <div className={`fixed inset-x-3 ${mobileTopClass} sm:absolute sm:inset-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-52 rounded-2xl bg-white shadow-2xl border border-slate-200 p-2 z-50 transition-all origin-top-right`}>
          <div className="flex items-center space-x-2 px-2 pb-2 border-b border-slate-100 mb-1">
            <Languages className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{t('lang.title')}</span>
          </div>
          {LANGUAGES.map((lang) => {
            const active = lang.code === language;
            return (
              <button
                key={lang.code}
                onClick={() => {
                  audio.playClick();
                  setLanguage(lang.code);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-semibold flex items-center space-x-2.5 transition ${
                  active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className="text-base leading-none">{lang.flag}</span>
                <span>{lang.native}</span>
                {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
