"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IconArrowDownLeft, IconArrowUpRight, IconSparkle } from "@tabler/icons-react";

export default function DockHero({ onOpenAbout }: { onOpenAbout: () => void }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [portraitReady, setPortraitReady] = useState(false);
  const nameInFront = hovered || focused || tapped;

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setFontsReady(true);
    });
    return () => { active = false; };
  }, []);

  return (
    <main className="dock3-hero-demo" data-name-front={nameInFront} data-entrance-ready={fontsReady && portraitReady} aria-label="Vivekananda’s portfolio hero">
      <div className="dock3-hero-meta"><a className="dock3-hero-about-label" data-open-about href="#about" aria-controls="about" onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onOpenAbout(); }}>A little about me</a><p className="dock3-hero-open"><span />Open to opportunities</p></div>
      <div className="dock3-hero-portrait-halo" aria-hidden="true" />
      <div className="dock3-hero-portrait" aria-hidden="true">
        <div className="dock3-hero-portrait-reveal">
          <div className="dock3-hero-portrait-motion">
            <Image src="/vivekananda-cutout.png" alt="" fill priority sizes="(max-width: 1050px) 100vw, 66vw" className="dock3-hero-cutout" onLoad={() => setPortraitReady(true)} onError={() => setPortraitReady(true)} />
          </div>
        </div>
      </div>

      <h1 className="dock3-hero-name" onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(true); }} onPointerLeave={() => setHovered(false)}>
        <button type="button" aria-label="Vivekananda Pottabathini. Bring my name in front of my portrait." aria-pressed={nameInFront} aria-describedby="dock3-hero-name-hint" onFocus={event => setFocused(event.currentTarget.matches(":focus-visible"))} onBlur={() => setFocused(false)} onClick={() => { if (window.matchMedia("(hover: none)").matches) setTapped(value => !value); }} onKeyDown={event => { if (event.key === "Escape") { setTapped(false); event.currentTarget.blur(); } }}>
          <span className="dock3-hero-name-first">VIVEKANANDA</span>
        </button>
      </h1>

      <div className="dock3-hero-note dock3-hero-note-builder"><strong>Full-stack developer</strong><span>From the first idea to production.</span></div>
      <div className="dock3-hero-note dock3-hero-note-impact"><strong>Built for real people.</strong><span>~50K visitors. One cricket platform.</span></div>
      <div className="dock3-hero-note dock3-hero-note-reliability"><strong>Problem solver</strong><span>50+ user applications debugged.</span></div>
      <div className="dock3-hero-note dock3-hero-note-cricket"><strong>Cricketer at heart</strong><span>Still chasing the next good innings.</span></div>
      <p id="dock3-hero-name-hint" className="dock3-hero-hover-hint"><span className="dock3-hero-desktop-hint">hover my name</span><span className="dock3-hero-touch-hint">tap my name</span><IconArrowDownLeft size={37} stroke={1.5} /></p>

      <IconSparkle className="dock3-hero-spark dock3-hero-spark-one" aria-hidden="true" stroke={1} fill="currentColor" />
      <IconSparkle className="dock3-hero-spark dock3-hero-spark-two" aria-hidden="true" stroke={1} fill="currentColor" />
      <IconSparkle className="dock3-hero-spark dock3-hero-spark-three" aria-hidden="true" stroke={1} fill="currentColor" />
      <div className="dock3-hero-bottom">
        <p className="dock3-hero-intro">
          <span className="dock3-hero-intro-lead">Building useful things for the web.</span>
          <span className="dock3-hero-intro-body">Thoughtful interfaces, solid systems,<br className="dock3-hero-desktop-break"/> and a little curiosity.</span>
        </p>
        <a className="dock3-hero-contact" href="mailto:vivekananda.99666@gmail.com">Have something in mind?<span>Let’s build it <IconArrowUpRight size={24} stroke={1.5} /></span></a>
      </div>
      <p className="dock3-hero-surname">Pottabathini Vivekananda</p>
    </main>
  );
}
