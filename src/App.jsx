import { useApp } from './context/AppContext';
import Header from './components/layout/Header';
import PracticeTab from './components/practice/PracticeTab';
import WordsTab from './components/words/WordsTab';
import WordPacksTab from './components/packs/WordPacksTab';
import WordDetail from './components/words/WordDetail';
import StatsTab from './components/stats/StatsTab';
import LoadingScreen from './components/common/LoadingScreen';
import ToastContainer from './components/common/ToastContainer';
import WordModal from './components/modals/WordModal';
import DeleteModal from './components/modals/DeleteModal';
import MoveCopyModal from './components/modals/MoveCopyModal';
import PdfExportModal from './components/modals/PdfExportModal';
import CsvSummaryModal from './components/modals/CsvSummaryModal';
import CsvExportModal from './components/modals/CsvExportModal';
import CsvImportModal from './components/modals/CsvImportModal';
import CsvPromptModal from './components/modals/CsvPromptModal';
import DriveConflictModal from './components/modals/DriveConflictModal';
import HelpModal from './components/modals/HelpModal';
import PrintableDocument from './components/print/PrintableDocument';

export default function App() {
  const { database, activeTab, detailWordId } = useApp();

  if (!database.ready) {
    return <LoadingScreen error={database.startupError} />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 no-print">
        {detailWordId != null ? (
          <WordDetail wordId={detailWordId} />
        ) : (
          <>
            {activeTab === 'practice' && <PracticeTab />}
            {activeTab === 'words' && <WordsTab />}
            {activeTab === 'packs' && <WordPacksTab />}
            {activeTab === 'stats' && <StatsTab />}
          </>
        )}
      </main>

      <ToastContainer />
      <WordModal />
      <DeleteModal />
      <MoveCopyModal />
      <PdfExportModal />
      <CsvSummaryModal />
      <CsvExportModal />
      <CsvImportModal />
      <CsvPromptModal />
      <DriveConflictModal />
      <HelpModal />
      <PrintableDocument />
    </div>
  );
}
