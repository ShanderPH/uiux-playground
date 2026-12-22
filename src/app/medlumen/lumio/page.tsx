"use client";

import { useMemo, useRef, useState } from "react";
import { LumioAgent, LumioPortrait, createMockLumioAdapter, type LumioAdapter, type LumioAgentHandle } from "@/components/lumio";
import { LumioStars, LumioWater } from "@/components/lumio/lumio-scenery";
import "@/styles/medlumen.css";

export default function LumioPreview() {
  const agent = useRef<LumioAgentHandle>(null);
  const [dark, setDark] = useState(true);
  const [sendCount, setSendCount] = useState(0);
  const [withPrompt, setWithPrompt] = useState(true);
  const [slow, setSlow] = useState(false);
  const adapter = useMemo<LumioAdapter>(() => {
    const mock = createMockLumioAdapter(slow ? { initialDelay: 3000, chunkDelay: 2000 } : undefined);
    return { async *send(messages, options) { setSendCount(count => count + 1); yield* mock.send(messages, options); } };
  }, [slow]);
  return <main data-theme={dark ? "dark" : "light"} data-send-count={sendCount} className={`medlumen lumio-preview ${dark ? "dark" : ""}`}>
    <header className="lumio-preview-header"><a className="lumio-brand" href="/medlumen/lumio"><svg aria-hidden="true" viewBox="0 0 101 101"><g transform="translate(0 3) scale(.45)"><path fill="var(--ml-lume)" fillRule="evenodd" d="M1 120 A111 111 0 1 1 223 120 Z M12 138 H212 Q218 138 215 144 Q206 162 193 162 H31 Q18 162 9 144 Q6 138 12 138 Z M51 180 H173 Q180 180 176 188 Q170 204 153 204 H71 Q54 204 48 188 Q44 180 51 180 Z"/></g></svg>MedLumen</a><button type="button" onClick={() => setDark(!dark)}>{dark ? "Modo claro" : "Modo escuro"}<span aria-hidden="true">{dark ? "☼" : "☾"}</span></button></header>
    <div className="lumio-sky" aria-hidden="true"><LumioStars /></div>
    <div className="lumio-isles" aria-hidden="true"><svg viewBox="0 0 1400 210" preserveAspectRatio="none">
      <path fill="var(--ml-scene-far)" opacity=".6" d="M0 66L88 131 123 125 197 162 270 180 347 166 379 178 402 176 515 200 643 165 697 177 795 158 949 198 1071 177 1178 150 1208 157 1297 123 1347 118 1400 88V210H0Z"/>
      <path fill="var(--ml-scene-near)" d="M0 113L38 136 53 137 90 158 117 161 171 189 237 198H549L643 184 662 187 699 181 813 201H1025L1140 190 1199 170 1226 177 1273 154 1290 155 1348 121 1372 123 1400 108V210H0Z"/>
      <path fill="var(--ml-scene-rock)" d="M0 145L22 149 35 165 58 166 86 187 101 191 157 203H0ZM1400 131L1361 149 1343 169 1312 175 1272 197 1207 206H1400Z"/>
    </svg></div>
    <div className="lumio-copy"><h1>Lumio,<em>o seu R<span>++</span></em></h1><p><span className="ml-hover-only">Mova o cursor e veja o olhar do Lumio acompanhar você. Clique no farol para conversar.</span><span className="ml-touch-only">Toque no farol para conversar.</span></p><button className="lumio-external-cta" type="button" onClick={event => agent.current?.open(event.currentTarget)}>Conversar com o Lumio <span aria-hidden="true">↗</span></button></div>
    <button className="lumio-hero" type="button" aria-label="Conversar pelo farol" aria-haspopup="dialog" onClick={event => agent.current?.open(event.currentTarget)}><svg className="lumio-rock" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true"><path d="M8 68L64 56 91 34 131 23 200 30 286 25 317 46 343 46 371 64 397 69 342 75 53 75Z" fill="var(--ml-scene-rock)"/><path d="M8 68L64 56 91 34 131 23 93 45 115 47 71 61Z" fill="var(--ml-scene-far)"/><path d="M285 25L318 46 343 46 371 64 313 53Z" fill="var(--ml-scene-near)"/></svg><LumioPortrait /></button>
    <LumioWater />
    <details className="lumio-preview-tools"><summary>Testar perguntas da landing</summary><label><input type="checkbox" checked={withPrompt} onChange={event => setWithPrompt(event.target.checked)}/> Enviar pergunta ao abrir</label><label><input type="checkbox" checked={slow} onChange={event => setSlow(event.target.checked)}/> Resposta lenta para testar interrupção</label><div>{["Organizar minha revisão", "Revisar uma questão difícil", "Planejar o próximo estudo"].map(prompt => <button key={prompt} type="button" onClick={event => agent.current?.open(event.currentTarget, withPrompt ? { prompt } : undefined)}>{prompt}</button>)}</div></details>
    <p className="lumio-preview-caption">Demonstração · dados ilustrativos</p>
    <LumioAgent ref={agent} adapter={adapter}/>
  </main>;
}
