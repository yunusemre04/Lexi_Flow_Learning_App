import { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, Speech, Volume1, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../../context/AppContext';

function ToggleSwitch({ on, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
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

export default function AudioDropdown({ mobileTopClass = 'top-[4.25rem]' }) {
  const { audio, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, []);

  const { sfxEnabled, ttsEnabled, toggleSfx, toggleTts } = audio;

  let HeaderIcon = Volume2;
  if (!sfxEnabled && !ttsEnabled) HeaderIcon = VolumeX;
  else if (!(sfxEnabled && ttsEnabled)) HeaderIcon = Volume1;

  let statusLabel = t('audio.statusActive');
  let statusClass = 'text-emerald-600 bg-emerald-50';
  if (!sfxEnabled && !ttsEnabled) {
    statusLabel = t('audio.statusMuted');
    statusClass = 'text-rose-600 bg-rose-50';
  } else if (!(sfxEnabled && ttsEnabled)) {
    statusLabel = t('audio.statusPartial');
    statusClass = 'text-amber-600 bg-amber-50';
  }

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className="p-2 sm:p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition flex items-center space-x-1"
        title={t('audio.title')}
      >
        <HeaderIcon className="w-4 h-4" />
        <ChevronDown className="hidden sm:block w-3 h-3 text-slate-400" />
      </button>

      {open && (
        <div className={`fixed inset-x-3 ${mobileTopClass} sm:absolute sm:inset-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-72 rounded-2xl bg-white shadow-2xl border border-slate-200 p-3 z-50 transition-all origin-top-right`}>
          <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{t('audio.title')}</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${statusClass}`}>{statusLabel}</span>
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition select-none">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition ${sfxEnabled ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">{t('audio.sfxTitle')}</div>
                <div className="text-[10px] text-slate-400">{t('audio.sfxDesc')}</div>
              </div>
            </div>
            <ToggleSwitch on={sfxEnabled} onClick={(e) => { e.stopPropagation(); toggleSfx(); }} />
          </div>

          <div className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition select-none mt-1">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition ${ttsEnabled ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                <Speech className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">{t('audio.ttsTitle')}</div>
                <div className="text-[10px] text-slate-400">{t('audio.ttsDesc')}</div>
              </div>
            </div>
            <ToggleSwitch on={ttsEnabled} onClick={(e) => { e.stopPropagation(); toggleTts(); }} />
          </div>
        </div>
      )}
    </div>
  );
}
