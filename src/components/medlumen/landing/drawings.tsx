/**
 * Line-art drawings from MedLumen-Landing.html (compass, open book, tide and
 * sun), drawn with `currentColor`; solid fills use the card surface token.
 */
const range = (count: number) => Array.from({ length: count }, (_, index) => index);

export function CompassDrawing() {
  return (
    <svg viewBox="0 0 320 320" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" focusable="false">
      <g transform="translate(160 160) rotate(22)">
        <path d="M-157 0H157 M0 -157V157" strokeDasharray="3 3" />
        {[112, 115, 128, 134, 142].map((r) => (
          <circle key={r} r={r} />
        ))}
        {range(120).map((i) => (
          <path key={i} transform={`rotate(${i * 3})`} d={i % 5 ? "M0 -117v5" : "M0 -117v10"} />
        ))}
        <circle r="65" strokeDasharray="4 4" />
        {range(8).map((i) => (
          <g key={i} transform={`rotate(${i * 45}) scale(${i % 2 ? 0.68 : 1})`}>
            <path d="M0 -103L17 -17L0 0Z" fill="currentColor" />
            <path d="M0 -103L-17 -17L0 0Z" />
          </g>
        ))}
        <circle r="10" fill="var(--ml-sheet-bg)" />
        <circle r="6" fill="currentColor" />
      </g>
    </svg>
  );
}

function BookPage() {
  return (
    <>
      <path d="M0 92Q48 72 134 94V-54L122 -56V-69L113 -71V-85Q52 -106 0 -72Z" fill="var(--ml-sheet-bg)" strokeWidth="3" />
      {range(5).map((i) => (
        <path key={`e${i}`} d={`M0 88Q56 ${35 + i * 8} ${112 + i * 4} ${62 + i * 6}v-145`} />
      ))}
      {range(12).map((i) => (
        <path key={`l${i}`} d={`M14 ${-66 + i * 9}Q51 ${-84 + i * 9} ${i % 4 === 3 ? 76 : 94} ${-71 + i * 9}`} />
      ))}
    </>
  );
}

export function BookDrawing() {
  return (
    <svg viewBox="0 0 320 320" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" focusable="false">
      <g transform="translate(160 166) rotate(-17)">
        {range(48).map((i) => (
          <path key={i} transform={`rotate(${(i * 7.5).toFixed(1)})`} d={`M0 -118v-${[12, 20, 28][i % 3]}`} />
        ))}
        <g>
          <BookPage />
        </g>
        <g transform="scale(-1 1)">
          <BookPage />
        </g>
      </g>
    </svg>
  );
}

function Swell() {
  return (
    <>
      <path d="M-12 0Q52 64 152 14T395 0L410 150H-12Z" fill="var(--ml-sheet-bg)" strokeWidth="3" />
      {range(12).map((i) => (
        <path key={i} d={`M-12 ${i * 5}Q52 ${64 + i * 3} 152 ${14 + i * 5}T395 ${i * 5}`} />
      ))}
    </>
  );
}

export function TideDrawing() {
  const sun = [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78].map((dy) => {
    const half = Math.sqrt(Math.max(0, 84 * 84 - dy * dy));
    return { dy, x1: (170 - half).toFixed(1), x2: (170 + half).toFixed(1) };
  });
  return (
    <svg viewBox="0 0 320 320" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true" focusable="false">
      <circle cx="170" cy="121" r="84" strokeWidth="2" />
      <circle cx="170" cy="121" r="90" />
      {sun.map(({ dy, x1, x2 }) => (
        <path key={dy} d={`M${x1} ${121 + dy}H${x2}`} />
      ))}
      {[
        [0, 122],
        [-35, 159],
        [-70, 196],
      ].map(([x, y]) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <Swell />
        </g>
      ))}
    </svg>
  );
}
