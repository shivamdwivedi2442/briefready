export default function SiteHeader({ dark, onToggleTheme, onNewBrief }) {
  return (
    <nav aria-label="Primary" className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-neutral-900 bg-[#fff4c2] px-3 py-3 dark:border-neutral-100 dark:bg-neutral-900 dark:text-neutral-100 sm:px-10 sm:py-4">
      <a href="/" aria-label="BriefReady home" className="flex items-center text-lg font-bold sm:text-xl">
        <span className="mr-2 border-2 border-neutral-900 bg-[#ff6a2b] px-1 font-mono text-neutral-900 dark:border-neutral-100">
          &lt;/&gt;
        </span>
        BriefReady
      </a>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <button
          type="button"
          name="theme-toggle"
          className="btn"
          aria-pressed={dark}
          aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={onToggleTheme}
        >
          {dark ? '☀ Light' : '☾ Dark'}
        </button>
        <button type="button" name="new-brief" aria-label="Start a new brief" className="btn btn-dark" onClick={onNewBrief}>
          New brief
        </button>
      </div>
    </nav>
  );
}
