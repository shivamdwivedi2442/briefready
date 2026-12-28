// Shows the original request with one exact quote highlighted.
// The quote is only wrapped when it really exists in the text.
export default function Highlighted({ text, quote }) {
  if (!quote || !text.includes(quote)) return text;

  const parts = text.split(quote);
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 && (
        <mark className="bg-[#ffd23f] px-0.5 text-neutral-900">{quote}</mark>
      )}
    </span>
  ));
}
