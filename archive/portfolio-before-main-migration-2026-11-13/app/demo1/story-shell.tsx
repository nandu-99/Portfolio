"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { motion, MotionConfig } from "motion/react";
import { IconArrowRight, IconDownload, IconMenu2, IconX } from "@tabler/icons-react";
import StoryHero from "./hero";
import Companion from "./companion";
import Projects from "./projects";
import Contact from "./contact";
import { resumeUrl, screenFromHash, screenLabel, storySections, type StoryScreen } from "./story-types";

const nextScreen: Record<Exclude<StoryScreen, "home">, StoryScreen> = { about: "projects", projects: "experience", experience: "highlights", highlights: "contact", contact: "home" };

export default function StoryShell({ about, experience, highlights }: { about: ReactNode; experience: ReactNode; highlights: ReactNode }) {
  const [screen, setScreen] = useState<StoryScreen>("home");
  const [targetLabel, setTargetLabel] = useState("Intro");
  const [busy, setBusy] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<StoryScreen | null>(null);
  const [projectVisit, setProjectVisit] = useState(0);
  const current = useRef<StoryScreen>("home");
  const transitioning = useRef(false);
  const pendingHistory = useRef<StoryScreen | null>(null);
  const mounted = useRef(true);
  const curtain = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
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
        const id = current.current === "about" ? "story-about-heading" : `${current.current}-heading`;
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
    const initial = screenFromHash();
    current.current = initial;
    setScreen(initial);
    const history = () => { void navigate(screenFromHash(), false); };
    window.addEventListener("popstate", history);
    window.addEventListener("hashchange", history);
    return () => { mounted.current = false; window.removeEventListener("popstate", history); window.removeEventListener("hashchange", history); animations.current.forEach(animation => animation.cancel()); restoreScroll.current?.(); };
  }, [navigate]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const closeOnDesktop = () => { if (!mobile.matches) menu.current?.close(); };
    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  function go(target: StoryScreen) { menu.current?.close(); setHoveredSection(null); if (target === "projects") setProjectVisit(value => value + 1); void navigate(target); }
  const activeNav = screen === "about" ? "home" : screen;
  const companionSection = hoveredSection ?? activeNav;
  const companionIndex = storySections.findIndex(item => item.id === companionSection);

  return <MotionConfig reducedMotion="user"><div className="story-experience-shell story-app" data-screen={screen} style={{ "--companion-index": companionIndex - 2 } as CSSProperties}>
    <a className="story-skip" href="#story-content">Skip to content</a>
    <aside className="story-rail" aria-label="Portfolio navigation">
      <nav className="story-rail-links" aria-label="Explore the portfolio">{storySections.map(item => <a key={item.id} href={`#${item.id}`} onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); go(item.id); }} onMouseEnter={() => setHoveredSection(item.id)} onMouseLeave={() => setHoveredSection(null)} onFocus={() => setHoveredSection(item.id)} onBlur={() => setHoveredSection(null)} aria-current={activeNav === item.id ? "page" : undefined}><span>{item.label}</span>{activeNav === item.id && <motion.i layoutId="story-nav-marker" transition={{ type: "spring", stiffness: 340, damping: 32 }}/>}</a>)}</nav>
      <a className="story-rail-resume" href={resumeUrl} download><IconDownload size={21} stroke={1.5}/><span>Resume</span></a>
    </aside>

    <div className="story-stage" id="story-content" tabIndex={-1} ref={content} inert={busy} aria-busy={busy}>
      <div hidden={screen !== "home"}><StoryHero onNavigate={go}/></div>
      <div className="story-about-screen story-content-view" hidden={screen !== "about"}>{about}</div>
      <div className="story-content-view" hidden={screen !== "projects"}><Projects key={projectVisit}/></div>
      <div className="story-content-view" hidden={screen !== "experience"}>{experience}</div>
      <div className="story-content-view" hidden={screen !== "highlights"}>{highlights}</div>
      <div className="story-content-view" hidden={screen !== "contact"}><Contact/></div>
      {screen !== "home" && <div className="story-next story-container"><span>Keep exploring</span><button onClick={() => go(nextScreen[screen])}>{screenLabel(nextScreen[screen])}<IconArrowRight size={20} stroke={1.5}/></button></div>}
    </div>

    <div ref={curtain} className="story-curtain" data-active={busy} aria-hidden="true"><span>{targetLabel}<span>.</span></span></div>
    <Companion screen={screen} leaning={hoveredSection !== null} onNavigate={go}/>
    <button className="story-explore-button" onClick={() => menu.current?.showModal()} aria-haspopup="dialog"><IconMenu2 size={18}/><span>Explore</span><span className="story-mobile-current">{screenLabel(screen)}</span></button>
    <dialog className="story-mobile-menu" ref={menu} aria-labelledby="story-menu-title" onClick={event => { if (event.target === event.currentTarget) menu.current?.close(); }}><div className="story-mobile-menu-inner"><div className="story-menu-header"><h2 id="story-menu-title">Where to?</h2><button onClick={() => menu.current?.close()} aria-label="Close menu"><IconX size={23}/></button></div><nav aria-label="Mobile portfolio navigation">{storySections.map(item => <a key={item.id} href={`#${item.id}`} onClick={event => { event.preventDefault(); go(item.id); }} aria-current={activeNav === item.id ? "page" : undefined}>{item.label}<IconArrowRight size={21}/></a>)}</nav><a className="story-menu-resume" href={resumeUrl} download>Download resume<IconDownload size={18}/></a></div></dialog>
    <span className="story-screen-status" role="status">{busy ? `Opening ${targetLabel}` : `${screenLabel(screen)} section`}</span>
  </div></MotionConfig>;
}
