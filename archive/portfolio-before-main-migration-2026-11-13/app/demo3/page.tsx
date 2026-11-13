import type { Metadata } from "next";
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

const display = localFont({ src: "../demo/fonts/barlow-condensed.ttf", variable: "--demo-display", display: "swap", weight: "800" });
const handwriting = localFont({ src: "../demo/fonts/caveat.ttf", variable: "--demo-hand", display: "swap", weight: "600" });
const sans = localFont({ src: "../demo/fonts/geist.woff2", variable: "--demo-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Vivekananda | Floating dock portfolio",
  description: "A personal portfolio with an interactive floating dock and a cricket-ball companion.",
  robots: { index: false, follow: false },
};

export default function Demo3Page() {
  return <div className={`${display.variable} ${handwriting.variable} ${sans.variable}`}><DockShell about={<AboutSection/>} experience={<Experience/>} highlights={<Highlights/>}/></div>;
}
