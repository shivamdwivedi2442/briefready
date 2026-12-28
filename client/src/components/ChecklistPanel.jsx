import { TBC } from '../analyze.js';
import Panel from './Panel.jsx';

// CHECKLIST panel: confirmed points only, plus free-text extra items.
export default function ChecklistPanel({ checklist, extra, onExtraChange, onRemoveItem }) {
  return (
    <Panel title="CHECKLIST" meta="confirmed only">
      <div className="p-4">
        <ul className="space-y-2 text-sm">
          {checklist.length === 0 && <li>{TBC}</li>}
          {checklist.map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-2">
              <span className="min-w-0 break-words">☐ {item.text}</span>
              {item.generated && (
                <button
                  type="button"
                  name={`remove-checklist-${item.id}`}
                  aria-label={`Remove checklist item: ${item.text}`}
                  className="shrink-0 cursor-pointer font-mono text-xs underline hover:text-[#ff6a2b]"
                  onClick={() => onRemoveItem(item.id)}
                >
                  remove
                </button>
              )}
            </li>
          ))}
        </ul>
        <textarea
          name="checklist-extra"
          aria-label="Add your own checklist items"
          rows={2}
          className="field mt-4"
          placeholder="Add your own items, one per line"
          value={extra}
          onChange={(event) => onExtraChange(event.target.value)}
        />
      </div>
    </Panel>
  );
}
