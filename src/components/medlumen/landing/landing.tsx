"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LumioAgent, type LumioAgentHandle } from "@/components/lumio";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { useHydrated, useMediaQuery, usePrefersReducedMotion } from "../shared/use-media-query";
import { Closing, LandingFooter } from "./closing";
import { Faq } from "./faq";
import { LandingHeader } from "./header";
import { Hero } from "./hero";
import { LumioSection } from "./lumio-section";
import { Method } from "./method";
import { Platform } from "./platform";

/** Below 640px the prompts and the CTA run full width, under the floating button. */
const FAB_OVERLAP_QUERY = "(max-width: 639px)";
const ACTIONS_SELECTOR = "#lumio .ml-lumio-actions";
const CTA_SELECTOR = "#lumio .ml-lumio-cta";
const ACTION_TARGETS = "#lumio .ml-lumio-cta, #lumio .ml-prompt";

/**
 * Focus the first on-screen Lumio action (prompts, then CTA): fully visible
 * first, else partly visible (the section is still scrolling in, so do not
 * scroll it). Scroll the CTA into view only if nothing is on screen.
 */
function focusLumioAction() {
  const rects = [...document.querySelectorAll<HTMLElement>(ACTION_TARGETS)].map((element) => ({
    element,
    rect: element.getBoundingClientRect(),
  }));
  const full = rects.find(({ rect }) => rect.top >= 0 && rect.bottom <= window.innerHeight);
  const partial = rects.find(({ rect }) => rect.bottom > 0 && rect.top < window.innerHeight);
  const target = (full ?? partial)?.element;
  if (target) target.focus({ preventScroll: true });
  else document.querySelector<HTMLElement>(CTA_SELECTOR)?.focus();
}

/** `true` while the Lumio section's own prompts/CTA intersect the viewport. */
function useLumioActionsInView() {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const target = document.querySelector(ACTIONS_SELECTOR);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return inView;
}

export function MedLumenLanding() {
  const agent = useRef<LumioAgentHandle>(null);
  const host = useRef<HTMLDivElement>(null);
  const openedFromFab = useRef(false);
  const hydrated = useHydrated();
  const reduced = usePrefersReducedMotion();
  const overlaps = useMediaQuery(FAB_OVERLAP_QUERY);
  const actionsInView = useLumioActionsInView();
  // While the chat is open the floating button keeps the state it had when the
  // chat opened, so the dialog's focus return finds the same element.
  const [frozen, setFrozen] = useState<boolean | null>(null);
  const yieldFab = overlaps && actionsInView;
  const fabHidden = frozen ?? yieldFab;

  const fab = () => host.current?.querySelector<HTMLElement>(".lumio-fab") ?? null;

  // Hiding the button while it holds focus (Tab, then scroll) would drop focus
  // to <body>; hand it to a visible Lumio action (CTA or prompt) first.
  useLayoutEffect(() => {
    if (fabHidden && document.activeElement === fab()) focusLumioAction();
  }, [fabHidden]);

  // Chat opened from the floating button and closed while the button is hidden:
  // the dialog's focus return could not land on it, so use a visible Lumio action.
  useEffect(() => {
    if (frozen !== null || !openedFromFab.current) return;
    openedFromFab.current = false;
    const active = document.activeElement;
    if (fabHidden && (!active || active === document.body || active === fab())) focusLumioAction();
  }, [frozen, fabHidden]);

  return (
    <>
      <a href="#conteudo" className="ml-skip">
        Pular para o conteúdo
      </a>
      {/* Root Lenis for desktop wheel only. Mounted after hydration and only
          without reduced motion, so server and client markup always match. */}
      {hydrated && !reduced && (
        <SmoothScroll root touch={false} duration={1}>
          {null}
        </SmoothScroll>
      )}
      <ScrollProgress variant="bar" position="top" height={2} fixed className="bg-primary" />
      <LandingHeader />
      <main id="conteudo" tabIndex={-1} className="ml-main">
        <Hero />
        <Method />
        <Platform />
        <LumioSection agent={agent} />
        <Faq />
        <Closing />
      </main>
      <LandingFooter />
      {/* data-lenis-prevent: wheel inside the chat dialog scrolls the thread,
          not the page behind it. No transform on this wrapper (fixed FAB).
          data-fab-hidden: the section's own Lumio actions are on screen. */}
      <div
        ref={host}
        className="ml-lumio-host"
        data-lenis-prevent=""
        data-fab-hidden={fabHidden ? "" : undefined}
        onClickCapture={(event) => {
          if ((event.target as Element).closest(".lumio-fab")) openedFromFab.current = true;
        }}
      >
        <LumioAgent
          ref={agent}
          onOpenChange={(open) => setFrozen(open ? yieldFab : null)}
        />
      </div>
    </>
  );
}
