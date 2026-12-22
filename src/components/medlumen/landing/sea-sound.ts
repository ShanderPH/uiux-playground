"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type Graph = { context: AudioContext; gain: GainNode };

/**
 * "Som do mar": synthesized surf (filtered noise with a slow swell), as in the
 * prototype. Nothing is created until the first click, it starts muted, and
 * it stops for good whenever the tab is hidden. No files, no network.
 */
export function useSeaSound() {
  const graph = useRef<Graph | null>(null);
  const suspendTimer = useRef(0);
  /** Bumped by stop/hide: a start still awaiting resume() must not turn sound on. */
  const startToken = useRef(0);
  const wanted = useRef(false);
  const active = useRef(false);
  const [on, setOn] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  const stop = useCallback(() => {
    const current = graph.current;
    startToken.current += 1;
    wanted.current = false;
    setOn(false);
    if (!current) return;
    current.gain.gain.setTargetAtTime(0, current.context.currentTime, 0.12);
    window.clearTimeout(suspendTimer.current);
    suspendTimer.current = window.setTimeout(() => {
      if (!wanted.current && graph.current === current && current.context.state !== "closed") void current.context.suspend();
    }, 700);
  }, []);

  const toggle = useCallback(async () => {
    if (document.hidden || !active.current) return;
    // Record click intent synchronously: React state still says "off" while
    // the first resume is pending, including two clicks in the same frame.
    if (wanted.current) {
      stop();
      return;
    }
    wanted.current = true;
    if (!graph.current) {
      const Ctor =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) {
        wanted.current = false;
        setUnsupported(true);
        return;
      }
      const context = new Ctor();
      const gain = context.createGain();
      gain.gain.value = 0;
      gain.connect(context.destination);
      for (let layer = 0; layer < 2; layer++) {
        const buffer = context.createBuffer(1, context.sampleRate * (7 + layer), context.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        const source = context.createBufferSource();
        const filter = context.createBiquadFilter();
        const swell = context.createOscillator();
        const depth = context.createGain();
        source.buffer = buffer;
        source.loop = true;
        filter.type = "lowpass";
        filter.frequency.value = layer ? 360 : 730;
        filter.Q.value = 0.2;
        swell.frequency.value = layer ? 0.09 : 0.145;
        depth.gain.value = layer ? 220 : 480;
        swell.connect(depth).connect(filter.frequency);
        swell.start();
        source.connect(filter).connect(gain);
        source.start();
      }
      graph.current = { context, gain };
    }
    const { context, gain } = graph.current;
    window.clearTimeout(suspendTimer.current);
    const token = (startToken.current += 1);
    try {
      await context.resume();
    } catch {
      if (token === startToken.current) stop();
      return;
    }
    // An obsolete start never suspends a context owned by a newer start.
    if (token !== startToken.current || graph.current?.context !== context) return;
    // The tab (or the route) may have been hidden while resume() was pending.
    if (document.hidden || !active.current || !wanted.current) {
      stop();
      if (context.state !== "closed") void context.suspend();
      return;
    }
    gain.gain.setTargetAtTime(0.16, context.currentTime, 0.2);
    setOn(true);
  }, [stop]);

  // Hidden tab: stop (the user must click again to resume).
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stop();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [stop]);

  // Unmount, or <Activity> hiding the route: release the audio and report
  // "off", so the button and the sound agree on return (one click restarts).
  useLayoutEffect(
    () => {
      active.current = true;
      return () => {
        active.current = false;
        wanted.current = false;
        startToken.current += 1;
        window.clearTimeout(suspendTimer.current);
        void graph.current?.context.close();
        graph.current = null;
        setOn(false);
      };
    },
    [],
  );

  return { on, toggle, unsupported };
}
