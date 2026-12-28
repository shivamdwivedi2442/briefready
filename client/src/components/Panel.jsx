// Shared brutalist panel: thick border, hard shadow, yellow title bar.
// Pass meta="□ □ ■" (default) for decoration, or real text on the right.
export default function Panel({ id, title, meta = '□ □ ■', className = '', children }) {
  const isDecoration = meta === '□ □ ■';

  return (
    <section id={id} className={`box ${className}`}>
      <div className="bar">
        <h2>{title}</h2>
        <span aria-hidden={isDecoration ? 'true' : undefined}>{meta}</span>
      </div>
      {children}
    </section>
  );
}
