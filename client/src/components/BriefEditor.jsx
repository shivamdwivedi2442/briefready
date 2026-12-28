import { FIELDS, TBC } from '../analyze.js';
import { FIELD_ICONS } from '../constants/ui.js';
import Panel from './Panel.jsx';
import StatusSelect from './StatusSelect.jsx';

// One point row: editable value, clickable quote, edited-by-you hint and the
// status dropdown.
function BriefPointRow({ field, point, activeQuote, onHighlightQuote, onSetPoint }) {
  function handleStatusChange(status) {
    // When a "To be confirmed" value becomes confirmed, start with an empty box.
    const value = status === 'confirmed' && point.value === TBC ? '' : point.value;
    onSetPoint(point.id, { status, value });
  }

  return (
    <div className="mt-2 grid min-w-0 gap-2 sm:grid-cols-[1fr_9rem] sm:gap-3">
      <div className="min-w-0">
        <input
          name={`brief-${point.id}-value`}
          aria-label={`${field.label} value`}
          className="field"
          value={point.value}
          placeholder="Write the agreed detail"
          onChange={(event) => onSetPoint(point.id, { value: event.target.value })}
        />
        {point.quote && (
          <button
            type="button"
            name={`highlight-quote-${point.id}`}
            aria-label={`Highlight quote "${point.quote}" in the original request`}
            onClick={() => onHighlightQuote(point.quote)}
            title="Highlight this quote in the original request"
            aria-pressed={activeQuote === point.quote}
            className={`mt-1 block cursor-pointer break-words text-left font-mono text-[11px] underline decoration-dotted underline-offset-2 ${
              activeQuote === point.quote
                ? 'font-bold text-neutral-900 dark:text-neutral-100'
                : 'text-neutral-600 dark:text-neutral-400'
            }`}
          >
            “{point.quote}”
          </button>
        )}
        {point.status === 'confirmed' && point.value !== point.quote && (
          <p className="mt-1 font-mono text-[11px] font-bold text-[#b34100] dark:text-[#ffb37a]">
            Edited by you, not the client's words
          </p>
        )}
      </div>
      <StatusSelect label={field.label} value={point.status} onChange={handleStatusChange} />
    </div>
  );
}

// EDITABLE_BRIEF panel: always shows all 10 decision areas in order.
export default function BriefEditor({ points, activeQuote, onHighlightQuote, onSetPoint }) {
  return (
    <Panel title="EDITABLE_BRIEF">
      {FIELDS.map((field) => (
        <div
          key={field.key}
          className="border-b-2 border-neutral-900 p-3 last:border-0 dark:border-neutral-100 sm:p-4"
        >
          <h3 className="flex items-center gap-1.5 text-sm font-bold">
            {FIELD_ICONS[field.key] && (
              <img src={FIELD_ICONS[field.key]} alt="" aria-hidden="true" className="h-5 w-5 shrink-0" />
            )}
            {field.label}
          </h3>
          {points
            .filter((point) => point.field === field.key)
            .map((point) => (
              <BriefPointRow
                key={point.id}
                field={field}
                point={point}
                activeQuote={activeQuote}
                onHighlightQuote={onHighlightQuote}
                onSetPoint={onSetPoint}
              />
            ))}
        </div>
      ))}
    </Panel>
  );
}
