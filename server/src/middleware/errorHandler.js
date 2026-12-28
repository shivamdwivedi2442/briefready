// Express recognises error middleware by its four parameters. Invalid JSON or
// an oversized body arrives here and gets a small JSON error instead of HTML.
export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  return res.status(error.status ?? 500).json({ error: 'Bad request.' });
}
