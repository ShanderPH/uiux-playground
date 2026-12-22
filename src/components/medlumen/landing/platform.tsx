"use client";

import { BookOpen, BookOpenCheck, CalendarDays, ChartNoAxesCombined, Clock, NotebookPen, PanelsTopLeft, Waves } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { cn } from "@/lib/utils";
import { BrandMark } from "../shared/brand";
import { Reveal } from "./reveal";

const tabs = [
  { label: "Plantão de hoje", icon: <CalendarDays aria-hidden="true" className="size-[18px]" /> },
  { label: "Questões", icon: <BookOpenCheck aria-hidden="true" className="size-[18px]" /> },
  { label: "Métricas", icon: <ChartNoAxesCombined aria-hidden="true" className="size-[18px]" /> },
];
const plan = [
  { icon: <Waves aria-hidden="true" className="size-5" />, title: "Maré de hoje", detail: "8 cartões para revisar", time: "10 min" },
  { icon: <BookOpen aria-hidden="true" className="size-5" />, title: "Medicina Preventiva", detail: "Epidemiologia · Incidência", time: "15 min" },
  { icon: <NotebookPen aria-hidden="true" className="size-5" />, title: "Caderno de erros", detail: "Retomar as últimas questões", time: "5 min" },
];
const options = ["0,5%", "5%", "50%"];
const letters = ["A", "B", "C"];
const days = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const CORRECT = 1;

