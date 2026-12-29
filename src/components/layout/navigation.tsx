import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/ui/wordmark";
import styles from "./navigation.module.css";

export const catalogue = (language: Language) => language === "en" ? "/products?lang=en" : "/products";

const labels = {
  bg: {
    products: "Продукти", about: "За нас", contact: "Контакти",
    menu: "Меню", close: "Затвори", search: "Търсене", bag: "Количка",
    query: "Търсене на продукти", empty: "Количката е празна", shop: "Виж продуктите",
  },
  en: {
    products: "Products", about: "About us", contact: "Contact",
    menu: "Menu", close: "Close", search: "Search", bag: "Shopping bag",
    query: "Search products", empty: "Your bag is empty", shop: "View products",
  },
};

export type Language = keyof typeof labels;

export function Navigation({ language, onLanguage, light = false }: {
  light?: boolean;
  language: Language;
  onLanguage: (language: Language) => void;
}) {
  const t = labels[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<"search" | "menu" | "bag" | null>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!panel) {
      element.close();
      return;
    }
    element.showModal();
    if (panel === "search") element.querySelector("input")?.focus();
    if (panel !== "menu") return;

    const desktop = window.matchMedia("(min-width: 921px)");
    const closeMenu = () => setPanel(null);
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, [panel]);

  const links = (
    <>
      <a href={catalogue(language)}>{t.products}</a>
      <a href="https://www.tefcoldbg.com/about">{t.about}</a>
      <a href="https://www.tefcoldbg.com/contact">{t.contact}</a>
    </>
  );

  const languages = (
    <div className={styles.languages}>
      {(["bg", "en"] as const).map((locale) => (
        <button key={locale} lang={locale} aria-pressed={language === locale}
          aria-label={locale === "bg" ? "Български" : "English"}
          onClick={() => onLanguage(locale)}>{locale.toUpperCase()}</button>
      ))}
    </div>
  );

  return (
    <header className={styles.header} data-light={light || undefined}>
      <Link href="/" aria-label="TEFCOLD" className={styles.brand} data-enter>
        <Wordmark /><sup>®</sup>
      </Link>
      <nav data-links className={styles.links} aria-label={t.menu} data-enter>{links}</nav>
      <div className={styles.actions} data-enter>
        {languages}
        <button aria-label={t.search} aria-haspopup="dialog" onClick={() => setPanel("search")}><Search /></button>
        <button aria-label={t.bag} aria-haspopup="dialog" onClick={() => setPanel("bag")}><ShoppingBag /></button>
        <button className={styles.menu} aria-label={t.menu} aria-haspopup="dialog" onClick={() => setPanel("menu")}>
          <Menu />
        </button>
      </div>
      <dialog ref={dialog} className={styles.panel} aria-label={panel ? t[panel] : undefined}
        onCancel={() => setPanel(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setPanel(null);
        }}>
        <div className="relative flex flex-col gap-6 p-8 pt-16">
          <button className="absolute right-3 top-3" aria-label={t.close}
            onClick={() => setPanel(null)}><X /></button>
          {panel === "menu" && (
            <>
              <nav className="flex flex-col gap-2">{links}</nav>
              {languages}
            </>
          )}
          {panel === "search" && (
            <form action="/products" className="flex border-b border-ice">
              <input name="search" type="search" required aria-label={t.query}
                placeholder={t.query} className="min-w-0 flex-1 text-base" />
              {language === "en" && <input type="hidden" name="lang" value="en" />}
              <button aria-label={t.search}><Search /></button>
            </form>
          )}
          {panel === "bag" && (
            <>
              <p>{t.empty}</p>
              <a className="text-ice" href={catalogue(language)}>{t.shop}</a>
            </>
          )}
        </div>
      </dialog>
    </header>
  );
}
