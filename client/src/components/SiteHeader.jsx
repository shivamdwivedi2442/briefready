export default function SiteHeader({ dark, onToggleTheme, onNewBrief }) {
  return (
    <nav className="flex items-center justify-between border-b-[3px] border-neutral-900 bg-[#fff4c2] px-4 py-4 dark:border-neutral-100 dark:bg-neutral-900 dark:text-neutral-100 sm:px-10">
      <span className="text-xl font-bold">
        <span className="mr-2 border-2 border-neutral-900 bg-[#ff6a2b] px-1 font-mono text-neutral-900 dark:border-neutral-100">
          &lt;/&gt;
        </span>
        BriefReady
      </span>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="btn"
          aria-pressed={dark}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={onToggleTheme}
        >
          {dark ? '☀ Light' : '☾ Dark'}
        </button>
        <button type="button" className="btn btn-dark" onClick={onNewBrief}>
          New brief
        </button>
      </div>
    </nav>
  );
}
