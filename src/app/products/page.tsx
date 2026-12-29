import { Suspense } from "react";
import { Catalogue, SearchCatalogue } from "@/components/product/catalogue";
import { products } from "@/data/products/catalogue";

export const metadata = { title: "Продукти | TEFCOLD BG" };

export default function ProductsPage() {
  return (
    <Suspense fallback={<Catalogue products={products} />}>
      <SearchCatalogue products={products} />
    </Suspense>
  );
}
