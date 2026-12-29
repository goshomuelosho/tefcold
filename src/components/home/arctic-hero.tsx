"use client";

import Image, { getImageProps } from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { Navigation, catalogue, type Language } from "@/components/layout/navigation";
import { useArcticMotion } from "@/hooks/use-arctic-motion";
import { useHeroCarousel } from "@/hooks/use-hero-carousel";
import styles from "./arctic-hero.module.css";

const slides = [
  {
    theme: "arctic",
    background: "/images/hero/arctic-wide.webp",
    title: { bg: ["Професионално", "охлаждане"], en: ["Professional", "refrigeration"] },
    image: "/images/hero/hero-fridge-v2.webp",
    width: 743,
    height: 2116,
    alt: {
      bg: "Илюстрация на черен хладилник TEFCOLD с осветени рафтове за напитки",
      en: "Illustration of a black TEFCOLD fridge with illuminated shelves of drinks",
    },
  },
  {
    theme: "frozen",
    background: "/images/hero/freezer-background.webp",
    image: "/images/hero/hero-freezer.webp",
    width: 743, height: 2116,
    title: { bg: ["Професионално", "замразяване"], en: ["Professional", "freezing"] },
    alt: { bg: "Вертикален фризер от неръждаема стомана", en: "Upright stainless steel freezer" },
  },
  {
    theme: "cellar",
    background: "/images/hero/wine-background.webp",
    image: "/images/hero/hero-wine.webp",
    width: 743, height: 2115,
    title: { bg: ["Перфектно", "съхранение на вино"], en: ["Perfect wine", "storage"] },
    alt: { bg: "Черен винен охладител със стъклена врата", en: "Black glass-door wine cooler" },
  },
];

const copy = {
  bg: ["Виж продуктите", "Предишен продукт", "Следващ продукт"],
  en: ["View products", "Previous product", "Next product"],
};

// A stable mobile slot avoids a second fetch while the browser resolves
// the viewport height. Both reflection layers reuse the selected source.
function CabinetImage({ slide, alt }: { slide: typeof slides[number]; alt?: string }) {
  const image = { src: slide.image, width: slide.width, height: slide.height };
  const { props } = getImageProps({ ...image, alt: "", sizes: "248px" });
  const foreground = alt ? { className: styles.fridge, "data-critical": true, "data-arrival": true } : {};
  return (
    <picture>
      <source media="(max-width: 920px)" sizes={props.sizes} srcSet={props.srcSet} />
      <Image {...image} {...foreground} alt={alt ?? ""} unoptimized loading="eager" fetchPriority={slide.theme === "arctic" ? "high" : "low"} />
    </picture>
  );
}

export function ArcticHero() {
  const root = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<Language>("bg");
  const { index, ready, setReady, advance, onTouchStart, onTouchEnd } = useHeroCarousel(root, slides.length);
  const scenes = ready ? slides : slides.slice(0, 1);
  const [action, previous, next] = copy[language];
  useArcticMotion(root, setReady);

  function sceneProps(i: number) {
    return { "data-scene": i, "data-theme": slides[i].theme, "aria-hidden": i !== index };
  }

  return (
    <div className={styles.hero} ref={root} lang={language}>
      <Navigation language={language} onLanguage={setLanguage} />
      <main tabIndex={0} aria-label={language === "bg" ? "Продукти" : "Products"}
        aria-roledescription={language === "bg" ? "Карусел" : "Carousel"}
        onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          void advance(event.key === "ArrowRight" ? 1 : -1);
        }}>
        <div className={styles.landscape}>
          <div className={styles.layer} data-landscape>
            <div className={styles.layer} data-zoom>
              {scenes.map((slide, i) => (
                <div key={slide.theme} className={styles.layer} data-backdrop {...sceneProps(i)}>
                  <Image data-critical={i === 0 || undefined} src={slide.background} alt="" fill unoptimized
                    {...(i === 0 ? { preload: true } : { loading: "eager", fetchPriority: "low" } as const)} />
                  <div className={styles.aurora} />
                  <div className={styles.mist} />
                  {slide.theme === "frozen" && <div className={styles.snow} />}
                </div>
              ))}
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
              {scenes.map((slide, i) => (
                <div key={slide.theme} className={styles.layer} data-cabinet {...sceneProps(i)}>
                  <div className={styles.cabinet}>
                    <div className={styles.ambient} data-rim />
                    <div className={styles.shadow} data-ground />
                    <div className={styles.imageBox}>
                      <div className={styles.reflection} data-ground aria-hidden="true">
                        <CabinetImage slide={slide} />
                        <CabinetImage slide={slide} />
                      </div>
                      <CabinetImage slide={slide} alt={slide.alt[language]} />
                    </div>
                    {slide.theme !== "frozen" && (
                      <div className={styles.glass} aria-hidden="true"><div /></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.copy}>
          <h1 data-enter aria-live="polite" className={styles.stack}>
            {scenes.map((slide, i) => (
              <span key={slide.theme} data-title {...sceneProps(i)}>
                {slide.title[language][0]}<br />{slide.title[language][1]}
              </span>
            ))}
          </h1>
          <div data-enter>
            <a data-action className={styles.cta} href={catalogue(language)}>
              {action}<ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
        {ready && (
          <div className={styles.controls}>
            <span className={styles.counter}>
              <span className={styles.stack}>
                {scenes.map((slide, i) => (
                  <span key={slide.theme} data-number {...sceneProps(i)}>{String(i + 1).padStart(2, "0")}</span>
                ))}
              </span>
              {" / "}{String(slides.length).padStart(2, "0")}
            </span>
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
