"use client";

/**
 * Adapted from Aceternity UI's official Floating Dock registry component:
 * https://ui.aceternity.com/registry/floating-dock.json
 * Retains its proximity-based Motion springs; mobile uses a permanent touch dock.
 * Adds accessible labels, focus support, active states, reduced motion,
 * hash-navigation callbacks, and the portfolio's sage/green skin.
 */
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useId, useRef, useState, type MouseEvent, type ReactNode } from "react";

export type DockItem = {
  title: string;
  mobileTitle?: string;
  icon: ReactNode;
  href: string;
  active?: boolean;
  download?: boolean;
  onSelect?: () => void;
};

function select(event: MouseEvent<HTMLAnchorElement>, item: DockItem) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  if (item.onSelect) { event.preventDefault(); item.onSelect(); }
}

export function FloatingDock({ items, onHoverChange }: { items: DockItem[]; onHoverChange?: (hovered: boolean) => void }) {
  return <><FloatingDockDesktop items={items} onHoverChange={onHoverChange}/><FloatingDockMobile items={items}/></>;
}

function FloatingDockDesktop({ items, onHoverChange }: { items: DockItem[]; onHoverChange?: (hovered: boolean) => void }) {
  const mouseX = useMotionValue(Infinity);
  return <motion.div className="dock3-desktop" onPointerMove={event => { if (event.pointerType !== "touch") mouseX.set(event.clientX); }} onPointerLeave={() => { mouseX.set(Infinity); onHoverChange?.(false); }}>
    {items.map(item => <IconContainer key={item.title} mouseX={mouseX} item={item} onHoverChange={onHoverChange}/>)}
  </motion.div>;
}

function IconContainer({ mouseX, item, onHoverChange }: { mouseX: MotionValue<number>; item: DockItem; onHoverChange?: (hovered: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduce = useReducedMotion();
  const tooltipId = useId();
  const distance = useTransform(mouseX, value => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return value - bounds.x - bounds.width / 2;
  });
  const widthTransform = useTransform(distance, [-150, 0, 150], [44, 80, 44]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [44, 80, 44]);
  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [21, 38, 21]);
  const heightTransformIcon = useTransform(distance, [-150, 0, 150], [21, 38, 21]);
  const spring = { mass: .1, stiffness: 150, damping: 12 };
  const width = useSpring(widthTransform, spring);
  const height = useSpring(heightTransform, spring);
  const widthIcon = useSpring(widthTransformIcon, spring);
  const heightIcon = useSpring(heightTransformIcon, spring);
  const showTitle = hovered || focused;

  return <a href={item.href} download={item.download || undefined} className="dock3-desktop-link" aria-label={item.title} aria-current={item.active ? "page" : undefined} aria-describedby={showTitle ? tooltipId : undefined} onClick={event => select(event, item)} onFocus={() => { setFocused(true); onHoverChange?.(true); }} onBlur={() => { setFocused(false); onHoverChange?.(false); }}>
    <motion.div ref={ref} className="dock3-item" data-active={item.active} style={{ width: reduce ? 44 : focused ? 56 : width, height: reduce ? 44 : focused ? 56 : height }} onMouseEnter={() => { setHovered(true); onHoverChange?.(true); }} onMouseLeave={() => { setHovered(false); onHoverChange?.(false); }}>
      <AnimatePresence>{showTitle && <motion.div id={tooltipId} role="tooltip" className="dock3-tooltip" initial={reduce ? false : { opacity: 0, y: 8, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={reduce ? undefined : { opacity: 0, y: 2, x: "-50%" }} transition={{ duration: .16 }}>{item.title}</motion.div>}</AnimatePresence>
      <motion.div className="dock3-item-icon" style={{ width: reduce ? 21 : focused ? 27 : widthIcon, height: reduce ? 21 : focused ? 27 : heightIcon }} aria-hidden="true">{item.icon}</motion.div>
      {item.active && <span className="dock3-active-mark" aria-hidden="true"/>}
    </motion.div>
  </a>;
}

function FloatingDockMobile({ items }: { items: DockItem[] }) {
  const reduce = useReducedMotion();
  return <div className="dock3-mobile">
    {items.map(item => <motion.a key={item.title} href={item.href} download={item.download || undefined} className="dock3-mobile-link" aria-label={item.title} aria-current={item.active ? "page" : undefined} onClick={event => select(event, item)} whileTap={reduce ? undefined : { scale: .94 }}><span className="dock3-mobile-icon" data-active={item.active} aria-hidden="true">{item.icon}</span><span className="dock3-mobile-label">{item.mobileTitle ?? item.title}</span></motion.a>)}
  </div>;
}
