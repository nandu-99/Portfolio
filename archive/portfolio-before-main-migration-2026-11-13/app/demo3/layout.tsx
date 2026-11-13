import type { ReactNode } from "react";
import localFont from "next/font/local";
import { RouteCurtainProvider } from "./route-curtain";
import "./route-curtain.css";

const display = localFont({ src: "../demo/fonts/barlow-condensed.ttf", variable: "--route-display", display: "swap", weight: "800" });

export default function Demo3Layout({ children }: { children: ReactNode }) {
  return <div className={display.variable}><RouteCurtainProvider>{children}</RouteCurtainProvider></div>;
}
