import { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { escapeRegExp, normalizeLevel } from '../../lib/levels';

function highlightWord(sentence, word) {
  const regex = new RegExp(`(${escapeRegExp(word)})`, 'gi');
  const parts = sentence.split(regex);
  return parts.map((part, i) =>
    regex.test(part) && part.toLowerCase() === word.toLowerCase() ? (
      <strong key={i} style={{ color: '#1e1b4b' }}>{part}</strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function PrintableDocument() {
  const { printJob, clearPrintJob, t } = useApp();
  const printedRef = useRef(null);

  useEffect(() => {
    if (!printJob || printJob.requestedAt === printedRef.current) return;
    printedRef.current = printJob.requestedAt;
    const timer = setTimeout(() => {
      window.print();
    }, 150);
    return () => clearTimeout(timer);
  }, [printJob]);

  useEffect(() => {
    function onAfterPrint() {
      clearPrintJob();
    }
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, [clearPrintJob]);

  if (!printJob) return <div id="pdf-printable-document" className="hidden" />;

  const { words, levelFilter, examplesMode } = printJob;
  const levelLabel = levelFilter === 'all' ? t('pdfModal.levelAll') : `${t('detail.levelSuffix')} ${levelFilter}`;
  const currentDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const showExamples = examplesMode !== 'none';
  let maxExamplesCount = 3;
  if (examplesMode === '1') maxExamplesCount = 1;
  else if (examplesMode === '2') maxExamplesCount = 2;

  return (
    <div id="pdf-printable-document" className="hidden">
      <div style={{ fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif", color: '#0f172a', padding: '5px 0' }}>
        <div style={{ borderBottom: '2px solid #4f46e5', paddingBottom: 12, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: '20pt', fontWeight: 800, color: '#1e1b4b', margin: 0, lineHeight: 1.1 }}>LexiFlow — {t('nav.library')}</h1>
            <p style={{ fontSize: '8.5pt', color: '#64748b', margin: '4px 0 0 0' }}>
              Study Guide &bull; {levelLabel} &bull; {showExamples ? `${examplesMode === 'all' ? 'All' : maxExamplesCount} Examples Included` : 'Words & Meanings (Compact)'}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ display: 'inline-block', padding: '4px 10px', backgroundColor: '#eef2ff', color: '#4338ca', borderRadius: 6, fontWeight: 700, fontSize: '8.5pt' }}>
              {t('stats.totalWordsTitle')}: {words.length}
            </span>
            <p style={{ fontSize: '8pt', color: '#94a3b8', margin: '4px 0 0 0' }}>{currentDate}</p>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '9pt', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #cbd5e1', fontSize: '8pt', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#475569' }}>
              <th style={{ padding: '7px 8px', width: showExamples ? '5%' : '6%', textAlign: 'center' }}>#</th>
              <th style={{ padding: '7px 10px', width: showExamples ? '22%' : '44%' }}>{t('words.thEnglish')}</th>
              <th style={{ padding: '7px 10px', width: showExamples ? '22%' : '40%' }}>{t('words.thTurkish')}</th>
              <th style={{ padding: '7px 8px', width: showExamples ? '8%' : '10%', textAlign: 'center' }}>{t('words.thLevel')}</th>
              {showExamples && <th style={{ padding: '7px 10px', width: '43%' }}>{t('detail.examplesHeading')}</th>}
            </tr>
          </thead>
          <tbody>
            {words.map((w, index) => {
              const rawExamples = [w.example1, w.example2, w.example3].filter((ex) => ex && ex.trim().length > 0);
              const examples = rawExamples.slice(0, maxExamplesCount);
              const lvl = normalizeLevel(w.word_level);

              return (
                <tr
                  key={w.id}
                  className="print-page-break-inside-avoid"
                  style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: index % 2 === 1 ? '#fafbfc' : undefined }}
                >
                  <td style={{ padding: '8px 6px', textAlign: 'center', color: '#94a3b8', fontSize: '8pt', verticalAlign: 'top' }}>{index + 1}</td>
                  <td style={{ padding: '8px 10px', fontWeight: 700, color: '#0f172a', fontSize: '9.5pt', verticalAlign: 'top' }}>{w.english}</td>
                  <td style={{ padding: '8px 10px', color: '#334155', fontWeight: 500, verticalAlign: 'top' }}>{w.turkish}</td>
                  <td style={{ padding: '8px 6px', textAlign: 'center', verticalAlign: 'top' }}>
                    <span style={{ display: 'inline-block', padding: '2px 6px', borderRadius: 4, fontFamily: 'monospace', fontWeight: 800, fontSize: '8pt', border: '1px solid #cbd5e1', backgroundColor: '#f1f5f9', color: '#1e293b' }}>
                      {lvl}
                    </span>
                  </td>
                  {showExamples && (
                    <td style={{ padding: '8px 10px', color: '#334155', verticalAlign: 'top' }}>
                      {examples.length === 0 ? (
                        <span style={{ color: '#94a3b8', fontStyle: 'italic', fontSize: '8pt' }}>{t('detail.noExamples')}</span>
                      ) : (
                        <ol style={{ margin: 0, paddingLeft: 15, lineHeight: 1.4, fontSize: '8.5pt' }}>
                          {examples.map((ex, i) => (
                            <li key={i} style={{ marginBottom: 2 }}>{highlightWord(ex, w.english)}</li>
                          ))}
                        </ol>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>

        <div style={{ marginTop: 20, paddingTop: 8, borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', fontSize: '7.5pt', color: '#94a3b8' }}>
          <span>LexiFlow &bull; Vocabulary Mastery Studio</span>
          <span>Generated from personal learning collection</span>
        </div>
      </div>
    </div>
  );
}
