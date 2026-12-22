import { useApp } from '../../context/AppContext';
import GrammarLessonView from './GrammarLessonView';
import GrammarSession from './GrammarSession';
import GrammarSettings from './GrammarSettings';
import GrammarSummary from './GrammarSummary';
import GrammarTopicMenu from './GrammarTopicMenu';
import GrammarTopicsGrid from './GrammarTopicsGrid';

export default function GrammarTab() {
  const { grammar } = useApp();

  return (
    <div className="space-y-6">
      {grammar.view === 'topics' && <GrammarTopicsGrid />}
      {grammar.view === 'topic_menu' && <GrammarTopicMenu />}
      {grammar.view === 'lesson' && <GrammarLessonView />}
      {grammar.view === 'settings' && <GrammarSettings />}
      {grammar.view === 'session' && <GrammarSession />}
      {grammar.view === 'summary' && <GrammarSummary />}
    </div>
  );
}
