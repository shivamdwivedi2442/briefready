import { CHUNKY_LETTERS } from '../constants/pixelLetters.js';

const WORD = 'BRIEFREADY';
const SHADOW_COLOR = '#22e066';
const INK_COLOR = '#111827';

// Draw one pixel letter. Each character cell is a 1x1 SVG rect; the green copy
// shifted by one cell creates the pixel-art drop shadow.
function PixelLetter({ char, index }) {
  const rows = CHUNKY_LETTERS[char] ?? [];

  return (
    <svg
      viewBox={`0 0 ${(rows[0]?.length ?? 8) + 1} 12`}
      shapeRendering="crispEdges"
      style={{
        animation: 'pixelPopUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        animationDelay: `${index * 45}ms`,
      }}
      className="h-9 w-auto opacity-0 transition-transform duration-150 hover:-translate-y-2 sm:h-12 lg:h-14"
    >
      {[SHADOW_COLOR, INK_COLOR].map((color, layer) => (
        <g key={color}>
          {rows.map((row, y) =>
            [...row].map((bit, x) =>
              bit === '1' ? (
                <rect
                  key={`${x}-${y}`}
                  x={x + (layer === 0 ? 1 : 0)}
                  y={y + (layer === 0 ? 1 : 0)}
                  width="1"
                  height="1"
                  fill={color}
                />
              ) : null,
            ),
          )}
        </g>
      ))}
    </svg>
  );
}

export function BriefReadyTitle() {
  return (
    <div className="inline-flex flex-col items-start py-2 select-none">
      <style>{`
        @keyframes pixelPopUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0px); }
        }
      `}</style>
      <div className="overflow-hidden py-1" role="img" aria-label="BriefReady">
        <span id="nameBig" aria-hidden="true" className="inline-flex flex-wrap items-center gap-1 sm:gap-2">
          {[...WORD].map((char, index) => (
            <PixelLetter key={`${char}-${index}`} char={char} index={index} />
          ))}
        </span>
      </div>
    </div>
  );
}
