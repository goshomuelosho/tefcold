import type { Category } from "@/types/product";
import type { Language } from "@/components/layout/navigation";

export const categories = {
  drinks: ["Хладилници за напитки", "Bottle coolers"],
  freezers: ["Фризери", "Freezers"],
  wine: ["Витрини за вино", "Wine coolers"],
  bar: ["Бар хладилници", "Backbar coolers"],
  display: ["Мултидек витрини", "Multideck displays"],
  minibars: ["Минибарове", "Minibars"],
} satisfies Record<Category, string[]>;

export function labels(language: Language) {
  const bg = language === "bg";
  const price = new Intl.NumberFormat(bg ? "bg-BG" : "en-IE", { style: "currency", currency: "EUR" });
  return {
    category: (key: Category) => categories[key][bg ? 0 : 1],
    price: (cents?: number) => cents == null ? "—" : price.format(cents / 100),
    volume: (litres?: number) => litres == null ? "—" : litres + (bg ? " л" : " L"),
    view: bg ? "Виж продукта" : "View product",
    pause: bg ? "Спри анимацията" : "Pause animation",
    play: bg ? "Пусни анимацията" : "Play animation",
    home: bg ? "Начало" : "Home", products: bg ? "Продукти" : "Products",
    all: bg ? "Всички" : "All", filters: bg ? "Филтри" : "Filters",
    clear: bg ? "Изчисти" : "Clear", show: bg ? "Покажи" : "Show",
    results: bg ? "Резултати" : "Results", sort: bg ? "Подреди по" : "Sort by",
    orders: bg ? ["По подразбиране", "Цена ↑", "Цена ↓", "Модел A–Z"] : ["Default", "Price ↑", "Price ↓", "Model A–Z"],
    empty: bg ? "Няма намерени продукти" : "No products found",
    search: bg ? "Модел или код" : "Model or code",
    compare: bg ? "Сравни" : "Compare", close: bg ? "Затвори" : "Close",
    source: bg ? "Виж в TEFCOLD BG" : "View on TEFCOLD BG",
    vat: bg ? "без ДДС" : "excl. VAT",
    asOf: bg ? "Цени без ДДС към" : "Prices excluding VAT as of",
    fields: bg
      ? ["Цена без ДДС", "Нетен обем", "Енергиен клас", "Хладилен агент", "Температура", "Размери (Ш × Д × В)", "Код"]
      : ["Price excl. VAT", "Net volume", "Energy class", "Refrigerant", "Temperature", "Dimensions (W × D × H)", "Code"],
  };
}

export type Labels = ReturnType<typeof labels>;
