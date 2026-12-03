import { ProductCard } from "@/components/catalog/product-card";
import type { PublicProduct } from "@/lib/queries/products";

export function ProductGrid({
  products,
  grabFoodUrl,
  whatsapp,
}: {
  products: PublicProduct[];
  grabFoodUrl: string;
  whatsapp: string;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          grabFoodUrl={grabFoodUrl}
          whatsapp={whatsapp}
        />
      ))}
    </div>
  );
}