export function Platform() {
  const base = useId();
  const [tab, setTab] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const done = answer !== null;
  const hit = answer === CORRECT;
  const total = done ? 21 : 20;
  const right = hit ? 17 : 16;
  const rate = Math.round((right / total) * 100);
  const bars = [2, 3, 2, 1, 3, 3, hit ? 3 : 2];

  const show = (index: number, focusPanel = false) => {
    setTab(index);
    if (focusPanel) requestAnimationFrame(() => panelRefs.current[index]?.focus({ preventScroll: true }));
  };

  const onTabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? index === last ? 0 : index + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? index === 0 ? last : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const panel = (index: number, children: ReactNode) => (
    <div
      ref={(node) => {
        panelRefs.current[index] = node;
      }}
      role="tabpanel"
      id={`${base}-panel-${index}`}
      aria-labelledby={`${base}-tab-${index}`}
      hidden={tab !== index}
      tabIndex={-1}
      className="ml-pane"
    >
      {children}
    </div>
  );

  return (
    <section id="plataforma" className="ml-platform" aria-labelledby="plataforma-title" tabIndex={-1}>
      <div className="ml-container ml-platform-grid">
        <Reveal className="ml-platform-about">
          <p className="ml-kicker ml-kicker-lume">
            <PanelsTopLeft aria-hidden="true" className="size-5" />
            Plataforma
          </p>
          <h2 id="plataforma-title" className="ml-h2">
            Seu plantão de estudos.
          </h2>
          <p className="ml-lead ml-on-petrol-2">
            Experimente uma sessão curta. Veja o plano do dia, responda a uma questão e acompanhe seu resultado.
          </p>
          <div role="tablist" aria-label="Demonstração da plataforma" aria-orientation="horizontal" className="ml-choices">
            {tabs.map((item, index) => (
              <button
                key={item.label}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${index}`}
                aria-controls={`${base}-panel-${index}`}
                aria-selected={tab === index}
                tabIndex={tab === index ? 0 : -1}
                onClick={() => setTab(index)}
                onKeyDown={(event) => onTabKey(event, index)}
                className="ml-choice"
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal className="ml-screen" delay={60}>
          <div className="ml-screen-chrome">
            <span className="flex items-center gap-2">
              <BrandMark className="size-6" />
              <span className="ml-wordmark text-lg">MedLumen</span>
            </span>
            <span className="ml-demo-badge">Demonstração · dados ilustrativos</span>
          </div>
          <div className="ml-panes">
            {panel(
              0,
              <>
                <div className="ml-row">
                  <small>Plano de hoje</small>
                  <small className="flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="size-4" />
                    30 min
                  </small>
                </div>
                <h3 className="ml-h3 ml-pane-title">Bom plantão.</h3>
                <ul className="ml-plan">
                  {plan.map((item) => (
                    <li key={item.title} className="ml-planline">
                      <span className="ml-planline-icon">{item.icon}</span>
                      <span className="min-w-0 flex-1">
                        <strong>{item.title}</strong>
                        <small>{item.detail}</small>
                      </span>
                      <small className="ml-data">{item.time}</small>
                    </li>
                  ))}
                </ul>
                <button type="button" className="ml-button ml-button-petrol" onClick={() => show(1, true)}>
                  Experimentar uma questão
                </button>
              </>,
            )}
            {panel(
              1,
              <>
                <div className="ml-row">
                  <small>Medicina Preventiva</small>
                  <small>Questão de exemplo</small>
                </div>
                <p className="ml-query" id={`${base}-query`}>
                  No início do ano, 1.000 pessoas estavam livres de uma doença. Durante o ano, 50 desenvolveram a doença.
                  Sem perdas no acompanhamento, qual foi a incidência acumulada?
                </p>
                <div className="ml-answers" role="group" aria-labelledby={`${base}-query`}>
                  {options.map((option, index) => (
                    <button
                      key={option}
                      type="button"
                      disabled={done}
                      aria-pressed={answer === index}
                      onClick={() => setAnswer(index)}
                      className={cn(
                        "ml-answer",
                        done && index === CORRECT && "is-correct",
                        done && index === answer && index !== CORRECT && "is-wrong",
                      )}
                    >
                      <b className="ml-data">{letters[index]}</b>
                      {option}
                    </button>
                  ))}
                </div>
                <p className="ml-feedback" role="status">
                  {done
                    ? `${hit ? "Você acertou! " : "A alternativa correta é B. "}Foram 50 casos novos entre 1.000 pessoas em risco. A incidência foi de 50 ÷ 1.000 = 5%.`
                    : "Escolha uma alternativa para conferir o cálculo."}
                </p>
                {done && (
                  <button type="button" className="ml-button ml-button-petrol" onClick={() => show(2, true)}>
                    Ver meu resultado
                  </button>
                )}
              </>,
            )}
            {panel(
              2,
              <>
                <div className="ml-row">
                  <small>Medicina Preventiva</small>
                  <small>Últimos 7 dias</small>
                </div>
                <h3 className="ml-h3 ml-pane-title">Taxa de acertos</h3>
                <div className="ml-rate">
                  <strong>
                    <AnimatedNumber value={rate} duration={0.45} format={(n) => `${Math.round(n)}%`} />
                  </strong>
                  <span>
                    {right} de {total} questões
                  </span>
                </div>
                <div className="ml-chart" role="img" aria-label={`Acertos por dia: ${bars.map((count, index) => `${days[index]} ${count}`).join(", ")}`}>
                  {bars.map((count, index) => (
                    <div key={`${index}-${answer ?? "n"}`} className="ml-bar" style={{ height: `${count * 32}%` }}>
                      <small aria-hidden="true">{days[index]}</small>
                    </div>
                  ))}
                </div>
                <p className="ml-feedback">
                  {!done
                    ? "Resolva a questão de exemplo para atualizar a taxa de acertos."
                    : hit
                      ? "Você acertou a questão de incidência. Sua taxa passou de 80% para 81%."
                      : "Sua taxa passou de 80% para 76%. Vale revisar o cálculo de incidência."}
                </p>
                <button
                  type="button"
                  className="ml-button ml-button-petrol"
                  onClick={() => {
                    setAnswer(null);
                    show(1, true);
                  }}
                >
                  {done ? "Tentar novamente" : "Responder questão"}
                </button>
              </>,
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
