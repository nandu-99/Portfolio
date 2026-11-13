"use client";

import { useState } from "react";
import { IconSchool, IconTrophy, IconBallTennis, IconCode } from "@tabler/icons-react";

const milestones = [
  { label: "Scholarship", category: "Reliance Foundation", title: "Undergraduate Scholar", text: "One of 5,000 scholars selected from 58,000+ applicants nationwide.", icon: IconTrophy, tone: "" },
  { label: "Coding", category: "Competitive programming", title: "LeetCode Knight", text: "1857 rating, 550+ problems solved, and a contest rank of 945 out of 36,481 participants.", icon: IconCode, tone: "is-coding" },
  { label: "GRiD", category: "Flipkart GRiD 8.0", title: "Round 3, individually", text: "Advanced to Round 3 of the national engineering challenge as an individual competitor.", icon: IconTrophy, tone: "is-challenge" },
  { label: "Cricket", category: "Beyond the laptop", title: "A cricketer, always.", text: "20+ tournaments across India and Sri Lanka, including HCA A2 and A3 Division Leagues.", icon: IconBallTennis, tone: "is-cricket" },
];

export function Highlights() {
  const [active, setActive] = useState(0);
  return <main className="dock3-highlights dock3-container dock3-main" id="highlights" aria-labelledby="highlights-heading"><div className="dock3-page-heading"><p className="dock3-eyebrow">Education &amp; achievements</p><h1 id="highlights-heading" tabIndex={-1}>Education &amp; Awards<span>.</span></h1><p>Learning, competing, and showing up beyond the classroom.</p></div><section className="dock3-education" aria-labelledby="education-heading"><IconSchool size={30} stroke={1.3}/><div><p className="dock3-eyebrow">2023 - 2027</p><h2 id="education-heading">B.Tech · Computer Science &amp; AI</h2><p>Newton School of Technology, Rishihood University</p></div><div className="dock3-gpa"><strong>9.66<small>/10</small></strong><span>CGPA</span></div></section><div className="dock3-milestone-selector" aria-label="Choose an achievement">{milestones.map((item, index) => <button key={item.label} aria-pressed={active === index} aria-controls={`milestone-${index}`} onClick={() => setActive(index)}>{item.label}</button>)}</div><div className="dock3-milestones">{milestones.map((item, index) => <article id={`milestone-${index}`} key={item.label} className={`dock3-milestone ${item.tone}`} data-selected={active === index}><item.icon size={24} stroke={1.4}/><p className="dock3-small-label">{item.category}</p><h2>{item.title}</h2><p>{item.text}</p></article>)}</div></main>;
}
