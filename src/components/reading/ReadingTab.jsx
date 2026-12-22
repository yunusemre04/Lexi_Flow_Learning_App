import { useApp } from '../../context/AppContext';
import ReadingExamBriefing from './ReadingExamBriefing';
import ReadingLessonView from './ReadingLessonView';
import ReadingLevelMenu from './ReadingLevelMenu';
import ReadingLevelsGrid from './ReadingLevelsGrid';
import ReadingSession from './ReadingSession';
import ReadingSummary from './ReadingSummary';

export default function ReadingTab() {
  const { reading } = useApp();

  return (
    <div className="space-y-6">
      {reading.view === 'levels' && <ReadingLevelsGrid />}
      {reading.view === 'level_menu' && <ReadingLevelMenu />}
      {reading.view === 'lesson' && <ReadingLessonView />}
      {reading.view === 'briefing' && <ReadingExamBriefing />}
      {reading.view === 'session' && <ReadingSession />}
      {reading.view === 'summary' && <ReadingSummary />}
    </div>
  );
}
