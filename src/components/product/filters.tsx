import { ChevronDown, Search } from "lucide-react";
import type { Product } from "@/types/product";
import type { Labels } from "./labels";
import s from "./catalogue.module.css";

type Option = { label: string; matches: (p: Product) => boolean };
export type Filter = { title: string; options: Option[] };

export function filterGroups(products: Product[], t: Labels): Filter[] {
  function values(key: "energyClass" | "refrigerant") {
    return [...new Set(products.map(p => p[key]))].sort().flatMap(value =>
      value ? [{ label: value, matches: (p: Product) => p[key] === value }] : []);
  }
  return [
    { title: t.fields[0], options: [
      { label: "< 500 €", matches: p => p.priceExVatCents != null && p.priceExVatCents < 50000 },
      { label: "500 – 999,99 €", matches: p => p.priceExVatCents != null && p.priceExVatCents >= 50000 && p.priceExVatCents < 100000 },
      { label: "1 000 – 1 999,99 €", matches: p => p.priceExVatCents != null && p.priceExVatCents >= 100000 && p.priceExVatCents < 200000 },
      { label: "≥ 2 000 €", matches: p => p.priceExVatCents != null && p.priceExVatCents >= 200000 },
    ] },
    { title: t.fields[1], options: [
      { label: "< " + t.volume(100), matches: p => p.netLitres != null && p.netLitres < 100 },
      { label: "100 – " + t.volume(299), matches: p => p.netLitres != null && p.netLitres >= 100 && p.netLitres < 300 },
      { label: "300 – " + t.volume(499), matches: p => p.netLitres != null && p.netLitres >= 300 && p.netLitres < 500 },
      { label: "≥ " + t.volume(500), matches: p => p.netLitres != null && p.netLitres >= 500 },
    ] },
    { title: t.fields[2], options: values("energyClass") },
    { title: t.fields[3], options: values("refrigerant") },
  ];
}

type Props = {
  t: Labels;
  groups: Filter[];
  query: string;
  onQuery: (value: string) => void;
  checked: string[];
  toggle: (key: string) => void;
  clear: () => void;
};

export function Filters({ t, groups, query, onQuery, checked, toggle, clear }: Props) {
  return (
    <>
      <div className={s.row}>
        <h2>{t.filters}</h2>
        {(query || checked.length > 0) && <button className={s.link} onClick={clear}>{t.clear}</button>}
      </div>
      <label className={s.search}>
        <Search size={18} />
        <input type="search" value={query} aria-label={t.search} placeholder={t.search}
          onChange={event => onQuery(event.target.value)} />
      </label>
      {groups.map(({ title, options }, i) => (
        <details key={title} open={i < 2}>
          <summary>{title}<ChevronDown size={16} /></summary>
          {options.map(({ label }, j) => {
            const id = i + ":" + j;
            return (
              <label key={id} className={s.option}>
                <input type="checkbox" checked={checked.includes(id)} onChange={() => toggle(id)} />
                {label}
              </label>
            );
          })}
        </details>
      ))}
    </>
  );
}
