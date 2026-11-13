"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { IconArrowUpRight, IconArrowRight, IconSql } from "@tabler/icons-react";
import { experiences, skills, monthCount, monthLabel } from "./experience-data";

function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number, count: number, select: (index: number) => void, prefix: string) {
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : (index + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1) + count) % count;
  select(next);
  document.getElementById(`${prefix}-${next}`)?.focus();
}

export function Experience() {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(0);
  const company = experiences[active];
  return <main className="dock3-experience dock3-container dock3-main work-section" id="experience" aria-labelledby="experience-heading">
    <div className="dock3-page-heading"><p className="dock3-eyebrow">The work so far</p><h1 id="experience-heading" tabIndex={-1}>Experience &amp; skills<span>.</span></h1><p>Small teams, hands-on work, and real ownership.</p></div>
    <div className="work-tabs" role="tablist" aria-label="Experience and skills">{["Experience", "Skills"].map((label, index) => <button key={label} role="tab" id={`work-tab-${index}`} aria-controls={`work-panel-${index}`} aria-selected={tab === index} tabIndex={tab === index ? 0 : -1} onClick={() => setTab(index)} onKeyDown={event => tabKey(event, index, 2, setTab, "work-tab")}>{label}<span>{index === 0 ? "03" : "22"}</span></button>)}</div>
    <section id="work-panel-0" role="tabpanel" aria-labelledby="work-tab-0" hidden={tab !== 0}>
      <div className="work-layout">
        <div className="work-companies" role="tablist" aria-label="Choose a company">{experiences.map((item, index) => <button key={item.id} role="tab" id={`work-company-${index}`} aria-controls={`work-company-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => tabKey(event, index, experiences.length, setActive, "work-company")}><strong>{item.company}</strong><span>{monthLabel(item.start)} – {monthLabel(item.end)}</span><small>{monthCount(item.start, item.end)} months</small><IconArrowRight size={17} aria-hidden="true"/></button>)}</div>
        {experiences.map((item, index) => <article key={item.id} className="work-detail" id={`work-company-panel-${index}`} role="tabpanel" aria-labelledby={`work-company-${index}`} hidden={active !== index} tabIndex={0}>
          <header className="work-heading"><a className={`work-logo work-logo-${item.id}`} href={item.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.company} website (opens in new tab)`}><Image src={`/portfolio-assets/companies/${item.logo}`} width={72} height={72} alt={`${item.company} logo`}/><IconArrowUpRight size={13} aria-hidden="true"/></a><div><a className="work-company-link" href={item.website} target="_blank" rel="noopener noreferrer">{item.company}<IconArrowUpRight size={15} aria-hidden="true"/></a><h2>{item.title}</h2><p className="work-location">{item.location}</p></div></header>
          <p className="work-summary">{item.summary}</p>
          {item.highlights.length > 0 && <ul className="work-highlights" aria-label="Experience highlights">{item.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}
          <div className="work-contributions">{item.groups.map(group => <section key={group.title}><h3>{group.title}</h3><ul>{group.points.map(point => <li key={point}>{point}</li>)}</ul></section>)}</div>
        </article>)}
      </div>
    </section>
    <section id="work-panel-1" role="tabpanel" aria-labelledby="work-tab-1" hidden={tab !== 1} tabIndex={0}>
      <div className="skill-intro"><h2>What I work with.</h2></div>
      <ul className="skill-grid" aria-label="Technical skills">{skills.map(([label, icon]) => <li key={label}>{icon === "sql" ? <IconSql size={25} stroke={1.5} aria-hidden="true"/> : <Image src={`/portfolio-assets/skills/${icon}.svg`} width={25} height={25} alt="" aria-hidden="true"/>}<span>{label}</span></li>)}</ul>
    </section>
    <span className="work-announcement" aria-live="polite">{tab === 0 ? `${company.company} experience selected` : "Skills selected"}</span>
  </main>;
}
