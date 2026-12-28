import { useEffect, useState } from 'react';
import { getBrief } from '../api.js';
import { STORAGE_KEYS } from '../constants/ui.js';
import { buildChecklist, buildQuestions, calculateClarity } from '../lib/briefModel.js';
import { readJson, writeJson } from '../lib/storage.js';

// Shape of a saved/generated brief:
// { original, points, engine, edits, hidden, extra }
// - points:  { id, field, status, quote, value }
// - edits:   { [pointId]: custom question text }
// - hidden:  [pointId] confirmed points removed from the checklist
// - extra:   free-text checklist lines
export function useBrief() {
  const [draft] = useState(() => readJson(STORAGE_KEYS.draft));
  const [text, setText] = useState(draft?.text ?? '');
  const [brief, setBrief] = useState(draft?.brief ?? null);
  const [busy, setBusy] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [activeQuote, setActiveQuote] = useState('');

  // Auto-save the draft in this browser only.
  useEffect(() => {
    writeJson(STORAGE_KEYS.draft, { text, brief });
  }, [text, brief]);

  async function generate() {
    setBusy(true);
    setShowAll(false);
    setActiveQuote('');
    const original = text.trim();
    try {
      const { points, engine } = await getBrief(original);
      setBrief({ original, points, engine, edits: {}, hidden: [], extra: '' });
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setText('');
    setBrief(null);
    setActiveQuote('');
    setShowAll(false);
  }

  function update(patch) {
    setBrief((current) => (current ? { ...current, ...patch } : current));
  }

  function setPoint(id, patch) {
    setBrief((current) => {
      if (!current) return current;
      return {
        ...current,
        points: current.points.map((point) => (point.id === id ? { ...point, ...patch } : point)),
      };
    });
  }

  function editQuestion(id, value) {
    update({ edits: { ...(brief?.edits ?? {}), [id]: value } });
  }

  function hideChecklistItem(id) {
    update({ hidden: [...(brief?.hidden ?? []), id] });
  }

  function setExtra(value) {
    update({ extra: value });
  }

  function highlightQuote(quote) {
    setActiveQuote((current) => (current === quote ? '' : quote));
    document.getElementById('original-request')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Derived values. These are safe before the first brief is generated.
  const points = brief?.points ?? [];
  const allQuestions = buildQuestions(points, brief?.edits ?? {});
  const questions = showAll ? allQuestions : allQuestions.slice(0, 5);
  const checklist = brief ? buildChecklist(points, brief.hidden ?? [], brief.extra ?? '') : [];
  const { clarity, settledFields, totalFields } = calculateClarity(points);

  return {
    text, setText,
    brief, busy,
    showAll, setShowAll,
    activeQuote,
    points, allQuestions, questions, checklist,
    clarity, settledFields, totalFields,
    generate, reset,
    setPoint, editQuestion, hideChecklistItem, setExtra, highlightQuote,
  };
}
