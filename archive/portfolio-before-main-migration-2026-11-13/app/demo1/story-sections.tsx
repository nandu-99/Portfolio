"use client";

import { useState } from "react";
import { IconSchool, IconTrophy, IconBallTennis, IconCode, IconArrowRight } from "@tabler/icons-react";

const roles = [
  { company: "Emergent", role: "AI Agent Reliability Engineer", date: "Apr - May 2026", summary: "Making AI-built applications more dependable.", points: ["Debugged 50+ user applications, resolving API, schema, and deployment issues and validating fixes with users.", "Fixed GitHub branch synchronization and idempotency bugs in the backend.", "Built Dentsu’s interactive canvas-style evaluation site in 48 hours."] },
  { company: "Zuvees", role: "Software Development Engineer", date: "Jan - Dec 2025", summary: "A founding tech-team role, from storefront to operations.", points: ["Built the order and operations platform from scratch, with schemas, backend APIs, and access control for four teams.", "Rebuilt the Shopify storefront, raising the mobile Lighthouse score from 40 to 85.", "Reduced order tracking time by 40%. Moved analytics server-side, raising purchase accuracy from 60% to 90%.", "Guided three interns on NPS and rider-tracking modules."] },
  { company: "MoveInSync", role: "Frontend Developer", date: "Jun - Aug 2024", summary: "Building interfaces for everyday transport operations.", points: ["Developed dynamic nested forms, responsive layouts, live validation, and API integrations.", "Rebuilt 30+ employee-profile fields to improve transport safety checks and compliance."] },
];

function Toolkit() {
  return <section className="story-toolkit" aria-labelledby="toolkit-heading"><p className="story-eyebrow">The tools behind the work</p><h2 id="toolkit-heading">Skills</h2><div className="story-toolkit-groups"><div><h3>Interfaces</h3><p>React, Next.js, TypeScript, JavaScript, Tailwind CSS</p></div><div><h3>Systems &amp; data</h3><p>Node.js, Express, FastAPI, PostgreSQL, MongoDB, Redis</p></div><div><h3>Deployment</h3><p>AWS, Docker, GitHub Actions, Git</p></div></div></section>;
}

export function Experience() {
  const [active, setActive] = useState(0);
  const [mobileView, setMobileView] = useState("experience");
  const role = roles[active];
  return <main className="story-experience story-container story-main" id="experience" aria-labelledby="experience-heading"><div className="story-page-heading"><p className="story-eyebrow">The work so far</p><h1 id="experience-heading" tabIndex={-1}>Experience &amp; skills<span>.</span></h1><p>Small teams, hands-on work, and real ownership.</p></div><div className="story-experience-switch" aria-label="Choose experience or skills"><button aria-pressed={mobileView === "experience"} onClick={() => setMobileView("experience")}>Experience</button><button aria-pressed={mobileView === "skills"} onClick={() => setMobileView("skills")}>Skills</button></div><div className="story-experience-layout" data-mobile-view={mobileView}><div className="story-role-selector" role="tablist" aria-label="Choose a role">{roles.map((item, index) => <button key={item.company} role="tab" id={`role-tab-${index}`} aria-selected={active === index} aria-controls="story-role-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => { if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) { event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? roles.length - 1 : (active + (event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1) + roles.length) % roles.length; setActive(next); document.getElementById(`role-tab-${next}`)?.focus(); } }}><strong>{item.company}</strong><span>{item.date}</span><IconArrowRight size={17}/></button>)}</div><article id="story-role-panel" className="story-role-panel" role="tabpanel" aria-labelledby={`role-tab-${active}`} tabIndex={0}><span className="story-small-label">{role.date}</span><h2>{role.role}</h2><p className="story-role-summary">{role.summary}</p><ul>{role.points.map(point => <li key={point}>{point}</li>)}</ul></article><Toolkit/></div></main>;
}

const milestones = [
  { label: "Scholarship", category: "Reliance Foundation", title: "Undergraduate Scholar", text: "One of 5,000 scholars selected from 58,000+ applicants nationwide.", icon: IconTrophy, tone: "" },
  { label: "Coding", category: "Competitive programming", title: "LeetCode Knight", text: "1857 rating, 550+ problems solved, and a contest rank of 945 out of 36,481 participants.", icon: IconCode, tone: "is-coding" },
  { label: "GRiD", category: "Flipkart GRiD 8.0", title: "Round 3, individually", text: "Advanced to Round 3 of the national engineering challenge as an individual competitor.", icon: IconTrophy, tone: "is-challenge" },
  { label: "Cricket", category: "Beyond the laptop", title: "A cricketer, always.", text: "20+ tournaments across India and Sri Lanka, including HCA A2 and A3 Division Leagues.", icon: IconBallTennis, tone: "is-cricket" },
];

export function Highlights() {
  const [active, setActive] = useState(0);
  return <main className="story-highlights story-container story-main" id="highlights" aria-labelledby="highlights-heading"><div className="story-page-heading"><p className="story-eyebrow">Education &amp; achievements</p><h1 id="highlights-heading" tabIndex={-1}>Highlights<span>.</span></h1><p>Learning, competing, and showing up beyond the classroom.</p></div><section className="story-education" aria-labelledby="education-heading"><IconSchool size={30} stroke={1.3}/><div><p className="story-eyebrow">2023 - 2027</p><h2 id="education-heading">Computer Science &amp; AI</h2><p>Newton School of Technology, Rishihood University</p></div><div className="story-gpa"><strong>9.66<small>/10</small></strong><span>CGPA</span></div></section><div className="story-milestone-selector" aria-label="Choose an achievement">{milestones.map((item, index) => <button key={item.label} aria-pressed={active === index} aria-controls={`milestone-${index}`} onClick={() => setActive(index)}>{item.label}</button>)}</div><div className="story-milestones">{milestones.map((item, index) => <article id={`milestone-${index}`} key={item.label} className={`story-milestone ${item.tone}`} data-selected={active === index}><item.icon size={24} stroke={1.4}/><p className="story-small-label">{item.category}</p><h2>{item.title}</h2><p>{item.text}</p></article>)}</div></main>;
}
