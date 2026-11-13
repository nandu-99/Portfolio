"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { IconArrowLeft } from "@tabler/icons-react";
import HeroDemo from "./demo-interactions";

type Screen = "home" | "about";

function screenFromHash(): Screen {
  return window.location.hash === "#about" ? "about" : "home";
}

export default function DemoShell({ about }: { about: ReactNode }) {
  const [screen, setScreen] = useState<Screen>("home");
  const [busy, setBusy] = useState(false);
  const current = useRef<Screen>("home");
  const transitioning = useRef(false);
  const pendingHistory = useRef<Screen | null>(null);
  const mounted = useRef(true);
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const restoreScroll = useRef<(() => void) | null>(null);

  const navigate = useCallback(async function transition(target: Screen, pushHistory = true) {
    if (transitioning.current) {
      if (!pushHistory) pendingHistory.current = target;
      return;
    }
    if (current.current === target) return;
    transitioning.current = true;
    setBusy(true);

    const applyScreen = () => {
      flushSync(() => setScreen(target));
      current.current = target;
      if (pushHistory && pendingHistory.current === null) {
        const url = `${window.location.pathname}${window.location.search}${target === "about" ? "#about" : ""}`;
        window.history.pushState(null, "", url);
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    restoreScroll.current = () => {
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    try {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce || !curtain.current) {
        applyScreen();
      } else {
        const cover = curtain.current.animate(
          [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
          { duration: 620, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" },
        );
        animations.current.push(cover);
        await cover.finished;
        if (!mounted.current) return;
        applyScreen();
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        if (!mounted.current || !curtain.current) return;
        const reveal = curtain.current.animate(
          [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }],
          { duration: 680, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" },
        );
        animations.current.push(reveal);
        cover.cancel();
        await reveal.finished;
      }
    } catch {
      // Finish navigation if the browser interrupts an animation.
      if (mounted.current && current.current !== target) applyScreen();
    } finally {
      animations.current.forEach(animation => animation.cancel());
      animations.current = [];
      restoreScroll.current?.();
      restoreScroll.current = null;
      transitioning.current = false;
      if (mounted.current) {
        flushSync(() => setBusy(false));
        const selector = current.current === "about" ? "#about-heading" : "[data-open-about]";
        content.current?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
        const historyTarget = pendingHistory.current ?? screenFromHash();
        pendingHistory.current = null;
        if (historyTarget !== current.current) void transition(historyTarget, false);
      }
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    const initialScreen = screenFromHash();
    current.current = initialScreen;
    setScreen(initialScreen);
    const handleHistory = () => { void navigate(screenFromHash(), false); };
    window.addEventListener("popstate", handleHistory);
    window.addEventListener("hashchange", handleHistory);
    return () => {
      mounted.current = false;
      window.removeEventListener("popstate", handleHistory);
      window.removeEventListener("hashchange", handleHistory);
      animations.current.forEach(animation => animation.cancel());
      restoreScroll.current?.();
    };
  }, [navigate]);

  return <div className="demo-experience-shell">
    <div ref={content} inert={busy} aria-busy={busy}>
      <div hidden={screen !== "home"}><HeroDemo onOpenAbout={() => { void navigate("about"); }} /></div>
      <div className="demo-about-screen" hidden={screen !== "about"}>
        <div className="about-back-row about-container">
          <a className="about-back" href="#home" onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); void navigate("home"); }} aria-label="Back to portrait"><IconArrowLeft size={17} stroke={1.6} />Back</a>
        </div>
        {about}
      </div>
    </div>
    <div ref={curtain} className="demo-curtain" data-active={busy} aria-hidden="true"><span>Vivekananda<span>.</span></span></div>
    <span className="demo-screen-status" role="status">{busy ? "Opening section" : screen === "about" ? "About section" : "Portrait section"}</span>
  </div>;
}
