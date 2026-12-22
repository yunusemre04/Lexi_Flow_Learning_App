import { useEffect } from 'react';
import {
  BookOpen,
  CheckCircle,
  Cloud,
  FileDown,
  FileText,
  FileUp,
  GraduationCap,
  HardDriveDownload,
  HelpCircle,
  Layers,
  LineChart,
  PackagePlus,
  PenTool,
  Play,
  Puzzle,
  Quote,
  Sheet,
  Sparkles,
  UploadCloud,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function HelpModal() {
  const { helpModalOpen, closeHelpModal, t } = useApp();

  useEffect(() => {
    if (!helpModalOpen) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') closeHelpModal();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [helpModalOpen, closeHelpModal]);

  if (!helpModalOpen) return null;

  const tabs = [
    { Icon: Play, title: t('help.tabPortalTitle'), desc: t('help.tabPortalDesc') },
    { Icon: Layers, title: t('help.tabLibraryTitle'), desc: t('help.tabLibraryDesc') },
    { Icon: PackagePlus, title: t('help.tabPacksTitle'), desc: t('help.tabPacksDesc') },
    { Icon: LineChart, title: t('help.tabAnalyticsTitle'), desc: t('help.tabAnalyticsDesc') },
  ];

  const portalSections = [
    {
      Icon: BookOpen,
      badgeClass: 'bg-indigo-100 text-indigo-600',
      title: t('nav.vocabulary'),
      desc: t('help.portalVocabDesc'),
    },
    {
      Icon: GraduationCap,
      badgeClass: 'bg-amber-100 text-amber-600',
      title: t('nav.grammar'),
      desc: t('help.portalGrammarDesc'),
    },
    {
      Icon: FileText,
      badgeClass: 'bg-teal-100 text-teal-800',
      title: t('nav.reading'),
      desc: t('help.portalReadingDesc'),
    },
  ];

  const modes = [
    { Icon: PenTool, title: t('help.modeBlankTitle'), desc: t('help.modeBlankDesc') },
    { Icon: Puzzle, title: t('help.modeCompleteTitle'), desc: t('help.modeCompleteDesc') },
    { Icon: CheckCircle, title: t('help.modeQuizTitle'), desc: t('help.modeQuizDesc') },
    { Icon: Quote, title: t('help.modeSentenceQuizTitle'), desc: t('help.modeSentenceQuizDesc') },
  ];

  const exportItems = [
    { Icon: FileDown, badgeClass: 'bg-indigo-100 text-indigo-600', title: t('help.exportPdfTitle'), desc: t('help.exportPdfDesc') },
    { Icon: Sheet, badgeClass: 'bg-sky-100 text-sky-600', title: t('help.exportCsvExportTitle'), desc: t('help.exportCsvExportDesc') },
    { Icon: FileUp, badgeClass: 'bg-amber-100 text-amber-600', title: t('help.exportCsvImportTitle'), desc: t('help.exportCsvImportDesc') },
    { Icon: Sparkles, badgeClass: 'bg-fuchsia-100 text-fuchsia-600', title: t('help.exportPromptTitle'), desc: t('help.exportPromptDesc') },
    { Icon: Cloud, badgeClass: 'bg-teal-100 text-teal-800', title: t('help.exportDriveTitle'), desc: t('help.exportDriveDesc') },
    { Icon: HardDriveDownload, badgeClass: 'bg-emerald-100 text-emerald-600', title: t('help.exportBackupTitle'), desc: t('help.exportBackupDesc') },
    { Icon: UploadCloud, badgeClass: 'bg-violet-100 text-violet-600', title: t('help.exportRestoreTitle'), desc: t('help.exportRestoreDesc') },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-800">{t('help.title')}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={closeHelpModal}
            aria-label={t('help.closeButton')}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{t('help.intro')}</p>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('help.tabsHeading')}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tabs.map(({ Icon, title, desc }) => (
              <div key={title} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-2">
                  <Icon className="w-4 h-4" />
                </div>
                <h5 className="font-bold text-sm text-slate-800">{title}</h5>
                <p className="text-xs text-slate-500 mt-1 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('help.portalSectionsHeading')}</h4>
          <div className="space-y-2.5">
            {portalSections.map(({ Icon, badgeClass, title, desc }) => (
              <div key={title} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex items-start space-x-3">
                <div className={`w-9 h-9 rounded-xl ${badgeClass} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-800">{title}</h5>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('help.setsHeading')}</h4>
          <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">{t('help.setsDesc')}</p>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('help.modesHeading')}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {modes.map(({ Icon, title, desc }) => (
              <div key={title} className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50">
                <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center mb-2">
                  <Icon className="w-4 h-4" />
                </div>
                <h5 className="font-bold text-sm text-slate-800">{title}</h5>
                <p className="text-xs text-slate-500 mt-1 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('help.exportHeading')}</h4>
          <div className="space-y-2.5">
            {exportItems.map(({ Icon, badgeClass, title, desc }) => (
              <div key={title} className="p-3.5 rounded-2xl border border-slate-200 flex items-start space-x-3">
                <div className={`w-9 h-9 rounded-xl ${badgeClass} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-800">{title}</h5>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={closeHelpModal}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-200 transition"
          >
            {t('help.closeButton')}
          </button>
        </div>
      </div>
    </div>
  );
}
