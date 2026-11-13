"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconArrowUpRight, IconDownload, IconX } from "@tabler/icons-react";
import { resumeUrl, type StoryScreen } from "./story-types";

type CompanionProps = { screen: StoryScreen; leaning: boolean; onNavigate: (screen: StoryScreen) => void };

export default function Companion(props: CompanionProps) {
  return <SpinnyCompanion key={props.screen} {...props}/>;
}

function SpinnyCompanion({ screen, leaning, onNavigate }: CompanionProps) {
  const [open, setOpen] = useState(false);
  const [welcoming, setWelcoming] = useState(false);
  const [hop, setHop] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const firstShortcut = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  function close() { setOpen(false); button.current?.focus(); }
  useEffect(() => {
    if (screen !== "home") return;
    const storageKey = "portfolio-spinny-welcomed";
    let alreadyWelcomed = false;
    try { alreadyWelcomed = Boolean(sessionStorage.getItem(storageKey)); } catch { /* Storage is optional. */ }
    let startTimer: ReturnType<typeof setTimeout> | undefined;
    let scheduled = false;
    const hero = document.querySelector(".dock3-hero-demo");
    if (!hero) return;
    const greet = () => {
      if (scheduled || hero.getAttribute("data-entrance-ready") !== "true") return;
      scheduled = true;
      // The final hero copy finishes at 3.2s; give Spinny the next beat.
      startTimer = setTimeout(() => {
        if (!reduce) setHop(value => value + 1);
        if (!alreadyWelcomed) {
          try { sessionStorage.setItem(storageKey, "true"); } catch { /* Storage is optional. */ }
          setWelcoming(true);
        }
      }, reduce ? 150 : 3350);
    };
    const observer = new MutationObserver(greet);
    observer.observe(hero, { attributes: true, attributeFilter: ["data-entrance-ready"] });
    greet();
    return () => { observer.disconnect(); clearTimeout(startTimer); };
  }, [screen, reduce]);
  useEffect(() => {
    if (!welcoming) return;
    const timer = setTimeout(() => setWelcoming(false), 3400);
    return () => clearTimeout(timer);
  }, [welcoming]);
  useEffect(() => {
    if (!open) return;
    firstShortcut.current?.focus();
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  function visit(target: StoryScreen) { setOpen(false); onNavigate(target); }
  function replayHop() { if (!reduce) setHop(value => value + 1); }

  return <div ref={root} className="dock3-companion" data-welcoming={welcoming && !open} data-open={open}>
    <AnimatePresence>{welcoming && !open && <motion.div className="dock3-spinny-greeting" aria-hidden="true" initial={reduce ? false : { opacity: 0, x: 7 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : .25 }}><span>Hi, I’m Spinny!</span><small>Try my shortcuts.</small></motion.div>}</AnimatePresence>
    <motion.button ref={button} className="dock3-companion-button" aria-label="Spinny, your cricket-ball guide. Open shortcuts." aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? "dock3-spinny-shortcuts" : undefined} onClick={() => { replayHop(); setWelcoming(false); setOpen(value => !value); }} onPointerEnter={event => { if (event.pointerType !== "touch") replayHop(); }} onFocus={event => { if (event.currentTarget.matches(":focus-visible")) replayHop(); }} initial={false} animate={{ rotate: reduce ? 0 : leaning ? -6 : 0 }} transition={{ duration: .25 }} whileHover={reduce ? undefined : { scale: 1.04 }} whileTap={reduce ? undefined : { scale: .96 }}><span className="dock3-spinny-ground" aria-hidden="true"/><span key={hop} className="dock3-spinny-body" data-hopping={hop > 0}><Image src="/seam-cricket-mascot.png" alt="" width={112} height={112} sizes="90px" priority/></span><span className="dock3-companion-tooltip">Need a shortcut?</span></motion.button>
    {open && <div className="dock3-shortcuts" id="dock3-spinny-shortcuts" role="dialog" aria-labelledby="dock3-spinny-title"><button className="dock3-shortcuts-close" onClick={close} aria-label="Close shortcuts"><IconX size={17}/></button><span className="dock3-small-label">Meet Spinny</span><h2 id="dock3-spinny-title">A little help?</h2><p>I know a few shortcuts.</p><button ref={firstShortcut} onClick={() => visit("projects")}>Show me your best project<IconArrowUpRight size={17}/></button><a href={resumeUrl} download onClick={() => setOpen(false)}>Download the resume<IconDownload size={17}/></a><button onClick={() => visit("contact")}>Get in touch<IconArrowUpRight size={17}/></button></div>}
  </div>;
}
