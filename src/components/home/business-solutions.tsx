"use client";

import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { Language } from "@/components/layout/navigation";
import { environments, type Environment, type Hotspot } from "@/data/environments";
import styles from "./business-solutions.module.css";

gsap.registerPlugin(useGSAP);

const labels = {
  bg: { title: "Решения за вашия бизнес", select: "Вид бизнес", close: "Затвори", error: "Снимката не се зареди. Опитайте отново." },
  en: { title: "Solutions for your business", select: "Business type", close: "Close", error: "Image unavailable. Please try again." },
};

// The existing hero owns the language selector and publishes its choice via lang.
function usePageLanguage(section: RefObject<HTMLElement | null>) {
  const [language, setLanguage] = useState<Language>("bg");
  useEffect(() => {
    const hero = section.current?.previousElementSibling;
    if (!hero) return;
    const sync = () => setLanguage(hero.getAttribute("lang") === "en" ? "en" : "bg");
    const observer = new MutationObserver(sync);
    observer.observe(hero, { attributeFilter: ["lang"] });
    sync();
    return () => observer.disconnect();
  }, [section]);
  return language;
}

function CategorySpot({ spot, language }: { spot: Hotspot; language: Language }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const name = spot.title[language];

  function open() {
    const panel = dialog.current!;
    const anchor = trigger.current!.getBoundingClientRect();
    const side = anchor.left > innerWidth / 2 ? anchor.left - 16 : anchor.right + 16;
    panel.style.setProperty("--anchor-x", side + "px");
    panel.style.setProperty("--anchor-y", (anchor.top + anchor.height / 2) + "px");
    panel.dataset.side = anchor.left > innerWidth / 2 ? "left" : "right";
    panel.showModal();
  }

  return (
    <div className={styles.spot} style={{ left: spot.x + "%", top: spot.y + "%" }}>
      <button ref={trigger} className={styles.plus} onClick={open} aria-haspopup="dialog" aria-label={name}>
        <Plus aria-hidden="true" />
      </button>
      <span className={styles.tooltip} aria-hidden="true">{name}</span>
      <dialog ref={dialog} className={styles.preview} aria-label={name}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button aria-label={labels[language].close} onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
          <h3>{name}</h3>
          <p>{spot.description[language]}</p>
        </div>
      </dialog>
    </div>
  );
}

function Scene({ venue, language, incoming, switching }: {
  venue: Environment; language: Language; incoming: boolean; switching: boolean;
}) {
  return (
    <div className={styles.scene} data-incoming={incoming} inert={switching}>
      <div className={styles.photo}>
        <div className={styles.frame} data-frame>
          <Image src={`/images/environments/${venue.id}.webp`} alt="" fill unoptimized
            loading={incoming ? "eager" : "lazy"} />
          {venue.hotspots.map(spot => (
            <CategorySpot key={spot.x} spot={spot} language={language} />
          ))}
        </div>
      </div>
      <div className={styles.copy} data-copy>
        <p>{labels[language].title}</p>
        <h2>{venue.title[language]}</h2>
        <p>{venue.description[language]}</p>
      </div>
    </div>
  );
}

export function BusinessSolutions() {
  const root = useRef<HTMLElement>(null);
  const selector = useRef<HTMLDivElement>(null);
  const language = usePageLanguage(root);
  const [current, setCurrent] = useState(0);
  const [pending, setPending] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const selected = pending ?? current;

  function choose(index: number) {
    setError(false);
    setPending(index === current ? null : index);
    const strip = selector.current!;
    const item = strip.querySelectorAll("button")[index];
    strip.scrollTo({
      left: item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useGSAP(() => {
    const section = root.current!;
    const incoming = section.querySelector<HTMLElement>('[data-incoming="true"]');
    const active = section.querySelector<HTMLElement>('[data-incoming="false"]')!;
    const target = incoming ?? active;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    let animation: gsap.core.Timeline | undefined;
    let observer: IntersectionObserver | undefined;

    function finish() {
      if (pending === null) {
        // Restore CSS percentage positioning before the viewport changes.
        animation?.revert();
      } else {
        setCurrent(pending);
        setPending(null);
      }
    }

    function reveal() {
      if (events.signal.aborted) return;
      if (reduced.matches) return finish();
      const points = target.querySelectorAll(`.${styles.spot}`);
      animation = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
      if (incoming) {
        animation.to(active.querySelectorAll(`[data-copy], .${styles.spot}`),
          { y: -10, opacity: 0, duration: .3 }, 0)
          .to(incoming, { opacity: 1, duration: .8, ease: "power2.inOut" }, 0);
      }
      animation.from(target.querySelector("[data-frame]"), { scale: 1.045, duration: 1.15 }, 0)
        .from(target.querySelector("[data-copy]"), { y: 24, opacity: 0, duration: .66 }, incoming ? .3 : 0)
        .from(points, { scale: .7, opacity: 0, stagger: .09, duration: .4 }, .52);
    }

    reduced.addEventListener("change", () => animation?.progress(1), { signal: events.signal });
    if (incoming) {
      void incoming.querySelector("img")!.decode().then(reveal, () => {
        if (events.signal.aborted) return;
        setError(true);
        setPending(null);
      });
    } else if (!section.dataset.entered) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || events.signal.aborted) return;
        observer?.disconnect();
        section.dataset.entered = "true";
        reveal();
      }, { threshold: .12 });
      observer.observe(section);
    }
    return () => {
      events.abort();
      observer?.disconnect();
      animation?.revert();
    };
  }, { scope: root, dependencies: [pending], revertOnUpdate: true });

  return (
    <section ref={root} lang={language} className={styles.showroom} aria-label={labels[language].title}>
      <div className={styles.stage} aria-live="polite" aria-busy={pending !== null}
        onTouchStart={event => {
          const point = event.touches[0];
          swipe.current = event.touches.length === 1 && !(event.target as Element).closest("dialog")
            ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={event => {
          if (!swipe.current) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - swipe.current.x;
          const dy = point.clientY - swipe.current.y;
          swipe.current = null;
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) {
            choose((selected + (dx < 0 ? 1 : -1) + environments.length) % environments.length);
          }
        }}>
        {[current, pending].map(index => index !== null && (
          <Scene key={index} venue={environments[index]} language={language} incoming={index !== current} switching={pending !== null} />
        ))}
      </div>
      {error && <p role="status" className={styles.error}>{labels[language].error}</p>}
      <div className={styles.selector} ref={selector} role="group" aria-label={labels[language].select}>
        <div className={styles.track}>
          {environments.map((venue, i) => (
            <button key={venue.id} aria-pressed={selected === i} onClick={() => choose(i)}>
              {venue.title[language]}
            </button>
          ))}
          <span className={styles.line} style={{ transform: `translateX(${selected * 100}%)` }} />
        </div>
      </div>
    </section>
  );
}
