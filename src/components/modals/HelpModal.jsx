import {
  CheckCircle,
  FileDown,
  HardDriveDownload,
  HelpCircle,
  Layers,
  LineChart,
  PenTool,
  Play,
  Puzzle,
  Quote,
  Sheet,
  UploadCloud,
  FileUp,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function HelpModal() {
  const { helpModalOpen, closeHelpModal, t } = useApp();
  if (!helpModalOpen) return null;

  const tabs = [
    { Icon: Play, title: t('help.tabPortalTitle'), desc: t('help.tabPortalDesc') },
    { Icon: Layers, title: t('help.tabLibraryTitle'), desc: t('help.tabLibraryDesc') },
    { Icon: LineChart, title: t('help.tabAnalyticsTitle'), desc: t('help.tabAnalyticsDesc') },
  ];

  const modes = [
    { Icon: PenTool, title: t('help.modeBlankTitle'), desc: t('help.modeBlankDesc') },
    { Icon: Puzzle, title: t('help.modeCompleteTitle'), desc: t('help.modeCompleteDesc') },
    { Icon: CheckCircle, title: t('help.modeQuizTitle'), desc: t('help.modeQuizDesc') },
    { Icon: Quote, title: t('help.modeSentenceQuizTitle'), desc: t('help.modeSentenceQuizDesc') },
  ];

  const exportItems = [
    { Icon: FileDown, color: 'indigo', title: t('help.exportPdfTitle'), desc: t('help.exportPdfDesc') },
    { Icon: Sheet, color: 'sky', title: t('help.exportCsvExportTitle'), desc: t('help.exportCsvExportDesc') },
    { Icon: FileUp, color: 'amber', title: t('help.exportCsvImportTitle'), desc: t('help.exportCsvImportDesc') },
    { Icon: HardDriveDownload, color: 'emerald', title: t('help.exportBackupTitle'), desc: t('help.exportBackupDesc') },
    { Icon: UploadCloud, color: 'violet', title: t('help.exportRestoreTitle'), desc: t('help.exportRestoreDesc') },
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
          <button onClick={closeHelpModal} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">{t('help.intro')}</p>

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600">{t('help.tabsHeading')}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
            {exportItems.map(({ Icon, color, title, desc }) => (
              <div key={title} className="p-3.5 rounded-2xl border border-slate-200 flex items-start space-x-3">
                <div className={`w-9 h-9 rounded-xl bg-${color}-100 text-${color}-600 flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-4.5 h-4.5" />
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
          <button onClick={closeHelpModal} className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-200 transition">
            {t('help.closeButton')}
          </button>
        </div>
      </div>
    </div>
  );
}
