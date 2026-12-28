import { BriefReadyTitle } from './BriefReadyTitle.jsx';

// Left side of the landing header: pixel logo, headline and promise.
export default function Hero() {
  return (
    <div>
      <div className="briefready-title mb-2">
        <BriefReadyTitle />
      </div>
      <h1 className="text-4xl font-bold leading-none tracking-tight sm:text-6xl lg:text-7xl">
        VAGUE ASK.
        <br />
        <span className="mt-2 inline-block max-w-full break-words bg-neutral-900 px-2 text-[#ff6a2b] shadow-[6px_6px_0_#ff6a2b] dark:bg-[#ff6a2b] dark:text-neutral-900 dark:shadow-[6px_6px_0_#f5f5f5] sm:px-3">
          CLEAR BRIEF<span className="cursor-blink">_</span>
        </span>
      </h1>
      <p className="mt-5 max-w-lg text-base sm:mt-6 sm:text-lg">
        Paste the client's message. See what is confirmed, what is unclear and what is still missing, before you start work.
      </p>
      <p className="mt-4 font-mono text-xs font-bold">
        ■ NO SIGN-IN &nbsp; ■ QUOTES FROM THE REQUEST &nbsp; ■ NOTHING ASSUMED
      </p>
    </div>
  );
}
