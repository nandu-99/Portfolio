"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { StoryScreen } from "./story-types";
import { IconArrowDownLeft, IconArrowUpRight, IconSparkle } from "@tabler/icons-react";

export default function StoryHero({ onNavigate }: { onNavigate: (screen: StoryScreen) => void }) {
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
    <main className="story-hero-demo" data-name-front={nameInFront} data-entrance-ready={fontsReady && portraitReady} aria-label="Vivekananda’s portfolio hero">
      <div className="story-hero-meta"><a className="story-hero-about-label" data-open-about href="#about" aria-controls="about" onClick={event => { if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return; event.preventDefault(); onNavigate("about"); }}>A little about me</a><p className="story-hero-open"><span />Open to opportunities</p></div>
      <div className="story-hero-portrait-halo" aria-hidden="true" />
      <div className="story-hero-portrait" aria-hidden="true">
        <div className="story-hero-portrait-reveal">
          <div className="story-hero-portrait-motion">
            <Image src="/vivekananda-cutout.png" alt="" fill priority sizes="(max-width: 1050px) 100vw, 66vw" className="story-hero-cutout" onLoad={() => setPortraitReady(true)} onError={() => setPortraitReady(true)} />
          </div>
        </div>
      </div>

      <h1 className="story-hero-name" onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(true); }} onPointerLeave={() => setHovered(false)}>
        <button type="button" aria-label="Vivekananda Pottabathini. Bring my name in front of my portrait." aria-pressed={nameInFront} aria-describedby="story-hero-name-hint" onFocus={event => setFocused(event.currentTarget.matches(":focus-visible"))} onBlur={() => setFocused(false)} onClick={() => { if (window.matchMedia("(hover: none)").matches) setTapped(value => !value); }} onKeyDown={event => { if (event.key === "Escape") { setTapped(false); event.currentTarget.blur(); } }}>
          <span className="story-hero-name-first">VIVEKANANDA</span>
        </button>
      </h1>

      <div className="story-hero-note story-hero-note-builder"><strong>Full-stack developer</strong><span>From the first idea to production.</span></div>
      <div className="story-hero-note story-hero-note-impact"><strong>Built for real people.</strong><span>~50K visitors. One cricket platform.</span></div>
      <div className="story-hero-note story-hero-note-reliability"><strong>Problem solver</strong><span>50+ user applications debugged.</span></div>
      <div className="story-hero-note story-hero-note-cricket"><strong>Cricketer at heart</strong><span>Still chasing the next good innings.</span></div>
      <p id="story-hero-name-hint" className="story-hero-hover-hint"><span className="story-hero-desktop-hint">hover my name</span><span className="story-hero-touch-hint">tap my name</span><IconArrowDownLeft size={37} stroke={1.5} /></p>

      <IconSparkle className="story-hero-spark story-hero-spark-one" aria-hidden="true" stroke={1} fill="currentColor" />
      <IconSparkle className="story-hero-spark story-hero-spark-two" aria-hidden="true" stroke={1} fill="currentColor" />
      <IconSparkle className="story-hero-spark story-hero-spark-three" aria-hidden="true" stroke={1} fill="currentColor" />
      <div className="story-hero-bottom">
        <p className="story-hero-intro">
          <span className="story-hero-intro-lead">Building useful things for the web.</span>
          <span className="story-hero-intro-body">Thoughtful interfaces, solid systems,<br className="story-hero-desktop-break"/> and a little curiosity.</span>
        </p>
        <a className="story-hero-contact" href="#contact" onClick={event => { event.preventDefault(); onNavigate("contact"); }}>Have something in mind?<span>Let’s build it <IconArrowUpRight size={24} stroke={1.5} /></span></a>
      </div>
      <p className="story-hero-surname">Pottabathini Vivekananda</p>
    </main>
  );
}
