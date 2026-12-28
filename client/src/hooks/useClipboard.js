import { useEffect, useRef, useState } from 'react';

// Copy text and expose which button was copied ("questions", "brief" or
// "failed") for two seconds so buttons can show "Copied ✓".
export function useClipboard(resetMs = 2000) {
  const [copied, setCopied] = useState('');
  const resetTimer = useRef(null);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  async function copy(label, value) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setCopied('failed');
    }

    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(''), resetMs);
  }

  return { copied, copy };
}
