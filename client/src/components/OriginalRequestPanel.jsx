import Highlighted from './Highlighted.jsx';
import Panel from './Panel.jsx';

// Sticky copy of the untouched client message. Tapping a quote in the brief
// highlights it here so the user can see the original wording.
export default function OriginalRequestPanel({ original, engine, activeQuote }) {
  return (
    <Panel
      id="original-request"
      title="ORIGINAL_REQUEST"
      className="self-start lg:sticky lg:top-3 lg:z-10 lg:col-span-5 xl:col-span-3"
    >
      <div className="max-h-40 overflow-y-auto p-4 xl:max-h-[75vh]">
        <p className="whitespace-pre-wrap break-words font-mono text-sm">
          <Highlighted text={original} quote={activeQuote} />
        </p>
        <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
          {engine === 'ai'
            ? 'Analysed with AI, quotes checked against the request.'
            : 'Analysed with built-in rules (English + basic Hinglish). Review before sending.'}
        </p>
        <p className="mt-2 font-mono text-[11px] text-neutral-600 dark:text-neutral-400">
          Tap a quote in the brief to highlight it here.
        </p>
      </div>
    </Panel>
  );
}
