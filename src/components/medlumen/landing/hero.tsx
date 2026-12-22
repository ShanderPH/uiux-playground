"use client";

import { ArrowRight, Pause, PanelsTopLeft, Play, Waves } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { type MouseEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { useHydrated, useMediaQuery, usePrefersReducedMotion } from "../shared/use-media-query";
import { LOGIN_HREF } from "./nav-links";
import { useScrollToSection } from "./scroll";
import { useSeaSound } from "./sea-sound";

export const HERO_VIDEO_SRC = "/medlumen/farol-hero.mp4";
export const HERO_POSTER_SRC = "/medlumen/farol-poster.webp";

type NetworkInformation = { saveData?: boolean; effectiveType?: string; addEventListener?: (type: "change", cb: () => void) => void; removeEventListener?: (type: "change", cb: () => void) => void };
const connectionOf = () => (navigator as Navigator & { connection?: NetworkInformation }).connection;

/** `true` when the browser reports Data Saver or a 2G-class link. SSR: `true` (restricted). */
function useConstrainedNetwork() {
  return useSyncExternalStore(
    (onChange) => {
      const connection = connectionOf();
      connection?.addEventListener?.("change", onChange);
      return () => connection?.removeEventListener?.("change", onChange);
    },
    () => {
      const connection = connectionOf();
      return Boolean(connection?.saveData) || /(^|-)2g$/.test(connection?.effectiveType ?? "");
    },
    () => true,
  );
}

export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const film = useRef<HTMLButtonElement>(null);
  const go = useScrollToSection();

  const hydrated = useHydrated();
  const reduced = usePrefersReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const wide = useMediaQuery("(min-width: 768px)");
  const constrained = useConstrainedNetwork();

  // null = follow the automatic gate; "play"/"pause" = explicit user choice.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [ready, setReady] = useState(false);
  const [fatal, setFatal] = useState(false);

  // Four-condition gate from the spec: no reduced motion, no data saver/2G,
  // viewport >= 768 px; visibility (IntersectionObserver + tab) is checked below.
  const autoAllowed = hydrated && !reduced && !constrained && wide;
  const wantsPlay = !fatal && (choice === "play" || (choice === null && autoAllowed));

  useEffect(() => {
    const element = video.current;
    const section = hero.current;
    if (!element || !section) return;
    let visible = false;
    let cancelled = false;
    const sync = () => {
      if (!wantsPlay || !visible || document.hidden) {
        element.pause();
        return;
      }
      if (!element.getAttribute("src")) element.src = HERO_VIDEO_SRC;
      element.play().catch((error: unknown) => {
        if (cancelled) return;
        if (element.error) setFatal(true);
        // Autoplay blocked: keep the poster and show the paused control.
        else if (error instanceof DOMException && error.name === "NotAllowedError") setChoice("pause");
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.05 },
    );
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      // <Activity> keeps the hidden route's <video> playing (display: none does
      // not pause media). Pause without touching `choice`; the next setup's
      // observer resumes it by the same gate when the route is shown again.
      element.pause();
    };
  }, [wantsPlay]);

  // Scroll choreography (desktop, motion allowed only).
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const artY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyY = useTransform(scrollYProgress, [0.3, 0.85], [0, -20]);
  const copyOpacity = useTransform(scrollYProgress, [0.3, 0.85], [1, 0.25]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const animate = desktop && !reduced;

  const sea = useSeaSound();
  const filmLabel = wantsPlay ? "Pausar animação" : "Reproduzir animação";

  const onAnchor = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    history.replaceState(null, "", `#${id}`);
    go(id, { focus: true });
  };

  return (
    <section ref={hero} id="inicio" className="ml-hero" aria-labelledby="hero-title" tabIndex={-1}>
      <motion.div className="ml-hero-art" aria-hidden="true" style={animate ? { y: artY, scale: artScale } : undefined}>
        <Image
          src={HERO_POSTER_SRC}
          alt=""
          fill
          preload
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="ml-hero-media"
        />
        <video
          ref={video}
          className={cn("ml-hero-media ml-hero-video", ready && "is-ready")}
          muted
          playsInline
          loop
          preload="none"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onError={() => setFatal(true)}
          onTimeUpdate={(event) => {
            const element = event.currentTarget;
            if (element.duration > 0)
              film.current?.style.setProperty("--played", String((100 * element.currentTime) / element.duration));
          }}
        />
      </motion.div>
      <div className="ml-hero-veil" aria-hidden="true" />

      <div className="ml-container ml-hero-front">
        <motion.div className="ml-hero-copy" style={animate ? { y: copyY, opacity: copyOpacity } : undefined}>
          <p className="ml-kicker ml-kicker-lume">
            <Waves aria-hidden="true" className="size-5" />
            Residência médica
          </p>
          <h1 id="hero-title" className="ml-display">
            Estude com um norte.
          </h1>
          <p className="ml-lead ml-hero-lead">
            Veja o que mais cai na sua prova de residência, pratique com questões reais e revise seus erros no momento
            certo.
          </p>
          <div className="ml-hero-actions">
            <Link href={LOGIN_HREF} className="ml-button ml-button-primary ml-button-lg">
              <span>
                Começar<span className="ml-hero-cta-tail"> a estudar</span>
              </span>
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <a href="#plataforma" onClick={onAnchor("plataforma")} className="ml-hero-tour">
              <PanelsTopLeft aria-hidden="true" className="size-[18px]" />
              Ver demonstração
            </a>
          </div>
        </motion.div>
      </div>

      <div className="ml-container ml-hero-base">
        <motion.a
          href="#metodo"
          onClick={onAnchor("metodo")}
          className="ml-scroll-cue"
          style={animate ? { opacity: cueOpacity } : undefined}
        >
          <span className="ml-mouse" aria-hidden="true" />
          Role para explorar
        </motion.a>
        <div className="flex items-center gap-2 sm:gap-4">
          {!sea.unsupported && (
            <button type="button" className="ml-sea" aria-pressed={sea.on} onClick={() => void sea.toggle()}>
              <span className="ml-sea-bars" aria-hidden="true">
                {Array.from({ length: 7 }, (_, index) => (
                  <i key={index} />
                ))}
              </span>
              Som do mar
            </button>
          )}
          {!fatal && (
            <button
              ref={film}
              type="button"
              id="film"
              className="ml-film"
              aria-label={filmLabel}
              title={filmLabel}
              onClick={() => setChoice(wantsPlay ? "pause" : "play")}
            >
              <svg className="ml-film-timer" aria-hidden="true" viewBox="0 0 46 46">
                <circle cx="23" cy="23" r="22" pathLength={100} />
              </svg>
              {wantsPlay ? (
                <Pause aria-hidden="true" className="size-4" fill="currentColor" />
              ) : (
                <Play aria-hidden="true" className="ml-1 size-4" fill="currentColor" />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
