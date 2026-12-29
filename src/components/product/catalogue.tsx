"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CatalogueBanner } from "./catalogue-banner";
import { useSearchParams } from "next/navigation";
import { ChevronDown, ChevronRight, Scale, SlidersHorizontal, X } from "lucide-react";
import { Navigation, type Language } from "@/components/layout/navigation";
import type { Category, Product } from "@/types/product";
import { snapshotDate } from "@/data/products/catalogue";
import { filterGroups, Filters } from "./filters";
import { ProductCard, Specifications } from "./product-card";
import { labels } from "./labels";
import s from "./catalogue.module.css";

type Props = { products: Product[]; initialLanguage?: Language; search?: string };
type Panel = "filters" | "compare" | Product;

export function SearchCatalogue({ products }: Props) {
  const params = useSearchParams();
  return <Catalogue products={products} search={params.get("search") ?? ""}
    initialLanguage={params.get("lang") === "en" ? "en" : "bg"} />;
}

function toggleItem(list: string[], id: string) {
  return list.includes(id) ? list.filter(item => item !== id) : [...list, id];
}

export function Catalogue({ products, initialLanguage = "bg", search = "" }: Props) {
  const [language, setLanguage] = useState(initialLanguage);
  const [category, setCategory] = useState<Category | null>(null);
  const [query, setQuery] = useState(search);
  const [checked, setChecked] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [order, setOrder] = useState(0);
  const [comparison, setComparison] = useState<string[]>([]);
  const [panel, setPanel] = useState<Panel | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const t = labels(language);
  const groups = filterGroups(products, t);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const active = groups.map((group, i) => group.options.filter((_, j) => checked.includes(i + ":" + j)));
  const visible = products.filter(p =>
    (!category || p.category === category) &&
    terms.every(term => [p.id, p.model, t.category(p.category)].some(value => value.toLowerCase().includes(term))) &&
    active.every(group => !group.length || group.some(option => option.matches(p)))
  );
  if (order === 3) visible.sort((a, b) => a.model.localeCompare(b.model, "en", { numeric: true }));
  else if (order) visible.sort((a, b) => {
    if (a.priceExVatCents == null) return b.priceExVatCents == null ? 0 : 1;
    if (b.priceExVatCents == null) return -1;
    return (a.priceExVatCents - b.priceExVatCents) * (order === 1 ? 1 : -1);
  });

  const grid = useRef<HTMLDivElement>(null);
  const resultKey = visible.map(product => product.id).join(",");
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !grid.current || !("IntersectionObserver" in window)) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }, index) => {
        observer.unobserve(target);
        const animation = target.animate(
          [{ opacity: .25, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }],
          { duration: 410, delay: Math.min(index, 3) * 55, easing: "cubic-bezier(.2,.7,.25,1)", fill: "backwards" }
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    });
    for (const card of grid.current.children) observer.observe(card);
    function stop() {
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
    }
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, [resultKey]);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !panel) return;
    element.showModal();
    return () => element.close();
  }, [panel]);

  function clear() {
    setChecked([]);
    setQuery("");
  }
  const filters = <Filters t={t} groups={groups} query={query} onQuery={setQuery} clear={clear}
    checked={checked} toggle={id => setChecked(list => toggleItem(list, id))} />;
  const count = checked.length + Number(!!query);
  const title = panel === "filters" ? t.filters : panel === "compare" ? t.compare : panel?.model;

  return (
    <div className={s.page} lang={language}>
      <Navigation language={language} onLanguage={setLanguage} />
      <main>
        <CatalogueBanner t={t} language={language} />
        <div className={s.main} id="catalogue" tabIndex={-1}>
          <nav className={s.crumbs} aria-label={t.home}>
            <Link href="/">{t.home}</Link><ChevronRight size={14} />{t.products}
          </nav>
          <nav className={s.categories} aria-label={t.products}>
            {[null, ...new Set(products.map(p => p.category))].map(key => {
              const images = key ? products.filter(p => p.category === key).slice(0, 1) : products.slice(0, 3);
              return (
                <button key={key ?? "all"} aria-pressed={category === key} onClick={event => {
                  setCategory(key);
                  event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                }}>
                  <span className={s.tile}>
                    {images.map(p => <Image key={p.id} src={p.image} alt="" width={128} height={128} />)}
                  </span>
                  {key ? t.category(key) : t.all}
                </button>
              );
            })}
          </nav>
          <section aria-label={t.products}>
            <div className={s.row}>
              <button className={s.desktop} aria-controls="advanced-filters" aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}>
                <SlidersHorizontal size={17} />{t.filters}{count > 0 && " (" + count + ")"}<ChevronDown size={16} />
              </button>
              <button className={s.mobile} onClick={() => setPanel("filters")} aria-haspopup="dialog">
                <SlidersHorizontal size={17} />{t.filters}{count > 0 && " (" + count + ")"}
              </button>
              <span className={s.results} aria-live="polite">{t.results} · {visible.length}</span>
              <label className={s.sort}>
                <span>{t.sort}</span>
                <select aria-label={t.sort} value={order} onChange={event => setOrder(Number(event.target.value))}>
                  {t.orders.map((text, i) => <option value={i} key={i}>{text}</option>)}
                </select>
                <ChevronDown size={16} />
              </label>
            </div>
            <aside className={s.advanced} id="advanced-filters" hidden={!expanded}>{filters}</aside>
            <div className={s.grid} ref={grid}>
              {visible.map(p => (
                <ProductCard key={p.id} product={p} t={t} selected={comparison.includes(p.id)}
                  onCompare={() => setComparison(list => toggleItem(list, p.id))}
                  onOpen={() => setPanel(p)} />
              ))}
            </div>
            {!visible.length && <div className="py-16 text-center">
              <p>{t.empty}</p>
              <button className={s.link} onClick={() => { clear(); setCategory(null); }}>{t.clear}</button>
            </div>}
            <p className={s.note}>{t.asOf} {snapshotDate}</p>
          </section>
        </div>
        {!!comparison.length && <div className={s.tray}>
          <button onClick={() => setPanel("compare")}><Scale size={18} />{t.compare} ({comparison.length})</button>
          <button onClick={() => setComparison([])} aria-label={t.clear}><X size={18} /></button>
        </div>}
        <dialog ref={dialog} className={s.dialog} data-drawer={panel === "filters" || undefined}
          aria-label={title} onCancel={() => setPanel(null)}
          onClick={event => { if (event.target === event.currentTarget) setPanel(null); }}>
          <div className={s.inner}>
            <button className={s.close} aria-label={t.close} onClick={() => setPanel(null)}><X /></button>
            {panel === "filters" ? <>
              {filters}
              <button className={s.apply} onClick={() => setPanel(null)}>{t.show} ({visible.length})</button>
            </> : panel && <>
              <h2>{title}</h2>
              <Specifications t={t} items={panel === "compare" ? products.filter(p => comparison.includes(p.id)) : [panel]} />
              <p className={s.note}>{t.asOf} {snapshotDate}</p>
            </>}
          </div>
        </dialog>
      </main>
    </div>
  );
}
