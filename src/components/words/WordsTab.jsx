import { useApp } from '../../context/AppContext';
import { FOCUS_SET_ID } from '../../lib/filterWords';
import SetsGrid from './SetsGrid';
import WordsTable from './WordsTable';
import FocusListPage from '../stats/FocusListPage';

export default function WordsTab() {
  const { activeSetId, backToSetsGrid, t } = useApp();
  if (activeSetId === null) return <SetsGrid />;
  if (activeSetId === FOCUS_SET_ID) {
    return <FocusListPage onBack={backToSetsGrid} backTitle={t('words.backToSets')} />;
  }
  return <WordsTable />;
}
