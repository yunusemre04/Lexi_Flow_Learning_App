import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Download,
  FileDown,
  FileUp,
  HardDriveDownload,
  Sheet,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ExportDropdown({ mobileTopClass = 'top-[4.25rem]' }) {
  const { database, openPdfModal, openCsvExportModal, openCsvImportModal, openCsvPromptModal, t } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const sqliteInputRef = useRef(null);

  useEffect(() => {
    function onClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('click', onClickOutside);
    return () => document.removeEventListener('click', onClickOutside);
  }, []);

  const items = [
    {
      key: 'pdf',
      icon: FileDown,
      color: 'indigo',
      title: t('export.pdfTitle'),
      subtitle: t('export.pdfSubtitle'),
      onClick: () => { openPdfModal(); setOpen(false); },
    },
    {
      key: 'csv-export',
      icon: Sheet,
      color: 'sky',
      title: t('export.csvExportTitle'),
      subtitle: t('export.csvExportSubtitle'),
      onClick: () => { openCsvExportModal(); setOpen(false); },
    },
    {
      key: 'csv-import',
      icon: FileUp,
      color: 'amber',
      title: t('export.csvImportTitle'),
      subtitle: t('export.csvImportSubtitle'),
      onClick: () => { openCsvImportModal(); setOpen(false); },
    },
    {
      key: 'csv-prompt',
      icon: Sparkles,
      color: 'fuchsia',
      title: t('export.csvPromptTitle'),
      subtitle: t('export.csvPromptSubtitle'),
      onClick: () => { openCsvPromptModal(); setOpen(false); },
    },
    {
      key: 'backup',
      icon: HardDriveDownload,
      color: 'emerald',
      title: t('export.backupTitle'),
      subtitle: t('export.backupSubtitle'),
      onClick: () => { database.backupDb(); setOpen(false); },
      divider: true,
    },
    {
      key: 'restore',
      icon: UploadCloud,
      color: 'violet',
      title: t('export.restoreTitle'),
      subtitle: t('export.restoreSubtitle'),
      onClick: () => { sqliteInputRef.current?.click(); setOpen(false); },
    },
  ];

  return (
    <div className="relative inline-block text-left" ref={containerRef}>
      <button
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        className="p-2 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-xs sm:text-sm font-bold flex items-center space-x-0 sm:space-x-2 shadow-md shadow-indigo-200 transition transform active:scale-95"
        title={t('export.button')}
      >
        <Download className="w-4 h-4" />
        <span className="hidden sm:inline">{t('export.button')}</span>
        <ChevronDown className="hidden sm:block w-3.5 h-3.5" />
      </button>

      {open && (
        <div className={`fixed inset-x-3 ${mobileTopClass} sm:absolute sm:inset-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-72 rounded-2xl bg-white shadow-2xl border border-slate-200 py-2 z-50 transition-all origin-top-right max-h-[82vh] overflow-y-auto custom-scrollbar`}>
          {items.map((item) => (
            <div key={item.key}>
              {item.divider && <div className="border-t border-slate-100 my-1" />}
              <button
                onClick={item.onClick}
                className={`w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-${item.color}-50 hover:text-${item.color}-700 flex items-center space-x-3 transition`}
              >
                <div className={`w-8 h-8 rounded-xl bg-${item.color}-100 text-${item.color}-600 flex items-center justify-center flex-shrink-0`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-slate-800">{item.title}</div>
                  <div className="text-[10px] text-slate-400 font-normal">{item.subtitle}</div>
                </div>
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        type="file"
        ref={sqliteInputRef}
        accept=".sqlite,.db"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) database.restoreDb(file);
          e.target.value = '';
        }}
      />
    </div>
  );
}
