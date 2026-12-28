import { useEffect, useRef, useState } from 'react';
import { STATUS_ICONS, STATUS_ORDER, STATUS_STYLE } from '../constants/ui.js';

// Native <select>/<option> cannot show an SVG next to the option text, so the
// status word and its icon live in this small accessible listbox.
export default function StatusSelect({ label, value, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Close the menu when the user clicks anywhere outside it.
  useEffect(() => {
    if (!open) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener('mousedown', closeOnOutsideClick);
    return () => document.removeEventListener('mousedown', closeOnOutsideClick);
  }, [open]);

  function handleKeyDown(event) {
    if (event.key === 'Escape') setOpen(false);
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault();
      setOpen(true);
    }
  }

  function pick(status) {
    onChange(status);
    setOpen(false);
  }

  return (
    <div ref={wrapperRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        type="button"
        name={`status-${label.toLowerCase().replace(/\s+/g, '-')}`}
        aria-label={`${label} status: ${value}. Change status`}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 border-2 border-neutral-900 px-2 font-mono text-xs font-bold uppercase text-neutral-900 shadow-[3px_3px_0_#111] dark:border-neutral-100 dark:shadow-[3px_3px_0_#ff6a2b] ${STATUS_STYLE[value]}`}
        onClick={() => setOpen(!open)}
      >
        <span className="flex items-center gap-1.5">
          {value}
          <img src={STATUS_ICONS[value]} alt="" aria-hidden="true" className="h-5 w-5 shrink-0" />
        </span>
        <span aria-hidden="true">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={`${label} status`}
          className="absolute left-0 top-full z-30 mt-1 w-full border-2 border-neutral-900 bg-white shadow-[3px_3px_0_#111] dark:border-neutral-100"
        >
          {STATUS_ORDER.map((status) => (
            <li key={status}>
              <button
                type="button"
                name={`status-option-${status}`}
                role="option"
                aria-label={`Set ${label} status to ${status}`}
                aria-selected={status === value}
                onClick={() => pick(status)}
                className={`flex h-10 w-full cursor-pointer items-center gap-1.5 px-2 text-left font-mono text-xs font-bold uppercase text-neutral-900 hover:brightness-95 ${STATUS_STYLE[status]}`}
              >
                {status}
                <img src={STATUS_ICONS[status]} alt="" aria-hidden="true" className="h-5 w-5 shrink-0" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
