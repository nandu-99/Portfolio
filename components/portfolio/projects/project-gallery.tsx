import Image from "next/image";
import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";
import { allProjects } from "./all-projects-data";

export default function ProjectGallery() {
  return <div className="dock3-gallery-grid">{allProjects.map(project => <article className="dock3-gallery-card" key={project.title}>
      <a className="dock3-gallery-preview" href={project.livelink} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}><Image src={project.image} alt={`${project.title} preview`} width={720} height={450} sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 350px"/><span><IconArrowUpRight size={20} aria-hidden="true"/></span></a>
      <div className="dock3-gallery-card-body"><h2>{project.title}</h2><p>{project.description}</p><div className="dock3-gallery-card-links">{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><IconBrandGithub size={17} aria-hidden="true"/>Code<span className="dock3-gallery-sr"> for {project.title}</span></a>}<a href={project.livelink} target="_blank" rel="noopener noreferrer">{project.title === "RapidMERN" ? "View package" : "Live site"}<IconArrowUpRight size={17} aria-hidden="true"/><span className="dock3-gallery-sr">: {project.title}</span></a></div></div>
    </article>)}</div>;
}
