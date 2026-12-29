"use client";

import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { Language } from "@/components/layout/navigation";
import { environments, type Environment, type Hotspot } from "@/data/environments";
import styles from "./business-solutions.module.css";

gsap.registerPlugin(useGSAP);

const labels = {
  bg: { pause: "Пауза на автоматичната смяна", play: "Продължи автоматичната смяна", title: "Решения за вашия бизнес", select: "Вид бизнес", error: "Снимката не се зареди. Опитайте отново." },
  en: { pause: "Pause automatic rotation", play: "Resume automatic rotation", title: "Solutions for your business", select: "Business type", error: "Image unavailable. Please try again." },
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

type Interaction = {
  preview: Hotspot | null;
  show: (spot: Hotspot | null) => void;
  touchMode: boolean;
  tap: (spot: Hotspot) => void;
  leave: (spot: Hotspot) => void;
  pointer: (inside: boolean) => void;
};

function silhouette(points: Hotspot["outline"]) {
  const vertices = points.map(([x, y]) => `${100 * x / 836}% ${100 * y / 470}%`);
  return `polygon(${vertices.join(", ")})`;
}

function Appliance({ spot, language, image, interaction, descriptionId }: {
  spot: Hotspot; language: Language; image: string; interaction: Interaction; descriptionId: string;
}) {
  const name = spot.title[language];
  const { preview, show, leave } = interaction;
  const layer = useRef<HTMLDivElement>(null);
  const selected = preview === spot;
  const base = spot.base ?? Infinity;
  const body = spot.outline.filter(([, y]) => y <= base);
  const pivot = spot.base ? 100 * spot.base / 470 : spot.y;

  // Keep the full silhouette interactive. The scaled copy pivots at the
  // cabinet base where moving the thin feet would expose their originals.
  useLayoutEffect(() => {
    const element = layer.current!;
    if (!selected && !element.style.visibility) return;
    if (selected) element.style.visibility = "visible";
    const motion = gsap.to(element, {
      scale: selected ? 1.06 : 1,
      filter: selected
        ? "brightness(1.15) drop-shadow(0px 10px 12px rgba(0,0,0,0.48))"
        : "brightness(1) drop-shadow(0px 0px 0px rgba(0,0,0,0))",
      ease: "power3.out",
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : .4,
      onComplete: () => {
        if (!selected) element.style.removeProperty("visibility");
      },
    });
    return () => { motion.kill(); };
  }, [selected]);

  return (
    <div className={styles.region} data-active={selected}>
      <button className={styles.appliance} aria-label={name} aria-describedby={descriptionId}
        aria-pressed={interaction.touchMode ? selected : undefined}
        style={{ clipPath: silhouette(spot.outline) }}
        onPointerEnter={event => {
          if (interaction.touchMode || event.pointerType !== "mouse") return;
          interaction.pointer(true);
          show(spot);
        }}
        onPointerLeave={event => {
          if (interaction.touchMode || event.pointerType !== "mouse") return;
          interaction.pointer(false);
          leave(spot);
        }}
        onFocus={event => { if (event.currentTarget.matches(":focus-visible")) show(spot); }}
        onBlur={() => leave(spot)}
        onClick={() => interaction.touchMode ? interaction.tap(spot) : show(spot)} />
      <div ref={layer} className={styles.isolate} aria-hidden="true"
        style={{ transformOrigin: `${spot.x}% ${pivot}%` }}>
        <div style={{ clipPath: silhouette(body), backgroundImage: `url("${image}")` }} />
      </div>
    </div>
  );
}

function Scene({ venue, language, incoming, switching, interaction }: {
  venue: Environment; language: Language; incoming: boolean; switching: boolean; interaction: Interaction;
}) {
  const image = `/images/environments/${venue.id}.webp`;
  const detail = venue.hotspots.find(item => item === interaction.preview) ?? venue;
  const descriptionId = useId();
  const copyLayers = useRef<HTMLDivElement>(null);

  // One tween keeps the combined opacity constant, even if a rapid pointer
  // move interrupts the previous crossfade partway through.
  useLayoutEffect(() => {
    const layers = copyLayers.current!.querySelectorAll<HTMLElement>("[data-product-copy]");
    const firstRender = !layers[0].style.opacity;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fade = gsap.to(layers, {
      opacity: (_: number, layer: HTMLElement) => layer.getAttribute("aria-hidden") === "true" ? 0 : 1,
      duration: firstRender || reduced ? 0 : .25,
      ease: "power1.inOut",
    });
    return () => { fade.kill(); };
  }, [detail]);

  return (
    <div className={styles.scene} data-venue={venue.id} data-incoming={incoming} inert={switching}>
      <div className={styles.ambience} aria-hidden="true" style={{ backgroundImage: `url("${image}")` }} />
      <div className={styles.photo}>
        <div className={styles.frame} data-frame>
          <Image src={image} alt="" fill unoptimized
            loading={incoming ? "eager" : "lazy"} />
          {venue.hotspots.map(spot => (
            <Appliance key={spot.x} spot={spot} language={language} image={image} interaction={interaction}
              descriptionId={`${descriptionId}-${spot.x}`} />
          ))}
        </div>
      </div>
      <div className={styles.copy} data-copy>
        <p>{labels[language].title}</p>
        <div className={styles.copyLayers} ref={copyLayers}>
          {[venue, ...venue.hotspots].map(item => (
            <div className={styles.details} key={"id" in item ? item.id : item.x}
              aria-hidden={item !== detail} data-product-copy={item !== venue}>
              <h2>{item.title[language]}</h2>
              <p id={"x" in item ? `${descriptionId}-${item.x}` : undefined}>{item.description[language]}</p>
            </div>
          ))}
        </div>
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

  const [preview, setPreview] = useState<Hotspot | null>(null);
  const [touchMode, setTouchMode] = useState(false);
  const [featured, setFeatured] = useState<Hotspot | null>(null);
  const [paused, setPaused] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cycle, setCycle] = useState(0);
  const closeTimer = useRef<number | undefined>(undefined);
  const resumeTimer = useRef<number | undefined>(undefined);
  const [pointerPaused, setPointerPaused] = useState(false);
  const running = visible && !paused && !keyboard && !preview && !pointerPaused && !error;

  function pointer(inside: boolean) {
    window.clearTimeout(resumeTimer.current);
    setPointerPaused(true);
    if (!inside) resumeTimer.current = window.setTimeout(() => setPointerPaused(false), 3000);
  }

  function show(spot: Hotspot | null) {
    window.clearTimeout(closeTimer.current);
    setPreview(spot);
  }

  function leave(spot: Hotspot) {
    window.clearTimeout(closeTimer.current);
    // Bridge narrow gaps without clearing a neighbouring selection.
    closeTimer.current = window.setTimeout(() => {
      setPreview(active => active === spot ? null : active);
    }, 100);
  }

  useEffect(() => {
    const section = root.current!;
    let intersecting = false;
    const sync = () => setVisible(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.intersectionRatio >= .01;
      sync();
    }, { threshold: .01 });
    const input = matchMedia("(max-width: 767px), (max-width: 959px) and (orientation: portrait), (hover: none), (pointer: coarse)");
    const syncInput = () => {
      setTouchMode(input.matches);
      setFeatured(null);
      show(null);
      window.clearTimeout(resumeTimer.current);
      setPointerPaused(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        show(null);
        setFeatured(null);
      }
    };
    syncInput();
    input.addEventListener("change", syncInput);
    observer.observe(section);
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("keydown", escape);
    return () => {
      observer.disconnect();
      input.removeEventListener("change", syncInput);
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(resumeTimer.current);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function feature(spot: Hotspot | null) {
    show(null);
    setFeatured(spot);
    setCycle(value => value + 1);
  }

  function tap(spot: Hotspot) {
    // Give the visitor time to read before restarting the four-second cycle.
    pointer(false);
    feature(spot === featured ? null : spot);
  }

  function advance() {
    // Use the progress line as the only clock. On touch screens, show
    // every appliance in order before moving on to the next venue.
    if (touchMode) {
      const items = environments[selected].hotspots;
      const next = featured ? items.indexOf(featured) + 1 : 0;
      if (next < items.length) return feature(items[next]);
    }
    const nextVenue = (selected + 1) % environments.length;
    choose(nextVenue, touchMode ? environments[nextVenue].hotspots[0] : null);
  }

  function choose(index: number, first: Hotspot | null = null) {
    show(null);
    setFeatured(first);
    setCycle(value => value + 1);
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
      animation = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: finish });
      if (incoming) {
        animation.to(active.querySelector("[data-copy]"),
          { y: -10, opacity: 0, duration: .4 }, .2)
          .to(incoming, { opacity: 1, duration: .8, ease: "power2.inOut" }, 0);
      }
      animation.from(target.querySelector("[data-frame]"), { scale: 1.045, duration: 1.15 }, 0)
        .from(target.querySelector("[data-copy]"), { y: 24, opacity: 0, duration: .66 }, 0);
    }

    reduced.addEventListener("change", () => animation?.progress(1), { signal: events.signal });
    if (incoming) {
      void incoming.querySelector("img")!.decode().then(reveal, () => {
        if (events.signal.aborted) return;
        setFeatured(null);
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
    <section ref={root} lang={language} className={styles.showroom} aria-label={labels[language].title}
      onFocusCapture={event => setKeyboard(event.target.matches(":focus-visible"))}
      onKeyDownCapture={() => setKeyboard(true)}
      onPointerDownCapture={() => setKeyboard(false)}
      onTouchStartCapture={() => { if (touchMode) pointer(true); }}
      onTouchEndCapture={() => { if (touchMode) setPointerPaused(false); }}
      onTouchCancelCapture={() => { if (touchMode) setPointerPaused(false); }}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboard(false);
      }}>
      <div className={styles.stage} aria-live={running ? "off" : "polite"} aria-busy={pending !== null}
        onClick={event => {
          if (touchMode && featured && !(event.target as Element).closest("button")) feature(null);
        }}
        onTouchStart={event => {
          const point = event.touches[0];
          swipe.current = event.touches.length === 1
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
          <Scene key={index} venue={environments[index]} language={language} incoming={index !== current} switching={pending !== null}
            interaction={{ preview: preview ?? featured, show, leave, pointer, touchMode, tap }} />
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
          <span className={styles.line} style={{ transform: `translateX(${selected * 100}%)` }}>
            <span key={cycle} className={styles.progress} aria-hidden="true"
              style={{ animationPlayState: running ? "running" : "paused", animationDuration: touchMode ? "4s" : "7s" }}
              onAnimationEnd={advance} />
          </span>
        </div>
      </div>
      <button className={styles.playback} onClick={() => setPaused(value => !value)}
        aria-label={paused ? labels[language].play : labels[language].pause}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </section>
  );
}
