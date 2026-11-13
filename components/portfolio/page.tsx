import localFont from "next/font/local";
import DockShell from "./dock-shell";
import AboutSection from "./about-section";
import { Highlights } from "./story-sections";
import { Experience } from "./experience";
import "./hero.css";
import "./about.css";
import "./story.css";
import "./layout.css";
import "./dock.css";
import "./experience.css";
import "./contact-form.css";

const display = localFont({ src: "./fonts/barlow-condensed.ttf", variable: "--portfolio-display", display: "swap", weight: "800" });
const handwriting = localFont({ src: "./fonts/caveat.ttf", variable: "--portfolio-hand", display: "swap", weight: "600" });
const sans = localFont({ src: "./fonts/geist.woff2", variable: "--portfolio-sans", display: "swap" });

export default function PortfolioPage() {
  return <div className={`${display.variable} ${handwriting.variable} ${sans.variable}`}><DockShell about={<AboutSection/>} experience={<Experience/>} highlights={<Highlights/>}/></div>;
}
