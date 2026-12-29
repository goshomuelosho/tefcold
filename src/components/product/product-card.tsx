import Image from "next/image";
import { ArrowUpRight, Check, Scale } from "lucide-react";
import type { Product } from "@/types/product";
import type { Labels } from "./labels";
import s from "./catalogue.module.css";

type Props = {
  product: Product;
  t: Labels;
  selected: boolean;
  onCompare: () => void;
  onOpen: () => void;
};

export function ProductCard({ product: p, t, selected, onCompare, onOpen }: Props) {
  return (
    <article className={s.card}>
      <button className={s.open} onClick={onOpen} aria-haspopup="dialog">
        <span className={s.photo}>
          <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 26vw, 46vw" />
        </span>
        <span className={s.model}>{p.model}</span>
        <span>{t.category(p.category)}</span>
        <span className={s.spec}>{p.temperature} {p.netLitres != null && <>· {t.volume(p.netLitres)}</>}</span>
        <span className={s.price}>{t.price(p.priceExVatCents)} <small>{t.vat}</small></span>
        <span className={s.view}>{t.view}<ArrowUpRight size={17} /></span>
      </button>
      <button className={s.mark} aria-label={t.compare + " " + p.model} title={t.compare}
        aria-pressed={selected} onClick={onCompare}>
        {selected ? <Check size={19} /> : <Scale size={19} />}
      </button>
    </article>
  );
}

export function Specifications({ items, t }: { items: Product[]; t: Labels }) {
  const columns = items.map(p => [
    t.price(p.priceExVatCents), t.volume(p.netLitres), p.energyClass, p.refrigerant,
    p.temperature, p.dimensions, p.id,
  ]);
  return (
    <div className={s.specifications}>
      <table>
        <thead><tr><td />{items.map(p => (
          <th key={p.id} scope="col">
            <Image src={p.image} alt="" width={210} height={260} />
            {p.model}
            <small>{t.category(p.category)}</small>
          </th>
        ))}</tr></thead>
        <tbody>
          {t.fields.map((name, i) => (
            <tr key={name}><th scope="row">{name}</th>
              {columns.map((values, j) => <td key={items[j].id}>{values[i] ?? "—"}</td>)}
            </tr>
          ))}
          <tr><td />{items.map(p => <td key={p.id}>
            <a href={p.source} target="_blank" rel="noopener noreferrer">{t.source} ↗</a>
          </td>)}</tr>
        </tbody>
      </table>
    </div>
  );
}
