/**
 * Eight concentric rings, rotating arcs and two slow waves from
 * `sign in prototipo.html`, rebuilt with MedLumen tokens. Decorative only.
 */
const radii = [300, 372, 452, 542, 644, 758, 884, 1000];

export function LoginRings() {
  return (
    <svg className="ml-rings" viewBox="0 0 2000 2000" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ml-ring-arc" gradientUnits="userSpaceOnUse" x1="300" y1="300" x2="1700" y2="1700">
          <stop style={{ stopColor: "var(--ml-ring-a)" }} />
          <stop offset=".55" style={{ stopColor: "var(--ml-ring-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--ml-ring-c)" }} />
        </linearGradient>
      </defs>
      <circle className="ml-ring-wave" cx="1000" cy="1000" r="300" />
      <circle className="ml-ring-wave ml-ring-wave-b" cx="1000" cy="1000" r="300" />
      {radii.map((radius, index) => {
        const length = 9 + (index % 3) * 5;
        return (
          <g key={radius}>
            <circle
              className="ml-ring-base"
              cx="1000"
              cy="1000"
              r={radius}
              style={{ opacity: (0.75 - (index * 0.5) / 7).toFixed(3) }}
            />
            <circle
              className={index % 2 ? "ml-ring-arc ml-ring-arc-reverse" : "ml-ring-arc"}
              cx="1000"
              cy="1000"
              r={radius}
              pathLength={100}
              strokeDasharray={`${length} ${100 - length}`}
              style={{ animationDuration: `${38 + index * 12}s`, animationDelay: `${-index * 7.3}s` }}
            />
          </g>
        );
      })}
    </svg>
  );
}
