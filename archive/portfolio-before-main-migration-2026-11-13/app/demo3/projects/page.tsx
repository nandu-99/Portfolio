import type { Metadata } from "next";
import { CurtainLink } from "../route-curtain";
import localFont from "next/font/local";
import { IconArrowLeft } from "@tabler/icons-react";
import ProjectGallery from "./project-gallery";
import "./projects.css";

const sans = localFont({ src: "../../demo/fonts/geist.woff2", variable: "--gallery-sans", display: "swap" });

export const metadata: Metadata = {
  title: "All projects | Vivekananda",
  description: "Explore Vivekananda’s projects, from production platforms to tools and experiments.",
  robots: { index: false, follow: false },
};

export default function AllProjectsPage() {
  return <main className={`dock3-gallery ${sans.variable}`} id="all-projects">
    <div className="dock3-gallery-container">
      <CurtainLink className="dock3-gallery-back" href="/demo3#projects" label="Projects"><IconArrowLeft size={17} aria-hidden="true"/>Back to projects</CurtainLink>
      <header className="dock3-gallery-heading"><p>Platforms, tools &amp; experiments</p><h1 id="all-projects-heading" tabIndex={-1}>All projects<span>.</span></h1><p>From things people use to things that taught me something.</p></header>
      <ProjectGallery/>
    </div>
  </main>;
}
