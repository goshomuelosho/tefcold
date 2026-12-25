import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useRef, useState } from "react";
import { Wordmark } from "@/components/ui/wordmark";
import styles from "./navigation.module.css";

export const catalogue = "https://www.tefcoldbg.com/products";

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

export function Navigation({ language, onLanguage }: {
  language: Language;
  onLanguage: (language: Language) => void;
}) {
  const t = labels[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<"search" | "menu" | "bag">("menu");

  function open(next: typeof panel) {
    setPanel(next);
    dialog.current?.showModal();
    requestAnimationFrame(() => dialog.current?.querySelector("input")?.focus());
  }

  const links = (
    <>
      <a href={catalogue}>{t.products}</a>
      <a href="https://www.tefcoldbg.com/about">{t.about}</a>
      <a href="https://www.tefcoldbg.com/contact">{t.contact}</a>
    </>
  );

  return (
    <header className={styles.header}>
      <Link href="/" aria-label="TEFCOLD" className={styles.brand} data-enter>
        <Wordmark /><sup>®</sup>
      </Link>
      <nav data-links className={styles.links} aria-label={t.menu} data-enter>{links}</nav>
      <div className={styles.actions} data-enter>
        <div className={styles.languages}>
          {(["bg", "en"] as const).map((locale) => (
            <button key={locale} lang={locale} aria-pressed={language === locale}
              aria-label={locale === "bg" ? "Български" : "English"}
              onClick={() => onLanguage(locale)}>{locale.toUpperCase()}</button>
          ))}
        </div>
        <button aria-label={t.search} onClick={() => open("search")}><Search /></button>
        <button aria-label={t.bag} onClick={() => open("bag")}><ShoppingBag /></button>
        <button className={styles.menu} aria-label={t.menu} onClick={() => open("menu")}>
          <Menu />
        </button>
      </div>
      <dialog ref={dialog} className={styles.panel} aria-label={t[panel]}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="relative flex flex-col gap-6 p-8 pt-16">
          <button className="absolute right-3 top-3" aria-label={t.close}
            onClick={() => dialog.current?.close()}><X /></button>
          {panel === "menu" && <nav className="flex flex-col gap-6">{links}</nav>}
          {panel === "search" && (
            <form action={catalogue} className="flex border-b border-ice">
              <input name="search" type="search" required aria-label={t.query}
                placeholder={t.query} className="min-w-0 flex-1 text-base" />
              <button aria-label={t.search}><Search /></button>
            </form>
          )}
          {panel === "bag" && (
            <>
              <p>{t.empty}</p>
              <a className="text-ice" href={catalogue}>{t.shop}</a>
            </>
          )}
        </div>
      </dialog>
    </header>
  );
}
