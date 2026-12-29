export type Category = "drinks" | "freezers" | "wine" | "bar" | "display" | "minibars";

export interface Product {
  id: string;
  model: string;
  category: Category;
  image: string;
  source: string;
  priceExVatCents?: number;
  netLitres?: number;
  temperature?: string;
  energyClass?: string;
  refrigerant?: string;
  dimensions?: string;
}
