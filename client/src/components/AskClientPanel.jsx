import { briefText } from '../analyze.js';
import Panel from './Panel.jsx';

// ASK_THE_CLIENT panel: prioritised questions that can be edited, copied or
// downloaded together with the brief.
export default function AskClientPanel({
  points,
  checklist,
  questions,
  allQuestions,
  showAll,
  onToggleShowAll,
  onQuestionChange,
  copied,
  onCopy,
  onDownload,
}) {
  const questionNumber = (index) => String(index + 1).padStart(2, '0');
  const copyText = (list) => list.map((question, index) => `${index + 1}. ${question.text}`).join('\n');
  const fullBrief = () =>
    briefText(
      points,
      checklist.map((item) => item.text),
      questions.map((question) => question.text),
    );

  return (
    <Panel
      title="ASK_THE_CLIENT"
      meta={showAll ? 'all, by priority' : 'top 5 first'}
      className="!bg-neutral-900 text-white"
    >
      <div className="p-4">
        <ol className="space-y-3">
          {questions.length === 0 && <li className="text-sm">Everything is confirmed.</li>}
          {questions.map((question, index) => (
            <li key={question.id} className="flex gap-2">
              <span className="pt-2 font-mono text-sm font-bold text-[#ff6a2b]">
                {questionNumber(index)}
              </span>
              <textarea
                aria-label={`Question ${index + 1}`}
                rows={3}
                className="field"
                value={question.text}
                onChange={(event) => onQuestionChange(question.id, event.target.value)}
              />
            </li>
          ))}
        </ol>

        {allQuestions.length > 5 && (
          <button type="button" className="mt-3 cursor-pointer font-mono text-xs underline" onClick={onToggleShowAll}>
            {showAll ? 'Show top 5 only' : `Show ${allQuestions.length - 5} more`}
          </button>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-accent !bg-[#ff6a2b]"
            disabled={!questions.length}
            onClick={() => onCopy('questions', copyText(questions))}
          >
            {copied === 'questions' ? 'Copied ✓' : 'Copy questions'}
          </button>
          <button type="button" className="btn" onClick={() => onCopy('brief', fullBrief())}>
            {copied === 'brief' ? 'Copied ✓' : 'Copy brief'}
          </button>
          <button type="button" className="btn" onClick={() => onDownload(fullBrief())}>
            Download .txt
          </button>
        </div>

        {copied === 'failed' && (
          <p role="alert" className="mt-3 text-xs text-[#ffb4a8]">
            Copy was blocked by the browser. Select the text and copy it manually.
          </p>
        )}
        <span role="status" aria-live="polite" className="sr-only">
          {copied === 'questions'
            ? 'Questions copied to clipboard.'
            : copied === 'brief'
              ? 'Brief copied to clipboard.'
              : ''}
        </span>
      </div>
    </Panel>
  );
}
