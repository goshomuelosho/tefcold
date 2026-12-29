import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { Language } from "@/components/layout/navigation";
import type { Labels } from "./labels";
import s from "./showroom.module.css";

gsap.registerPlugin(useGSAP);

// The exports are cropped to their alpha bounds, so every layer shares a floor anchor.
const exhibits = [
  { model: "FS1380", image: "fs1380-15892", ratio: "406 / 1006",
    bg: "Хладилни витрини", en: "Display coolers" },
  { model: "FSC1000H", image: "fsc1000h-15955", ratio: "673 / 1238",
    bg: "Двукрили витрини", en: "Two‑door coolers" },
  { model: "TFW400-F", image: "tfw400-f-34134", ratio: "489 / 1095",
    bg: "Винени витрини", en: "Wine coolers" },
];

const wrap = gsap.utils.wrap(0, exhibits.length);
const number = (value: number) => String(value).padStart(2, "0");
const reduced = "(prefers-reduced-motion: reduce)";

export function CatalogueBanner({ t, language }: { t: Labels; language: Language }) {
  const banner = useRef<HTMLElement>(null);
  const previous = useRef<DOMRect[]>([]);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [focused, setFocused] = useState(false);
  const bg = language === "bg";
  const current = exhibits[active];

  const select = useCallback((index: number) => {
    if (active === index || !banner.current) return;
    previous.current = Array.from(banner.current.querySelectorAll("[data-unit]"),
      node => node.getBoundingClientRect());
    setActive(index);
  }, [active]);

  useEffect(() => {
    const root = banner.current;
    if (!root || paused || interacting || focused) return;
    const motion = window.matchMedia(reduced);
    let visible = false;
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !motion.matches) {
        timer = window.setTimeout(() => {
          if (document.querySelector("dialog[open]")) schedule();
          else select(wrap(active + 1));
        }, 7000);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      schedule();
    }, { threshold: .5 });
    observer.observe(root);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [active, paused, interacting, focused, select]);

  // CSS owns the final positions. Animate only the difference from the previous
  // on-screen bounds, including when a second selection interrupts a move.
  useGSAP(() => {
    const root = banner.current!;
    const before = previous.current;
    previous.current = [];
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.inOut", duration: 1.05 } });
      const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-unit]"));
      const after = layers.map(layer => layer.getBoundingClientRect());
      layers.forEach((layer, i) => {
        const from = before[i];
        if (!from) return;
        const to = after[i];
        timeline.fromTo(layer, {
          x: from.left + from.width / 2 - to.left - to.width / 2,
          y: from.bottom - to.bottom,
          scale: from.height / to.height,
        }, { x: 0, y: 0, scale: 1 }, 0);
        timeline.from(layer.querySelector("[data-shadow]"), {
          opacity: .8 * from.height / root.clientHeight,
        }, 0);
      });
      timeline.from("[data-title]", { y: 12, opacity: 0, duration: .55, ease: "power2.out" }, .1)
        .from("[data-line]", { strokeDashoffset: 1, duration: .55 }, before.length ? .74 : .2)
        .from("[data-model]", { opacity: 0, x: -6, duration: .33 }, before.length ? 1 : .48);
    }, root);
    return () => motion.revert();
  }, { scope: banner, dependencies: [active], revertOnUpdate: true });

  useGSAP(() => {
    const root = banner.current!;
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const moves = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"), node => ({
        x: gsap.quickTo(node, "x", { duration: .95, ease: "power2.out" }),
        y: gsap.quickTo(node, "y", { duration: .95, ease: "power2.out" }),
        range: Number(node.dataset.parallax),
      }));
      function move(event?: PointerEvent) {
        const rect = root.getBoundingClientRect();
        const dx = event ? (event.clientX - rect.left) / rect.width - .5 : 0;
        const dy = event ? (event.clientY - rect.top) / rect.height - .5 : 0;
        for (const { x, y, range } of moves) {
          x(dx * range);
          y(dy * range * .55);
        }
      }
      const reset = () => move();
      root.addEventListener("pointermove", move);
      root.addEventListener("pointerleave", reset);
      return () => {
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerleave", reset);
      };
    });
    return () => motion.revert();
  }, { scope: banner });

  return (
    <section ref={banner} className={s.showroom} aria-label={t.products}
      onFocus={event => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
      onPointerOver={event => {
        if (event.pointerType === "mouse") setInteracting(!!(event.target as Element).closest("a,button"));
      }}
      onPointerLeave={() => setInteracting(false)}
      onTouchStart={event => {
        const touch = event.touches[0];
        swipe.current = { x: touch.clientX, y: touch.clientY };
        setInteracting(true);
      }}
      onTouchCancel={() => { swipe.current = null; setInteracting(false); }}
      onTouchEnd={event => {
        setInteracting(false);
        if (!swipe.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - swipe.current.x;
        const dy = touch.clientY - swipe.current.y;
        swipe.current = null;
        if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.4)) select(wrap(active - Math.sign(dx)));
      }}>
      <div className={s.room} data-parallax="-14">
        <Image src="/images/hero/showroom-background.webp" alt="" fill preload unoptimized />
      </div>
      <div className={s.copy}>
        <h1 data-title>{current[language]}</h1>
        <a href="#catalogue" onClick={event => {
          const catalogue = document.getElementById("catalogue");
          if (!catalogue) return;
          event.preventDefault();
          catalogue.focus({ preventScroll: true });
          catalogue.scrollIntoView({ behavior: matchMedia(reduced).matches ? "instant" : "smooth" });
        }}>
          {bg ? "Виж всички модели" : "View all models"}<ArrowUpRight strokeWidth={1.5} />
        </a>
      </div>
      <div className={s.stage} data-parallax="9">
        {exhibits.map((item, index) => {
          const depth = wrap(index - active);
          const src = "/images/products/" + item.image + ".webp";
          return (
            <div key={item.model} className={s.position} data-depth={depth} style={{ aspectRatio: item.ratio }}>
              <button data-unit className={s.unit} aria-pressed={!depth}
                aria-label={item[language] + " " + item.model} onClick={() => select(index)}>
                <span className={s.shadow} data-shadow />
                <span className={s.reflection}><Image src={src} alt="" fill unoptimized /></span>
                <Image className={s.photo} src={src} alt="" fill unoptimized loading="eager" />
                {depth === 0 && (
                  <span className={s.callout} aria-hidden="true">
                    <svg viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path data-line d="M0 39 L32 1 H100" vectorEffect="non-scaling-stroke"
                        stroke="currentColor" fill="none" pathLength="1" strokeDasharray="1" />
                    </svg>
                    <span data-model>{item.model}</span>
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>
      <div className={s.bar}>
        <div className={s.count}>
          <span>{number(active + 1)}</span> / {number(exhibits.length)}
          <button className={s.pause} onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause}>
            {paused ? <Play size={16}/> : <Pause size={16}/>}
          </button>
        </div>
        <nav className={s.tabs} aria-label={bg ? "Видове витрини" : "Cooler types"}>
          {exhibits.map((item, index) => (
            <button key={item.model} aria-pressed={index === active} onClick={() => select(index)}>
              {item[language]}
            </button>
          ))}
        </nav>
        <div className={s.arrows}>
          <button aria-label={bg ? "Предишен модел" : "Previous model"} onClick={() => select(wrap(active - 1))}>
            <ArrowLeft />
          </button>
          <button aria-label={bg ? "Следващ модел" : "Next model"} onClick={() => select(wrap(active + 1))}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
