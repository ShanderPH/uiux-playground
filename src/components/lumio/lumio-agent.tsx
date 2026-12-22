"use client";

import { useReducedMotion } from "motion/react";
import { type Ref, type RefObject, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState } from "react";
import { LumioWave } from "./lumio-wave";
import { cycleTab } from "@/lib/focusable";
import { LumioCharacter } from "./lumio-character";
import { type LumioAdapter, type LumioMessage, mockLumioAdapter } from "./adapter";

export interface LumioOpenOptions { prompt?: string }
export interface LumioAgentHandle { open(trigger?: HTMLElement, options?: LumioOpenOptions): void; close(): void }
export interface LumioAgentProps {
  adapter?: LumioAdapter;
  ref?: Ref<LumioAgentHandle>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Set this before setting controlled `open`; also receives restored focus. */
  sourceRef?: RefObject<HTMLElement | null>;
}
const suggestions = ["Organizar minha revisão", "Revisar uma questão difícil", "Planejar o próximo estudo"];
const waveTokens = ["--ml-petrol-2", "--ml-tide", "--ml-polarity-wash", "--ml-lume", "--ml-tide"];

export function LumioAgent({ adapter = mockLumioAdapter, ref, open: controlled, onOpenChange, sourceRef }: LumioAgentProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlled ?? internalOpen;
  const reduced = useReducedMotion();
  const fab = useRef<HTMLButtonElement>(null);
  const origin = useRef<HTMLElement | null>(null);
  const [activation, setActivation] = useState<{ id: number; prompt?: string }>({ id: 0 });
  const nextActivation = useRef(0);
  const change = (next: boolean) => { setInternalOpen(next); onOpenChange?.(next); };
  const show = (trigger?: HTMLElement, options?: LumioOpenOptions) => {
    origin.current = trigger ?? sourceRef?.current ?? fab.current;
    setActivation({ id: ++nextActivation.current, prompt: options?.prompt });
    change(true);
  };
  useImperativeHandle(ref, () => ({ open: show, close: () => change(false) }));
  // With Cache Components the route is hidden by <Activity>, not unmounted: the
  // dialog's cleanup aborts the answer and closes the <dialog>, but `open` would
  // survive and return as a stale, half-answered conversation. Close it on hide.
  const latest = useRef({ open, onOpenChange });
  useEffect(() => { latest.current = { open, onOpenChange }; });
  useLayoutEffect(() => () => {
    if (!latest.current.open) return;
    setInternalOpen(false);
    latest.current.onOpenChange?.(false);
  }, []);

  return <>
    <button ref={fab} type="button" className="lumio-fab" aria-label="Fale com o seu R++" aria-haspopup="dialog" aria-expanded={open} onClick={(event) => show(event.currentTarget)}>
      <b>Fale com o seu R++</b><span className="lumio-fab-icon"><LumioCharacter /></span>
    </button>
    {open && <LumioDialog key={activation.id} initialPrompt={activation.prompt} adapter={adapter} reduced={reduced !== false} origin={sourceRef ?? origin} fallback={fab} onClose={() => change(false)} />}
  </>;
}

