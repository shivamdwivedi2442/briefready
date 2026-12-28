const FAQS = [
  {
    q: 'What is BriefReady?',
    a: 'BriefReady is a free, no-sign-in tool that turns a vague client message into an editable project brief. It extracts ten decision areas and shows what is confirmed, what is unclear and what is still missing before work starts.',
  },
  {
    q: 'How does BriefReady avoid making assumptions?',
    a: "AI only suggests and code verifies. Any confirmed detail must be an exact quote from the client's message, vague words such as modern or quickly are forced to unclear, missing areas are shown as To be confirmed, and anything not in the request becomes a client question.",
  },
  {
    q: 'Which decision areas does a BriefReady brief cover?',
    a: 'Project type, features, pages or screens, content, constraints, deadline, budget, design, responsibilities and definition of done.',
  },
  {
    q: 'Is my client request stored?',
    a: "No. There are no accounts, cookies or database. The request is processed in memory and drafts stay only in your browser's local storage until you clear them or start a new brief.",
  },
  {
    q: 'Does BriefReady work without AI or with Hinglish requests?',
    a: 'Yes. Without an AI key, built-in rules produce the draft offline, and the interface says which engine ran. Built-in rules understand English plus basic Hinglish keywords such as sundar and jaldi.',
  },
];

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mt-10 sm:mt-16">
      <div className="box p-4 sm:p-8">
        <h2 id="faq-title" className="text-xl font-bold tracking-tight sm:text-3xl">
          How BriefReady turns a vague ask into a clear brief
        </h2>
        <p className="mt-3 max-w-3xl">
          BriefReady is a free client brief generator for freelancers, agencies and developers. Paste one project
          request, check the ten decision areas, then copy or download the brief and the questions to ask next.
        </p>
        <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">
          {FAQS.map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-mono text-sm font-bold uppercase">{q}</h3>
              <p className="mt-2 text-sm">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
