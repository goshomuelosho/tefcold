import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP);

const motion = "(prefers-reduced-motion: no-preference)";

function entrance(select: gsap.utils.SelectorFunc) {
  const timeline = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  // Only animate from the initial pose. CSS owns the fully visible resting state.
  return timeline
    .from(select("[data-zoom]"), { opacity: 0, duration: 0.65 }, 0)
    .from(select("header [data-enter]"), {
      y: -10, opacity: 0, duration: 0.65, stagger: 0.045,
    }, 0.2)
    .from(select("[data-reveal]"), {
      clipPath: "inset(100% 0 0 0)", yPercent: 9, duration: 0.85,
    }, 0.4)
    // Share the lift with the ground effects, but mask only the cabinet and its edge light.
    .fromTo(select("[data-lift]"),
      { y: 40, scale: 0.96 },
      { y: 0, scale: 1, duration: 1.1, ease: "power3.out" }, 0.65)
    .fromTo(select("[data-arrival], [data-rim]"),
      { clipPath: "inset(100% 0% 0% 0%)", opacity: 1 },
      { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.1, ease: "power3.out" }, "<")
    .from(select("[data-ground]"), { opacity: 0, duration: 0.7 }, 1)
    .from(select("main [data-enter]"), {
      y: 14, opacity: 0, duration: 0.5, stagger: 0.1,
    }, 1.2)
    .set(select("[data-zoom], [data-enter], [data-lift], [data-arrival], [data-rim], [data-ground], [data-reveal]"),
      { clearProps: "transform,opacity,clipPath" });
}

// Keep continuous transform and opacity animations on the compositor.
function atmosphere(container: HTMLElement, delay: number) {
  const button = container.querySelector<HTMLButtonElement>("[data-pause]")!;
  const events = new AbortController();
  const options = { signal: events.signal };
  let visible = true;
  let hideControl: number | undefined;

  function sync() {
    const paused = button.getAttribute("aria-pressed") === "true";
    container.dataset.motion = paused || !visible || document.hidden ? "paused" : "running";
  }
  function showControl() {
    if (hideControl !== undefined) return;
    button.dataset.active = "";
    hideControl = window.setTimeout(() => {
      delete button.dataset.active;
      hideControl = undefined;
    }, 2600);
  }
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
    sync();
  }, options);
  container.addEventListener("pointermove", showControl, options);
  container.addEventListener("pointerdown", showControl, options);
  document.addEventListener("visibilitychange", sync, options);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(container);
  container.style.setProperty("--sweep-delay", delay + "s");
  sync();

  return () => {
    events.abort();
    observer.disconnect();
    clearTimeout(hideControl);
    delete button.dataset.active;
    delete container.dataset.motion;
    container.style.removeProperty("--sweep-delay");
  };
}

function parallax(container: HTMLElement, select: gsap.utils.SelectorFunc) {
  if (navigator.maxTouchPoints > 0) return;

  function layer(selector: string, depth: number) {
    const element = select(selector)[0];
    const settings = { ease: "power2.out", duration: 0.95 };
    const x = gsap.quickTo(element, "x", settings);
    const y = gsap.quickTo(element, "y", settings);
    return (dx: number, dy: number) => {
      x(dx * depth);
      y(dy * depth);
    };
  }

  const layers = [
    layer("[data-landscape]", -16),
    layer("[data-lettering]", -10),
    layer("[data-product]", 7),
  ];

  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  function update() {
    frame = 0;
    const rect = container.getBoundingClientRect();
    const dx = (pointerX - rect.left) / rect.width * 2 - 1;
    const dy = (pointerY - rect.top) / rect.height * 2 - 1;
    // Bound diagonal travel too, keeping the landscape within its overscan.
    const distance = Math.max(1, Math.hypot(dx, dy));
    layers.forEach((move) => move(dx / distance, dy / distance * 0.65));
  }
  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse" || container.dataset.motion === "paused") return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!frame) frame = requestAnimationFrame(update);
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    layers.forEach((move) => move(0, 0));
  }

  const events = new AbortController();
  const options = { signal: events.signal };
  container.addEventListener("pointermove", move, options);
  container.addEventListener("pointerleave", reset, options);
  container.addEventListener("pointercancel", reset, options);
  container.querySelector("[data-pause]")?.addEventListener("click", reset, options);
  window.addEventListener("resize", reset, options);
  window.addEventListener("blur", reset, options);
  return () => {
    events.abort();
    cancelAnimationFrame(frame);
  };
}

export function useArcticMotion(root: RefObject<HTMLDivElement | null>, onReady: (ready: boolean) => void) {
  useGSAP(() => {
    const container = root.current;
    if (!container) return;
    const select = gsap.utils.selector(container);
    const media = gsap.matchMedia();
    let disposed = false;
    let started = false;

    function start() {
      if (disposed || started || !container) return;
      started = true;
      clearTimeout(timeout);

      // Never hide an already visible page if hydration missed the CSS deadline.
      const shouldEnter = getComputedStyle(container).visibility === "hidden";
      if (!shouldEnter) {
        container.dataset.ready = "static";
        onReady(true);
      }

      media.add(motion, () => {
        const intro = container.dataset.ready ? null : entrance(select);
        const stopAtmosphere = atmosphere(container, intro?.duration() ?? 0);
        let watchdog: number | undefined;
        if (intro) {
          const finish = () => {
            container.dataset.ready = "complete";
            onReady(true);
            clearTimeout(watchdog);
          };
          container.dataset.ready = "entering";
          intro.eventCallback("onComplete", finish);
          watchdog = window.setTimeout(() => intro.progress(1), 2100);
          intro.play();
        }
        return () => {
          clearTimeout(watchdog);
          container.dataset.ready = "complete";
          if (!disposed) onReady(true);
          stopAtmosphere();
        };
      });

      media.add(`${motion} and (hover: hover) and (pointer: fine) and (min-width: 921px)`,
        () => parallax(container, select));
    }

    // Defer timeline creation until the current mount is confirmed. Strict
    // Mode's discarded setup cannot start a second timeline after decoding.
    const images = Array.from(container.querySelectorAll<HTMLImageElement>("img[data-critical]"));
    const timeout = window.setTimeout(start, 3000);
    void Promise.allSettled(images.map((image) => image.decode?.())).then(start);

    return () => {
      disposed = true;
      clearTimeout(timeout);
      media.revert();
      delete container.dataset.ready;
    };
  }, { scope: root, dependencies: [onReady] });
}
