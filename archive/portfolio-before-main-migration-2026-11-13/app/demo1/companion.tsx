"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { IconArrowUpRight, IconDownload, IconX } from "@tabler/icons-react";
import { resumeUrl, type StoryScreen } from "./story-types";

export default function Companion({ screen, leaning, onNavigate }: { screen: StoryScreen; leaning: boolean; onNavigate: (screen: StoryScreen) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const firstShortcut = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  function close() { setOpen(false); button.current?.focus(); }
  useEffect(() => { setOpen(false); }, [screen]);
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

  return <div ref={root} className="story-companion">
    <motion.button key={screen} ref={button} className="story-companion-button" aria-label="Seam, your cricket-ball guide. Open shortcuts." aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? "seam-shortcuts" : undefined} onClick={() => setOpen(value => !value)} initial={reduce ? false : { y: 0, rotate: 0 }} animate={reduce ? undefined : { y: [0, -14, 0], rotate: leaning ? -9 : 0 }} transition={{ y: { duration: .55, ease: [.22, 1, .36, 1] }, rotate: { duration: .25 } }} whileHover={reduce ? undefined : { scale: 1.07 }} whileTap={reduce ? undefined : { scale: .96 }}><Image src="/seam-cricket-mascot.png" alt="" width={112} height={112} sizes="90px" priority/><span className="story-companion-tooltip">Meet Seam</span></motion.button>
    {open && <div className="story-shortcuts" id="seam-shortcuts" role="dialog" aria-labelledby="seam-title"><button className="story-shortcuts-close" onClick={close} aria-label="Close shortcuts"><IconX size={17}/></button><span className="story-small-label">Meet Seam</span><h2 id="seam-title">A little help?</h2><p>I know a few shortcuts.</p><button ref={firstShortcut} onClick={() => visit("projects")}>Show me your best project<IconArrowUpRight size={17}/></button><a href={resumeUrl} download onClick={() => setOpen(false)}>Download the resume<IconDownload size={17}/></a><button onClick={() => visit("contact")}>Get in touch<IconArrowUpRight size={17}/></button></div>}
  </div>;
}
