"use client";

import { useState } from "react";
import Image from "next/image";
import { CurtainLink } from "./route-curtain";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconArrowRight, IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";

const projects = [
  { id: "tcl", name: "Telangana Champions League", short: "Cricket, connected.", category: "Full-stack platform", image: "/tcl.png", problem: "Bring player registrations, payments, and tournament operations together in one place.", build: "Built the platform end to end and deployed on AWS, with payment verification, Redis caching, rate limiting, and an admin dashboard.", outcome: "~50K unique visitors, 12K+ player logins, and ₹16L+ in registration payments.", tech: ["AWS", "Razorpay", "Redis"], live: "https://tclt20.co.in", code: "https://github.com/nandu-99/telangana-champions-league" },
  { id: "prep", name: "PrepLoom", short: "Make prep make sense.", category: "Learning platform", image: "/preploom.png", problem: "Make technical interview preparation easier to navigate, revise, and understand.", build: "Built ranked search, question practice, saved progress, and interactive algorithm explanations with step-by-step playback.", outcome: "7 subjects, 3 study modes, and 5 interactive algorithm visualizations.", tech: ["Ranked search", "Visualizations", "Saved progress"], live: "https://preploom.vercel.app", code: "https://github.com/nandu-99/PrepLoom" },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const project = projects[active];
  const reduce = useReducedMotion();
  return <main className="dock3-projects dock3-container dock3-main" aria-labelledby="projects-heading" id="projects"><div className="dock3-project-heading-row"><div className="dock3-page-heading"><p className="dock3-eyebrow">Selected work</p><h1 id="projects-heading" tabIndex={-1}>Things I’ve built<span>.</span></h1><p>A couple of things I took all the way to production.</p></div><div className="dock3-all-projects-action"><CurtainLink href="/projects" label="All projects">View all projects<IconArrowUpRight size={18} aria-hidden="true"/></CurtainLink></div></div>
    <div className="dock3-project-layout"><div className="dock3-project-selector" role="tablist" aria-label="Choose a project">{projects.map((item, index) => <button key={item.id} role="tab" id={`project-tab-${item.id}`} aria-selected={active === index} aria-controls="dock3-project-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => { if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) { event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? projects.length - 1 : (active + (event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1) + projects.length) % projects.length; setActive(next); document.getElementById(`project-tab-${projects[next].id}`)?.focus(); } }}><span>{item.category}</span><strong>{item.name}</strong><IconArrowRight size={19}/></button>)}</div>
      <div id="dock3-project-panel" role="tabpanel" aria-labelledby={`project-tab-${project.id}`} tabIndex={0}><AnimatePresence mode="wait" initial={false}><motion.article key={project.id} initial={reduce ? false : { opacity: 0, y: 13 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: .25 }}><a className={`dock3-project-preview ${project.id === "prep" ? "is-prep" : ""}`} href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}><Image src={project.image} alt={`${project.name} website screenshot`} width={1200} height={750} sizes="(max-width: 767px) 90vw, 65vw"/><span><IconArrowUpRight size={24}/></span></a><div className="dock3-project-summary"><h2>{project.short}</h2><div className="dock3-project-links"><a href={project.live} target="_blank" rel="noopener noreferrer">Live site<IconArrowUpRight size={17}/></a><a href={project.code} target="_blank" rel="noopener noreferrer"><IconBrandGithub size={18}/>Code</a></div></div><div className="dock3-project-narrative"><div><h3>The problem</h3><p>{project.problem}</p></div><div><h3>What I built</h3><p>{project.build}</p></div><div className="dock3-project-result"><h3>What happened</h3><p>{project.outcome}</p></div></div><div className="dock3-tags">{project.tech.map(item => <span key={item}>{item}</span>)}</div></motion.article></AnimatePresence></div>
    </div>
  </main>;
}
