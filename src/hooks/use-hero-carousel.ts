import gsap from "gsap";
import { useLayoutEffect, useRef, useState, type RefObject, type TouchEvent } from "react";

function transition(root: HTMLElement, from: number, to: number, direction: number) {
  const part = (name: string, index: number) =>
    root.querySelector<HTMLElement>(`[data-${name}][data-scene="${index}"]`)!;
  // Sweep one angled edge across both cabinets, including their reflections.
  // Start outside the rim light and overlap slightly to avoid a subpixel seam.
  const forward = direction > 0;
  const left = (edge: number) =>
    `polygon(-50% -10%, ${edge + 10}% -10%, ${edge - 10}% 140%, -50% 140%)`;
  const right = (edge: number) =>
    `polygon(${edge + 9}% -10%, 150% -10%, 150% 140%, ${edge - 11}% 140%)`;
  const exit = forward ? left : right;
  const enter = forward ? right : left;
  const start = forward ? 140 : -40;
  const end = forward ? -40 : 140;

  return gsap.timeline({ paused: true, defaults: { ease: "power3.inOut", duration: 1.1 } })
    .fromTo(part("backdrop", to), { opacity: 0, scale: 1.055, visibility: "visible", zIndex: 1 },
      { opacity: 1, scale: 1 }, 0)
    .fromTo(part("cabinet", from), { clipPath: exit(start) },
      { clipPath: exit(end) }, 0)
    .fromTo(part("cabinet", to), { clipPath: enter(start), visibility: "visible" },
      { clipPath: enter(end) }, 0)
    .to(part("title", from), { yPercent: -20, opacity: 0, duration: .55 }, 0)
    .fromTo(part("title", to), { yPercent: 22, opacity: 0, visibility: "visible" },
      { yPercent: 0, opacity: 1, duration: .55 }, .55)
    .to(part("number", from), { yPercent: -100 * direction }, 0)
    .fromTo(part("number", to), { yPercent: 100 * direction, visibility: "visible" },
      { yPercent: 0 }, 0);
}

export function useHeroCarousel(root: RefObject<HTMLDivElement | null>, count: number) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const busy = useRef(false);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Release temporary inline styles only after React swaps the visible scene.
  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => { if (reduced.matches) timeline.current?.progress(1); };
    reduced.addEventListener("change", finish);
    return () => {
      reduced.removeEventListener("change", finish);
      timeline.current?.revert();
      timeline.current = null;
      busy.current = false;
    };
  }, [index]);

  async function advance(direction: number) {
    const container = root.current;
    if (!container || !ready || busy.current) return;
    busy.current = true;
    const next = (index + direction + count) % count;
    const images = container.querySelectorAll<HTMLImageElement>(`[data-scene="${next}"] img`);
    try {
      await Promise.all(Array.from(images, image => image.decode()));
    } catch {
      busy.current = false;
      return;
    }
    if (container !== root.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(next);
      return;
    }
    timeline.current = transition(container, index, next, direction);
    timeline.current.eventCallback("onComplete", () => setIndex(next)).play();
  }

  function onTouchStart(event: TouchEvent) {
    const point = event.touches[0];
    touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    if (!touch.current) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.current.x;
    const dy = point.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) void advance(dx < 0 ? 1 : -1);
  }

  return { index, ready, setReady, advance, onTouchStart, onTouchEnd };
}
