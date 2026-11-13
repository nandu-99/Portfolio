"use client";

import { usePathname } from "next/navigation";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function SiteEffects() {
  const pathname = usePathname();
  if (pathname === "/demo" || pathname === "/demo1" || pathname === "/demo3" || pathname.startsWith("/demo3/")) return null;
  return <><SmoothScroll /><SmoothCursor /></>;
}