function LumioDialog({ adapter, reduced, origin, fallback, onClose, initialPrompt }: {
  adapter: LumioAdapter; reduced: boolean; origin: RefObject<HTMLElement | null>;
  fallback: RefObject<HTMLButtonElement | null>; onClose: () => void; initialPrompt?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const composerButton = useRef<HTMLButtonElement>(null);
  const wasBusy = useRef(false);
  const focusSuggestion = useRef(false);
  const request = useRef<AbortController | null>(null);
  const promptConsumed = useRef(false);
  const [revealed, setRevealed] = useState(false);
  const [waveColors, setWaveColors] = useState<string[]>([]);
  const [messages, setMessages] = useState<LumioMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "streaming" | "error" | "cancelled">("idle");
  const heading = useId();
  const description = useId();
  const busy = status === "loading" || status === "streaming";

  useEffect(() => {
    const element = dialog.current;
    const restore = origin.current ?? fallback.current;
    element?.showModal();
    const frame = requestAnimationFrame(() => {
      if (element) {
        const styles = getComputedStyle(element);
        setWaveColors(waveTokens.map(token => styles.getPropertyValue(token).trim()));
      }
      setRevealed(true); closeButton.current?.focus();
      // Strict Mode cancels the first setup's frame before it can send.
      // A mounted activation consumes its initial prompt exactly once.
      if (initialPrompt?.trim() && !promptConsumed.current) {
        promptConsumed.current = true;
        void send(initialPrompt);
      }
    });
    return () => {
      cancelAnimationFrame(frame); request.current?.abort(); element?.close();
      if (restore?.isConnected) restore.focus({ preventScroll: true });
    };
    // Each dialog instance represents one immutable activation. Streaming state
    // must not restart the modal lifecycle or replay the initial prompt.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [origin, fallback, initialPrompt]);

  // Focus after the reveal state commits and makes the panel available,
  // unless focus is already inside it.
  useEffect(() => {
    if (revealed && !panel.current?.contains(document.activeElement)) closeButton.current?.focus();
  }, [revealed]);

  useEffect(() => {
    const element = thread.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [messages, status]);

  // When an answer ends or is interrupted, "Interromper" is replaced: move focus
  // to the input only if it was on that button or got dropped, never otherwise.
  useEffect(() => {
    if (wasBusy.current && !busy) {
      const active = document.activeElement;
      if (!active || active === document.body || active === composerButton.current) input.current?.focus();
    }
    wasBusy.current = busy;
  }, [busy]);

  // "Voltar às sugestões" removes itself: land on the first suggestion instead.
  useEffect(() => {
    if (!focusSuggestion.current || messages.length) return;
    focusSuggestion.current = false;
    const active = document.activeElement;
    if (!active || active === document.body || !panel.current?.contains(active)) thread.current?.querySelector<HTMLButtonElement>(".lumio-options button")?.focus();
  }, [messages.length]);

  async function send(text: string) {
    if (!text.trim() || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    const history: LumioMessage[] = [...messages.filter(message => message.content.trim()), { role: "user", content: text.trim() }];
    setMessages([...history, { role: "assistant", content: "" }]); setDraft(""); setStatus("loading");
    let content = "";
    try {
      for await (const chunk of adapter.send(history, { signal: controller.signal })) {
        if (controller.signal.aborted) break;
        content += chunk; setStatus("streaming");
        setMessages([...history, { role: "assistant", content }]);
      }
      if (!controller.signal.aborted) setStatus("idle");
    } catch {
      if (!controller.signal.aborted) setStatus("error");
    } finally {
      if (request.current === controller) request.current = null;
    }
  }
  function cancel() { request.current?.abort(); request.current = null; setStatus("cancelled"); }
  const content = <section ref={panel} className="lumio-panel" aria-busy={busy}>
    <header className="lumio-panel-header">
      <LumioCharacter /><div><h2 id={heading}>Lumio, o seu R++</h2><p>Assistente de estudos</p></div>
      <button ref={closeButton} type="button" className="lumio-close" aria-label="Fechar conversa" onClick={onClose}>×</button>
    </header>
    <div ref={thread} className="lumio-thread">
      <p className="lumio-greeting">Olá! Como posso ajudar nos seus estudos hoje?</p>
      {messages.length === 0 && <><h3>Escolha por onde começar</h3><div className="lumio-options">{suggestions.map(text => <button key={text} type="button" onClick={() => { input.current?.focus(); void send(text); }}>{text}<span aria-hidden="true">→</span></button>)}</div></>}
      <div className="lumio-messages" role="log" aria-label="Conversa" aria-live="off">{messages.filter(message => message.content).map((message, index) => <div className={`lumio-message lumio-message-${message.role}`} key={index}><span>{message.role === "user" ? "Você" : "Lumio"}</span><p>{message.content}</p></div>)}</div>
      <p role="status" className="lumio-status">{status === "loading" ? "Preparando sua resposta…" : status === "streaming" ? "Lumio está respondendo…" : status === "cancelled" ? "Resposta interrompida. Você pode enviar outra pergunta." : status === "idle" && messages.length ? "Resposta concluída." : ""}</p>
      {status === "error" && <div role="alert" className="lumio-error"><p>Não consegui concluir a resposta. Tente outra pergunta.</p><button type="button" onClick={() => { focusSuggestion.current = true; setMessages([]); setStatus("idle"); }}>Voltar às sugestões</button></div>}
    </div>
    <form className="lumio-composer" onSubmit={event => { event.preventDefault(); void send(draft); }}>
      <label htmlFor={`${heading}-question`}>Sua pergunta</label>
      <div><input ref={input} id={`${heading}-question`} value={draft} maxLength={2000} placeholder="O que vamos estudar?" onChange={event => setDraft(event.target.value)} readOnly={busy}/>
        {busy ? <button ref={composerButton} type="button" onClick={cancel}>Interromper</button> : <button ref={composerButton} type="submit" disabled={!draft.trim()}>Enviar</button>}
      </div>
    </form>
    <footer id={description}>Demonstração com respostas simuladas. A conversa não é salva.</footer>
  </section>;

  return <dialog ref={dialog} className="lumio-dialog" aria-labelledby={heading} aria-describedby={description} onCancel={event => { event.preventDefault(); onClose(); }} onKeyDown={event => cycleTab(event.nativeEvent, panel.current)}>
    <div className="lumio-backdrop" onClick={onClose} aria-hidden="true" />
    {reduced ? <div className="lumio-stage">{content}</div> : <LumioWave sourceRef={origin} colors={waveColors} revealed={revealed} onRevealComplete={() => { if (!panel.current?.contains(document.activeElement)) closeButton.current?.focus(); }}>{content}</LumioWave>}
  </dialog>;
}
