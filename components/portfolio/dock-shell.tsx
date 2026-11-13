"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "motion/react";
import { IconDownload, IconHome2, IconLayoutGrid, IconBriefcase2, IconAward, IconMail } from "@tabler/icons-react";
import DockHero from "./hero";
import { FloatingDock, type DockItem } from "./floating-dock";
import Companion from "./companion";
import Projects from "./projects";
import Contact from "./contact";
import { resumeUrl, screenFromHash, screenLabel, storySections, type StoryScreen } from "./story-types";

export default function DockShell({ about, experience, highlights }: { about: ReactNode; experience: ReactNode; highlights: ReactNode }) {
  const [screen, setScreen] = useState<StoryScreen>("home");
  const [targetLabel, setTargetLabel] = useState("Intro");
  const [busy, setBusy] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [projectVisit, setProjectVisit] = useState(0);
  const current = useRef<StoryScreen>("home");
  const transitioning = useRef(false);
  const pendingHistory = useRef<StoryScreen | null>(null);
  const mounted = useRef(true);
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const restoreScroll = useRef<(() => void) | null>(null);

  const navigate = useCallback(async function transition(target: StoryScreen, pushHistory = true) {
    if (transitioning.current) { if (!pushHistory) pendingHistory.current = target; return; }
    if (current.current === target) return;
    transitioning.current = true;
    setBusy(true);
    setTargetLabel(screenLabel(target));
    const applyScreen = () => {
      flushSync(() => setScreen(target));
      current.current = target;
      if (pushHistory && pendingHistory.current === null) window.history.pushState(null, "", `${window.location.pathname}${window.location.search}${target === "home" ? "" : `#${target}`}`);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    restoreScroll.current = () => { document.documentElement.style.overflow = htmlOverflow; document.body.style.overflow = bodyOverflow; };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !curtain.current) applyScreen();
      else {
        const cover = curtain.current.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], { duration: 540, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" });
        animations.current.push(cover);
        await cover.finished;
        if (!mounted.current) return;
        applyScreen();
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        if (!mounted.current || !curtain.current) return;
        const reveal = curtain.current.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], { duration: 620, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" });
        animations.current.push(reveal);
        cover.cancel();
        await reveal.finished;
      }
    } catch { if (mounted.current && current.current !== target) applyScreen(); }
    finally {
      animations.current.forEach(animation => animation.cancel());
      animations.current = [];
      restoreScroll.current?.();
      restoreScroll.current = null;
      transitioning.current = false;
      if (mounted.current) {
        flushSync(() => setBusy(false));
        const id = current.current === "about" ? "dock3-about-heading" : `${current.current}-heading`;
        const heading = current.current === "home" ? content.current?.querySelector<HTMLElement>("[data-open-about]") : content.current?.querySelector<HTMLElement>(`#${id}`);
        heading?.focus({ preventScroll: true });
        const historyTarget = pendingHistory.current ?? screenFromHash();
        pendingHistory.current = null;
        if (historyTarget !== current.current) void transition(historyTarget, false);
      }
    }
  }, []);

  useEffect(() => {
    mounted.current = true;
    // Read the browser-only fragment after hydration, before the entrance reveal.
    const initialFrame = requestAnimationFrame(() => {
      if (transitioning.current) return;
      const initial = screenFromHash();
      current.current = initial;
      setScreen(initial);
    });
    const history = () => { cancelAnimationFrame(initialFrame); void navigate(screenFromHash(), false); };
    window.addEventListener("popstate", history);
    window.addEventListener("hashchange", history);
    return () => { mounted.current = false; cancelAnimationFrame(initialFrame); window.removeEventListener("popstate", history); window.removeEventListener("hashchange", history); animations.current.forEach(animation => animation.cancel()); restoreScroll.current?.(); };
  }, [navigate]);

  function go(target: StoryScreen) {
    if (target === "projects") setProjectVisit(value => value + 1);
    void navigate(target);
  }
  const activeNav = screen === "about" ? "home" : screen;
  const icons = { home: IconHome2, projects: IconLayoutGrid, experience: IconBriefcase2, highlights: IconAward, contact: IconMail };
  const items: DockItem[] = storySections.map(item => {
    const Icon = icons[item.id];
    return { title: item.label, icon: <Icon className="dock3-icon-svg" stroke={1.6}/>, href: `#${item.id}`, active: activeNav === item.id, onSelect: () => go(item.id) };
  });
  items.push({ title: "Resume", icon: <IconDownload className="dock3-icon-svg" stroke={1.6}/>, href: resumeUrl, download: true });

  return <MotionConfig reducedMotion="user"><div className="dock3-experience-shell dock3-app" data-screen={screen}>
    <a className="dock3-skip" href="#dock3-content">Skip to content</a>
    <div className="dock3-stage" id="dock3-content" tabIndex={-1} ref={content} inert={busy} aria-busy={busy}>
      <div hidden={screen !== "home"}><DockHero onOpenAbout={() => go("about")}/></div>
      <div className="dock3-about-screen dock3-content-view" hidden={screen !== "about"}>{about}</div>
      <div className="dock3-content-view" hidden={screen !== "projects"}><Projects key={projectVisit}/></div>
      <div className="dock3-content-view" hidden={screen !== "experience"}>{experience}</div>
      <div className="dock3-content-view" hidden={screen !== "highlights"}>{highlights}</div>
      <div className="dock3-content-view" hidden={screen !== "contact"}><Contact/></div>
    </div>
    <div ref={curtain} className="dock3-curtain" data-active={busy} aria-hidden="true"><span>{targetLabel}<span>.</span></span></div>
    <nav className="dock3-navigation" aria-label="Portfolio floating dock"><FloatingDock items={items} onHoverChange={setHovered}/></nav>
    <Companion screen={screen} leaning={hovered} onNavigate={go}/>
    <span className="dock3-screen-status" role="status">{busy ? `Opening ${targetLabel}` : `${screenLabel(screen)} section`}</span>
  </div></MotionConfig>;
}
