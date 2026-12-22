"use client";

import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import type { RefObject } from "react";
import { type LumioAgentHandle, LumioPortrait } from "@/components/lumio";
import { LumioStars, LumioWater } from "@/components/lumio/lumio-scenery";
import { Reveal } from "./reveal";

const prompts = ["Organizar minha revisão", "Revisar uma questão difícil", "Planejar o próximo estudo"];

/** Island silhouettes from the WWV preview (`/medlumen/lumio`), token colours only. */
function Isles() {
  return (
    <div className="lumio-isles" aria-hidden="true">
      <svg viewBox="0 0 1400 210" preserveAspectRatio="none">
        <path fill="var(--ml-scene-far)" opacity=".6" d="M0 66L88 131 123 125 197 162 270 180 347 166 379 178 402 176 515 200 643 165 697 177 795 158 949 198 1071 177 1178 150 1208 157 1297 123 1347 118 1400 88V210H0Z" />
        <path fill="var(--ml-scene-near)" d="M0 113L38 136 53 137 90 158 117 161 171 189 237 198H549L643 184 662 187 699 181 813 201H1025L1140 190 1199 170 1226 177 1273 154 1290 155 1348 121 1372 123 1400 108V210H0Z" />
        <path fill="var(--ml-scene-rock)" d="M0 145L22 149 35 165 58 166 86 187 101 191 157 203H0ZM1400 131L1361 149 1343 169 1312 175 1272 197 1207 206H1400Z" />
      </svg>
    </div>
  );
}

export function LumioSection({ agent }: { agent: RefObject<LumioAgentHandle | null> }) {
  const stage = (
    <div className="ml-lumio-stage">
      <div className="lumio-sky" aria-hidden="true">
        <LumioStars />
      </div>
      <Isles />
      <LumioWater />
      <button
        type="button"
        className="ml-lumio-stage-button"
        aria-label="Fale com o seu R++"
        aria-haspopup="dialog"
        onClick={(event) => agent.current?.open(event.currentTarget)}
      >
        <span className="ml-lumio-figure">
          <svg className="lumio-rock" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M8 68L64 56 91 34 131 23 200 30 286 25 317 46 343 46 371 64 397 69 342 75 53 75Z" fill="var(--ml-scene-rock)" />
            <path d="M8 68L64 56 91 34 131 23 93 45 115 47 71 61Z" fill="var(--ml-scene-far)" />
            <path d="M285 25L318 46 343 46 371 64 313 53Z" fill="var(--ml-scene-near)" />
          </svg>
          <LumioPortrait />
        </span>
      </button>
      <p className="ml-lumio-caption" aria-hidden="true">
        <span className="ml-lumio-caption-rule" />
        <span className="ml-hover-only">Mova o cursor e clique no farol para conversar.</span>
        <span className="ml-touch-only">Toque no farol para conversar.</span>
      </p>
    </div>
  );

  return (
    <section id="lumio" className="ml-section" aria-labelledby="lumio-title" tabIndex={-1}>
      <div className="ml-container ml-lumio-grid">
        <Reveal className="ml-lumio-intro">
          <p className="ml-kicker ml-kicker-tide">
            <Sparkles aria-hidden="true" className="size-5" />
            Assistente de estudos
          </p>
          <h2 id="lumio-title" className="ml-h2">
            Lumio, o seu R++.
          </h2>
          <p className="ml-body max-w-[42ch] text-muted-foreground">
            Um acompanhante direto para organizar sua revisão, destrinchar questões difíceis e decidir o próximo bloco —
            sem atalhos vazios.
          </p>
        </Reveal>
        <Reveal className="ml-lumio-stage-slot" delay={60}>
          {stage}
        </Reveal>
        <Reveal className="ml-lumio-actions">
          <ul className="ml-prompts" aria-label="Perguntas para começar">
            {prompts.map((prompt) => (
              <li key={prompt}>
                <button
                  type="button"
                  className="ml-prompt"
                  aria-haspopup="dialog"
                  onClick={(event) => agent.current?.open(event.currentTarget, { prompt })}
                >
                  {prompt}
                  <ArrowUpRight aria-hidden="true" className="size-[18px] shrink-0" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="ml-button ml-button-primary ml-button-lg ml-lumio-cta"
            aria-haspopup="dialog"
            onClick={(event) => agent.current?.open(event.currentTarget)}
          >
            Falar com o Lumio
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          <p className="ml-caption mt-3 text-muted-foreground">Prévia interativa com respostas simuladas localmente.</p>
        </Reveal>
      </div>
    </section>
  );
}
