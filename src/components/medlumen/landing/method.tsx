"use client";

import { BookOpen, Compass, ScanLine, Waves } from "lucide-react";
import { motion, type MotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "../shared/use-media-query";
import { BookDrawing, CompassDrawing, TideDrawing } from "./drawings";
import { Reveal } from "./reveal";
import { useScrollToSection } from "./scroll";

/** Pinned only on large, tall screens with motion allowed (spec §2). */
export const PIN_QUERY = "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)";

const steps = ["Direcione", "Pratique", "Revise"] as const;
const stops = [0, 0.5, 0.98];

const sheets: { tone: string; kicker: string; icon: ReactNode; title: string; body: string; drawing: ReactNode }[] = [
  {
    tone: "ml-sheet-lume",
    kicker: "Feixe",
    icon: <ScanLine aria-hidden="true" className="size-5" />,
    title: "Conheça sua banca",
    body: "Veja quais temas aparecem com mais frequência nas provas anteriores da instituição que você escolheu.",
    drawing: <CompassDrawing />,
  },
  {
    tone: "ml-sheet-tide",
    kicker: "Questões",
    icon: <BookOpen aria-hidden="true" className="size-5" />,
    title: "Treine por tema",
    body: "Monte um bloco de questões por área ou subtema. Confira o gabarito e identifique onde seu raciocínio falhou.",
    drawing: <BookDrawing />,
  },
  {
    tone: "ml-sheet-correct",
    kicker: "Maré",
    icon: <Waves aria-hidden="true" className="size-5" />,
    title: "Revisite seus erros",
    body: "A Maré reúne os cartões que você precisa rever hoje. O intervalo até a próxima revisão muda conforme suas respostas.",
    drawing: <TideDrawing />,
  },
];

function useSheetMotion(progress: MotionValue<number>) {
  const one = {
    y: useTransform(progress, [0, 0.33, 0.66, 1], ["0%", "0%", "-2.5%", "-5%"]),
    x: "0%",
    rotate: -1.5,
    scale: useTransform(progress, [0, 0.33, 0.66, 1], [1, 1, 0.955, 0.91]),
    opacity: useTransform(progress, [0, 0.33, 0.66], [1, 1, 0.92]),
  };
  const two = {
    y: useTransform(progress, [0.3, 0.62, 0.66, 1], ["112%", "0%", "0%", "-2.5%"]),
    x: useTransform(progress, [0.3, 0.62], ["6%", "0%"]),
    rotate: useTransform(progress, [0.3, 0.62], [6, 0]),
    scale: useTransform(progress, [0.66, 1], [1, 0.955]),
    opacity: useTransform(progress, [0.3, 0.45], [0, 1]),
  };
  const three = {
    y: useTransform(progress, [0.64, 0.95], ["112%", "0%"]),
    x: useTransform(progress, [0.64, 0.95], ["-5%", "0%"]),
    rotate: useTransform(progress, [0.64, 0.95], [-5, 1.5]),
    scale: 1,
    opacity: useTransform(progress, [0.64, 0.78], [0, 1]),
  };
  return [one, two, three];
}

export function Method() {
  const track = useRef<HTMLElement>(null);
  const pinned = useMediaQuery(PIN_QUERY);
  const go = useScrollToSection();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const motionStyles = useSheetMotion(scrollYProgress);
  const fills = [
    useTransform(scrollYProgress, [0, 0.33], [0, 1]),
    useTransform(scrollYProgress, [0.33, 0.66], [0, 1]),
    useTransform(scrollYProgress, [0.66, 1], [0, 1]),
  ];
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(p < 0.33 ? 0 : p < 0.66 ? 1 : 2));

  const jump = (index: number) => {
    const element = track.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    go(top + (element.offsetHeight - window.innerHeight) * stops[index]);
  };

  return (
    <section ref={track} id="metodo" className="ml-method" aria-labelledby="metodo-title" tabIndex={-1}>
      <div className="ml-container ml-method-stage">
        <div className="ml-method-guide">
          <Reveal>
            <p className="ml-kicker ml-kicker-tide">
              <Compass aria-hidden="true" className="size-5" />
              Como funciona
            </p>
            <h2 id="metodo-title" className="ml-h2">
              Da prova ao plano de hoje.
            </h2>
          </Reveal>
          {pinned && (
            <div className="ml-stages" role="group" aria-label="Etapas">
              {steps.map((step, index) => (
                <button
                  key={step}
                  type="button"
                  className="ml-stage"
                  aria-current={active === index ? "step" : undefined}
                  onClick={() => jump(index)}
                >
                  <motion.span className="ml-stage-fill" aria-hidden="true" style={{ scaleX: fills[index] }} />
                  {step}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="ml-deck" data-ready={pinned || undefined}>
          {sheets.map((sheet, index) => {
            const content = (
              <>
                <p className="ml-kicker">
                  {sheet.icon}
                  {sheet.kicker}
                </p>
                <h3 className="ml-h3">{sheet.title}</h3>
                <p className="ml-sheet-body">{sheet.body}</p>
                <div className="ml-sheet-drawing">{sheet.drawing}</div>
              </>
            );
            return pinned ? (
              <motion.article
                key={sheet.kicker}
                className={cn("ml-sheet", sheet.tone)}
                style={{ ...motionStyles[index], zIndex: index + 1 }}
              >
                {content}
              </motion.article>
            ) : (
              <Reveal key={sheet.kicker} as="article" className={cn("ml-sheet", sheet.tone)}>
                {content}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
