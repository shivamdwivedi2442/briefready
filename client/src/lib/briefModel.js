// Pure functions that turn a saved brief into what the screens show.
// Keeping them outside React makes the rules easy to read and test.

import { FIELDS, byPriority, isSettled, questionFor } from '../analyze.js';

// Open points become the questions shown in the "Ask the client" panel.
export function buildQuestions(points, edits = {}) {
  return points
    .filter((point) => !isSettled(point))
    .sort(byPriority)
    .map((point) => ({ id: point.id, text: edits[point.id] ?? questionFor(point) }));
}

// The checklist contains confirmed points (not hidden by the user) plus any
// extra lines typed by the user.
export function buildChecklist(points, hidden = [], extra = '') {
  const confirmed = points
    .filter((point) => isSettled(point) && !hidden.includes(point.id))
    .map((point) => ({ id: point.id, text: point.value, generated: true }));

  const custom = (extra ?? '')
    .split('\n')
    .filter((line) => line.trim())
    .map((line, index) => ({ id: `extra-${index}`, text: line.trim(), generated: false }));

  return [...confirmed, ...custom];
}

// Clarity = percentage of the 10 decision areas where every point is confirmed.
export function calculateClarity(points) {
  const settledFields = FIELDS.filter((field) => {
    const inField = points.filter((point) => point.field === field.key);
    return inField.length > 0 && inField.every(isSettled);
  }).length;

  return {
    settledFields,
    totalFields: FIELDS.length,
    clarity: Math.round((settledFields / FIELDS.length) * 100),
  };
}
