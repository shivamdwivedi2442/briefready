import { STATUS_ICONS, STATUS_ORDER, STATUS_STYLE } from '../constants/ui.js';

// Four counter cards (confirmed / unclear / missing / questions) and the
// clarity progress bar shown right above the main panels.
export default function BriefSummary({ points, questionCount, clarity, settledFields, totalFields }) {
  const cards = [
    ...STATUS_ORDER.map((status) => ({
      name: status,
      count: points.filter((point) => point.status === status).length,
      color: STATUS_STYLE[status],
    })),
    { name: 'questions', count: questionCount, color: 'bg-white' },
  ];

  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-5 md:grid-cols-4">
      {cards.map(({ name, count, color }, index) => (
        <div
          key={name}
          className={`box px-3 py-3 text-neutral-900 sm:px-4 ${color}`}
          style={{ animationDelay: `${index * 80}ms` }}
        >
          <b className="block text-3xl sm:text-4xl">{String(count).padStart(2, '0')}</b>
          <span className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase">
            {name}
            {STATUS_ICONS[name] && (
              <img src={STATUS_ICONS[name]} alt="" aria-hidden="true" className="h-5 w-5 shrink-0" />
            )}
          </span>
        </div>
      ))}

      <div className="box col-span-2 px-3 py-3 sm:px-4 md:col-span-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase">
          <span>Brief clarity</span>
          <span>
            {clarity}% · {settledFields}/{totalFields} fields confirmed
          </span>
        </div>
        <div
          className="mt-2 h-4 w-full border-2 border-neutral-900 bg-[#fff4c2] dark:border-neutral-100 dark:bg-neutral-800"
          role="progressbar"
          aria-label="Brief clarity"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clarity}
        >
          <div className="h-full bg-[#ff6a2b] transition-[width] duration-300" style={{ width: `${clarity}%` }} />
        </div>
      </div>
    </div>
  );
}
