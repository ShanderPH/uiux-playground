"use client";

// MedLumen outline technique adapted from the supplied lumio.js prototype.
// The upstream beUI WaveReveal and its MIT notice remain in motion/wave-reveal.tsx.
import { type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";

/** One shared outline clips the incoming chat and paints its coloured crest. */
export function LumioWave({ children, revealed, sourceRef, colors, onRevealComplete }: {
  children: ReactNode;
  revealed: boolean;
  sourceRef: RefObject<HTMLElement | null>;
  colors: string[];
  onRevealComplete: () => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ colors, onRevealComplete });
  useLayoutEffect(() => { latest.current = { colors, onRevealComplete }; });

  useLayoutEffect(() => {
    if (!revealed) return;
    const box = stage.current, layer = content.current, surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!box || !layer || !surface) return;
    if (!ctx) {
      layer.style.clipPath = "none";
      surface.hidden = true;
      latest.current.onRevealComplete();
      return;
    }
    const rect = box.getBoundingClientRect();
    const trigger = sourceRef.current?.getBoundingClientRect();
    const x = trigger ? trigger.left + trigger.width / 2 - rect.left : rect.width / 2;
    const y = trigger ? trigger.top + trigger.height / 2 - rect.top : rect.height / 2;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    surface.width = Math.ceil(rect.width * ratio);
    surface.height = Math.ceil(rect.height * ratio);
    ctx.scale(ratio, ratio);
    const reach = Math.hypot(Math.max(x, rect.width - x) / 1.18, Math.max(y, rect.height - y)) + 65;
    const band = ctx.createLinearGradient(0, rect.height, rect.width, 0);
    const palette = latest.current.colors.filter(Boolean);
    palette.forEach((color, index) => band.addColorStop(index / Math.max(1, palette.length - 1), color));
    // Started by the first painted frame, so a stall before it cannot skip the wave.
    let start: number | undefined;
    let frame = 0;
    const paint = (now: number) => {
      start ??= now;
      const p = Math.min(1, (now - start) / 875);
      if (p === 1) {
        layer.style.clipPath = "none";
        surface.hidden = true;
        box.dataset.waveActive = "false";
        latest.current.onRevealComplete();
        return;
      }
      const eased = p < .12 ? p * .26 : .0312 + .9688 * (1 - (1 - (p - .12) / .88) ** 1.65);
      const radius = reach * eased;
      const outline: string[] = [];
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.beginPath();
      for (let j = 0; j < 96; j++) {
        const angle = j * Math.PI / 48;
        const r = radius + Math.min(1, radius / 85) * (7 * Math.sin(6 * angle + 8 * p) + 4 * Math.cos(9 * angle - 12 * p));
        const px = x + 1.18 * r * Math.cos(angle), py = y + r * Math.sin(angle);
        outline.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`);
        if (j) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.closePath();
      layer.style.clipPath = `polygon(${outline.join(",")})`;
      ctx.lineJoin = "round";
      ctx.strokeStyle = band;
      for (const [width, alpha] of [[84, .035], [48, .08], [24, .16], [10, .38], [3, .95]]) {
        ctx.lineWidth = width; ctx.globalAlpha = alpha; ctx.stroke();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(paint);
    };
    surface.hidden = false;
    box.dataset.waveActive = "true";
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [revealed, sourceRef]);

  return <div ref={stage} className="lumio-stage lumio-outline-wave">
    <div ref={content} className="lumio-wave-content" style={{ clipPath: "polygon(0 0,0 0,0 0)" }}>{children}</div>
    <canvas ref={canvas} aria-hidden="true" className="lumio-wave-canvas" />
  </div>;
}
