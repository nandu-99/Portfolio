import type { Metadata } from "next";
import localFont from "next/font/local";
import StoryShell from "./story-shell";
import AboutSection from "./about-section";
import { Experience, Highlights } from "./story-sections";
import "./hero.css";
import "./about.css";
import "./story.css";
import "./layout.css";

const display = localFont({ src: "../demo/fonts/barlow-condensed.ttf", variable: "--demo-display", display: "swap", weight: "800" });
const handwriting = localFont({ src: "../demo/fonts/caveat.ttf", variable: "--demo-hand", display: "swap", weight: "600" });
const sans = localFont({ src: "../demo/fonts/geist.woff2", variable: "--demo-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Vivekananda | A builder, a cricketer, a little curious",
  description: "An interactive portfolio of real builds, startup experience, and the person behind the code.",
  robots: { index: false, follow: false },
};

export default function Demo1Page() {
  return <div className={`${display.variable} ${handwriting.variable} ${sans.variable}`}><StoryShell about={<AboutSection/>} experience={<Experience/>} highlights={<Highlights/>}/></div>;
}
