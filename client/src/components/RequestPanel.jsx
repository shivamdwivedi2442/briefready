import { SAMPLES } from '../constants/ui.js';

const MAX_LENGTH = 5000;

// REQUEST.TXT panel: paste a client message, load a sample, create the brief.
export default function RequestPanel({ text, onChange, onGenerate, onSample, busy }) {
  const hasText = Boolean(text.trim());

  return (
    <section className="box">
      <div className="bar">
        <span>REQUEST.TXT</span>
        <span aria-hidden="true">□ □ ■</span>
      </div>
      <div className="p-4">
        <label htmlFor="request" className="mb-2 block font-bold">
          Client's request
        </label>
        <textarea
          id="request"
          rows={5}
          maxLength={MAX_LENGTH}
          className="field border-dashed font-mono"
          value={text}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste the message or email here..."
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-dark" disabled={!hasText || busy} onClick={onGenerate}>
            {busy ? 'Reading...' : 'Create brief →'}
          </button>
          {SAMPLES.map((sample, index) => (
            <button type="button" key={sample} className="btn" onClick={() => onSample(sample)}>
              Sample {index + 1}
            </button>
          ))}
        </div>
        <p className="mt-3 font-mono text-[11px]">
          {text.length}/{MAX_LENGTH} · Text is sent to Google Gemini for analysis. Do not paste passwords or private data
        </p>
      </div>
    </section>
  );
}
