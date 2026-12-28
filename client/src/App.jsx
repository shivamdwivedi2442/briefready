import AskClientPanel from './components/AskClientPanel.jsx';
import BriefEditor from './components/BriefEditor.jsx';
import BriefSummary from './components/BriefSummary.jsx';
import ChecklistPanel from './components/ChecklistPanel.jsx';
import Effects from './components/Effects.jsx';
import Hero from './components/Hero.jsx';
import OriginalRequestPanel from './components/OriginalRequestPanel.jsx';
import RequestPanel from './components/RequestPanel.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { useBrief } from './hooks/useBrief.js';
import { useClipboard } from './hooks/useClipboard.js';
import { useTheme } from './hooks/useTheme.js';
import { downloadText } from './lib/download.js';

export default function App() {
  const [dark, setDark] = useTheme();
  const { copied, copy } = useClipboard();
  const {
    text, setText,
    brief, busy,
    showAll, setShowAll,
    activeQuote,
    points, allQuestions, questions, checklist,
    clarity, settledFields, totalFields,
    generate, reset,
    setPoint, editQuestion, hideChecklistItem, setExtra, highlightQuote,
  } = useBrief();

  return (
    <>
      <Effects />

      <SiteHeader dark={dark} onToggleTheme={() => setDark(!dark)} onNewBrief={reset} />

      <div className="mx-auto max-w-7xl px-4 py-10">
        <header className="grid items-center gap-10 lg:grid-cols-2">
          <Hero />
          <RequestPanel
            text={text}
            onChange={setText}
            onGenerate={generate}
            onSample={setText}
            busy={busy}
          />
        </header>

        {brief && (
          <main className="mt-12">
            <BriefSummary
              points={points}
              questionCount={allQuestions.length}
              clarity={clarity}
              settledFields={settledFields}
              totalFields={totalFields}
            />

            <div className="grid items-start gap-8 lg:grid-cols-5 xl:grid-cols-12">
              <OriginalRequestPanel
                original={brief.original}
                engine={brief.engine}
                activeQuote={activeQuote}
              />

              <div className="space-y-8 lg:col-span-3 xl:col-span-5">
                <BriefEditor
                  points={points}
                  activeQuote={activeQuote}
                  onHighlightQuote={highlightQuote}
                  onSetPoint={setPoint}
                />
              </div>

              <div className="space-y-8 lg:col-span-2 xl:col-span-4">
                <ChecklistPanel
                  checklist={checklist}
                  extra={brief.extra ?? ''}
                  onExtraChange={setExtra}
                  onRemoveItem={hideChecklistItem}
                />
                <AskClientPanel
                  points={points}
                  checklist={checklist}
                  questions={questions}
                  allQuestions={allQuestions}
                  showAll={showAll}
                  onToggleShowAll={() => setShowAll(!showAll)}
                  onQuestionChange={editQuestion}
                  copied={copied}
                  onCopy={copy}
                  onDownload={(content) => downloadText('briefready-brief.txt', content)}
                />
              </div>
            </div>
          </main>
        )}
      </div>

      <SiteFooter />
    </>
  );
}
