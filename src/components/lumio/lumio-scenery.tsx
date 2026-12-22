/** Deterministic scenery from the supplied offline HTML, expressed as React SVG. */
function random(seed: number) {
  return () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
}
// Math.pow can differ by an ulp between Node and Chromium. Stable serialized
// precision keeps SSR attributes identical without changing the visible scene.
const fixed = (value: number) => value.toFixed(3);
export function LumioStars() {
  const noise = random(133);
  const marks = Array.from({ length: 150 }, (_, index) => {
    const x = 1400 * noise(), y = 600 * noise();
    if (x < 708 && y > 155 && y < 507) return null;
    const size = .4 + 1.1 * noise();
    return <g key={index} transform={`translate(${fixed(x)} ${fixed(y)})`} fill="var(--ml-polarity-wash)" opacity={fixed(.22 + .6 * noise())}>{index % 15 ? <circle r={fixed(size)}/> : <path d="M0 -6Q.3 -.3 4 0Q.3 .3 0 6Q-.3 .3 -4 0Q-.3 -.3 0 -6"/>}</g>;
  });
  return <svg className="lumio-stars" viewBox="0 0 1400 600" preserveAspectRatio="none">{marks}</svg>;
}

function Ripples({ mobile }: { mobile: boolean }) {
  const noise = random(15);
  return <g className={mobile ? "lumio-ripples-mobile" : "lumio-ripples-desktop"}>{Array.from({ length: 9 }, (_, row) => <g key={row} className="lumio-ripple" style={{ animationDelay: `${-row * .72}s` }} strokeLinecap="round">{Array.from({ length: 60 }, (_, index) => {
    const y = noise() ** 1.55, hot = index < 13;
    const x = hot ? (mobile ? 700 : 1022) + (noise() - .5) * (180 + 340 * y) * (mobile ? 1.8 : 1) : noise() * 1400;
    const opacity = hot ? .76 * (1 - y) ** 2 : noise() * .5 * (1 - y);
    const size = (noise() * 45 + 1) * (mobile ? 2.1 : 1);
    return <path key={index} d={`M${fixed(x - size / 2)} ${fixed(y * 310 + 3)}l${fixed(size)} ${fixed((noise() - .5) * 1.8)}`} stroke={hot ? "var(--ml-scene-reflection)" : "var(--ml-scene-glint)"} opacity={fixed(opacity)} strokeWidth={hot ? 1.8 : 1.2}/>;
  })}</g>)}</g>;
}

export function LumioWater() {
  return <div className="lumio-water" aria-hidden="true"><svg viewBox="0 0 1400 310" preserveAspectRatio="none"><Ripples mobile={false}/><Ripples mobile/></svg></div>;
}
