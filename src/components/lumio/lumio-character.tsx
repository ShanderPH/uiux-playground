"use client";

import { motion, useInView, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { SPRING_MOUSE } from "@/lib/ease";

/** Original MedLumen SVG geometry; no pointer coordinates enter React state. */
export function LumioCharacter({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  const x = useSpring(0, SPRING_MOUSE);
  const y = useSpring(0, SPRING_MOUSE);
  const rotate = useSpring(0, SPRING_MOUSE);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    let frame = 0;
    let point: { x: number; y: number } | null = null;
    const reset = () => { cancelAnimationFrame(frame); frame = 0; x.jump(0); y.jump(0); rotate.jump(0); };
    const sync = () => { svg.dataset.paused = String(document.hidden || !visible || reduced !== false); if (document.hidden) reset(); };
    sync();
    if (!visible || reduced !== false) { reset(); return; }
    const move = (event: PointerEvent) => {
      if (document.hidden || event.pointerType === "touch") return;
      point = { x: event.clientX, y: event.clientY };
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!point) return;
        const bounds = svg.getBoundingClientRect();
        const dx = point.x - bounds.left - bounds.width * .497;
        const dy = point.y - bounds.top - bounds.height * .307;
        const length = Math.hypot(dx, dy, Math.min(76, bounds.width * .75));
        x.set(4.9 * dx / length); y.set(2.65 * dy / length); rotate.set(4.2 * dx / length);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", sync);
    return () => {
      reset(); svg.dataset.paused = "true";
      window.removeEventListener("pointermove", move); window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [visible, reduced, x, y, rotate]);

  return <svg ref={ref} aria-hidden="true" focusable="false" viewBox="0 0 101 101" className={`lumio-character ${className}`} data-paused="true">
    <motion.g style={{ rotate, transformOrigin: "50px 84px" }}>
      <g className="lumio-rays" fill="var(--lumio-gold)"><path d="M23 30L2 23V37Z"/><path d="M77 30L98 23V37Z"/></g>
      <g stroke="var(--lumio-outline)" strokeLinejoin="round" strokeLinecap="round">
        <path fill="var(--lumio-cream)" strokeWidth="3" d="M33 43H67L79 88Q50 92 21 88Z"/>
        <path stroke="none" fillRule="evenodd" fill="var(--lumio-stripe)" d="M27 66L69 50L72 62L23 80Z"/>
        <path fill="var(--lumio-gold)" strokeWidth="2.4" d="M29 20H71V42H29Z"/>
        <path stroke="none" fillRule="evenodd" fill="var(--lumio-shade)" d="M31 22H34V41H31ZM66 22H69V41H66Z"/>
        <circle cx="50" cy="5" r="4" strokeWidth="2" fill="var(--lumio-gold)"/>
        <path fill="var(--lumio-gold)" strokeWidth="2.5" d="M24 21Q28 10 50 7Q72 10 76 21Q50 19 24 21Z"/>
      </g>
      <motion.g style={{ x, y }}><g className="lumio-eyes" fill="var(--lumio-outline)"><rect x="40" y="26" width="5.2" height="10" rx="2.6"/><rect x="55" y="26" width="5.2" height="10" rx="2.6"/></g></motion.g>
      <path fill="var(--lumio-stripe)" stroke="var(--lumio-outline)" strokeWidth="2.4" strokeLinejoin="round" d="M26 40H74V48H26Z"/>
      <path fill="none" stroke="var(--lumio-cream)" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" d="M26 40V48M37 41V48M50 41V48M63 41V48M74 40V48M24 40H76M24 48H76"/>
    </motion.g>
    <path fill="none" stroke="var(--lumio-gold)" strokeWidth="3" strokeLinecap="round" d="M27 94H73M40 99H60"/>
  </svg>;
}

export function LumioPortrait({ className = "" }: { className?: string }) {
  return <span className={`lumio-portrait ${className}`}><LumioCharacter /></span>;
}
