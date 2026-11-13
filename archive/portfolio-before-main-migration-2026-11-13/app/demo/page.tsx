import type { Metadata } from "next";
import localFont from "next/font/local";
import DemoShell from "./demo-shell";
import AboutSection from "./about-section";
import "./demo.css";
import "./about.css";

const display = localFont({ src: "./fonts/barlow-condensed.ttf", variable: "--demo-display", display: "swap", weight: "800" });
const handwriting = localFont({ src: "./fonts/caveat.ttf", variable: "--demo-hand", display: "swap", weight: "600" });
const sans = localFont({ src: "./fonts/geist.woff2", variable: "--demo-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Vivekananda | Portfolio hero concept",
  description: "An interactive, full-screen portrait hero for Vivekananda Pottabathini.",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return <div className={`${display.variable} ${handwriting.variable} ${sans.variable}`}><DemoShell about={<AboutSection />} /></div>;
}
