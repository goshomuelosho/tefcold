"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { Navigation, catalogue, type Language } from "@/components/layout/navigation";
import { useArcticMotion } from "@/hooks/use-arctic-motion";
import styles from "./arctic-hero.module.css";

const slides = [
  {
    image: "/images/hero/hero-fridge-v2.webp",
    width: 743,
    height: 2116,
    alt: {
      bg: "Илюстрация на черен хладилник TEFCOLD с осветени рафтове за напитки",
      en: "Illustration of a black TEFCOLD fridge with illuminated shelves of drinks",
    },
  },
];

const copy = {
  bg: ["Професионално", "охлаждане", "Виж продуктите", "Предишен продукт", "Следващ продукт"],
  en: ["Professional", "refrigeration", "View products", "Previous product", "Next product"],
};

export function ArcticHero() {
  const root = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<Language>("bg");
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const [first, second, action, previous, next] = copy[language];
  useArcticMotion(root);

  function advance(step: number) {
    setIndex((current) => (current + step + slides.length) % slides.length);
  }

  return (
    <div className={styles.hero} ref={root} lang={language}>
      <Navigation language={language} onLanguage={setLanguage} />
      <main>
        <div className={styles.landscape}>
          <div className={styles.layer} data-landscape>
            <div className={styles.layer} data-zoom>
              <Image data-critical src="/images/hero/arctic-wide.webp" alt="" fill unoptimized preload />
              <div className={styles.aurora} />
              <div className={styles.mist} />
            </div>
          </div>
        </div>
        <div className={styles.lettering} aria-hidden="true">
          <div className={styles.layer} data-lettering>
            <svg viewBox="0 0 4500 730" preserveAspectRatio="none" data-reveal>
              {/* Equal outer runs keep the C centred behind the cabinet. */}
              <text y="715" textLength="1930" lengthAdjust="spacingAndGlyphs">TEF</text>
              <text x="1935" y="715" textLength="630" lengthAdjust="spacingAndGlyphs">C</text>
              <text x="2570" y="715" textLength="1930" lengthAdjust="spacingAndGlyphs">OLD</text>
            </svg>
          </div>
        </div>
        <div className={styles.product} aria-live="polite">
          <div className={styles.layer} data-product>
            <div className={styles.layer} data-lift>
              <div className={styles.ambient} data-rim />
              <div className={styles.shadow} data-ground />
              <div className={styles.imageBox}>
                <div className={styles.reflection} data-ground aria-hidden="true">
                  <Image src={slide.image} alt="" width={slide.width} height={slide.height}
                    unoptimized loading="eager" />
                  <Image src={slide.image} alt="" width={slide.width} height={slide.height}
                    unoptimized loading="eager" />
                </div>
                <Image data-critical data-arrival className={styles.fridge} src={slide.image} alt={slide.alt[language]}
                  width={slide.width} height={slide.height} unoptimized preload />
              </div>
              <div className={styles.glass} aria-hidden="true">
                <div />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.copy}>
          <h1 data-enter>{first}<br />{second}</h1>
          <div data-enter>
            <a data-action className={styles.cta} href={catalogue}>
              {action}<ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        {slides.length > 1 && (
          <div className={styles.controls}>
            <span>{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            <button aria-label={previous} onClick={() => advance(-1)}><ArrowLeft /></button>
            <button aria-label={next} onClick={() => advance(1)}><ArrowRight /></button>
          </div>
        )}
        <button type="button" className={styles.pause} data-pause aria-pressed="false"
          aria-label={language === "bg" ? "Пауза на анимациите" : "Pause animations"}>
          <Pause size={17} aria-hidden="true" />
          <Play size={17} aria-hidden="true" />
        </button>
      </main>
    </div>
  );
}
