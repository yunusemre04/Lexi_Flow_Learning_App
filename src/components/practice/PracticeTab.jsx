import { useApp } from '../../context/AppContext';
import PracticeLobby from './PracticeLobby';
import PracticeSession from './PracticeSession';
import PracticeSummary from './PracticeSummary';

export default function PracticeTab() {
  const { practice } = useApp();
  return (
    <section className="space-y-6">
      {practice.view === 'lobby' && <PracticeLobby />}
      {practice.view === 'session' && <PracticeSession />}
      {practice.view === 'summary' && <PracticeSummary />}
    </section>
  );
}
