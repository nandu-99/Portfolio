"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const CurtainContext = createContext<((href: string, label: string) => Promise<void>) | null>(null);
const easing = "cubic-bezier(.76,0,.24,1)";

export function RouteCurtainProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [busy, setBusy] = useState(false);
  const [label, setLabel] = useState("");
  const curtain = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const alive = useRef(true);
  const pending = useRef<{ source: string; destination: string; reduced: boolean } | null>(null);
  const animations = useRef<Animation[]>([]);
  const restoreScroll = useRef<(() => void) | null>(null);

  const finish = useCallback(() => {
    animations.current.forEach(animation => animation.cancel());
    animations.current = [];
    restoreScroll.current?.();
    restoreScroll.current = null;
    active.current = false;
    pending.current = null;
    if (alive.current) flushSync(() => setBusy(false));
  }, []);

  useEffect(() => {
    alive.current = true;
    return () => { alive.current = false; animations.current.forEach(animation => animation.cancel()); restoreScroll.current?.(); };
  }, []);

  useEffect(() => {
    const route = pending.current;
    if (!route || pathname === route.source) return;
    const frame = requestAnimationFrame(async () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      try {
        if (!route.reduced && curtain.current) {
          const reveal = curtain.current.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], { duration: 620, easing, fill: "forwards" });
          const cover = animations.current[0];
          animations.current.push(reveal);
          cover?.cancel();
          await reveal.finished;
        }
      } catch { /* A canceled reveal must still restore navigation and scrolling. */ }
      finally {
        finish();
        document.querySelector<HTMLElement>(pathname === "/demo3/projects" ? "#all-projects-heading" : "#projects-heading")?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, finish]);

  async function navigate(href: string, title: string) {
    if (active.current) return;
    const destination = new URL(href, window.location.origin).pathname;
    if (destination === pathname) { router.push(href); return; }
    active.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !curtain.current?.animate;
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    restoreScroll.current = () => { document.documentElement.style.overflow = htmlOverflow; document.body.style.overflow = bodyOverflow; };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    flushSync(() => { setLabel(title); setBusy(true); });
    try {
      if (!reduced && curtain.current) {
        const cover = curtain.current.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], { duration: 540, easing, fill: "forwards" });
        animations.current.push(cover);
        await cover.finished;
      }
      if (!alive.current) return;
      pending.current = { source: pathname, destination, reduced };
      router.push(href, { scroll: false });
    } catch { finish(); }
  }

  return <CurtainContext.Provider value={navigate}><div inert={busy} aria-busy={busy}>{children}</div><div ref={curtain} className="dock3-route-curtain" data-active={busy} aria-hidden="true"><span>{label}<span>.</span></span></div><span className="dock3-route-status" role="status">{busy ? `Opening ${label}` : ""}</span></CurtainContext.Provider>;
}

export function CurtainLink({ href, label, className, children }: { href: string; label: string; className?: string; children: ReactNode }) {
  const navigate = useContext(CurtainContext);
  return <Link href={href} className={className} onNavigate={event => { if (navigate) { event.preventDefault(); void navigate(href, label); } }}>{children}</Link>;
}
