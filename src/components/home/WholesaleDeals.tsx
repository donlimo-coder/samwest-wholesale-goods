import { db } from "@/db";
import { products } from "@/db/schema";
import ProductCard from "../products/ProductCard";
import { eq } from "drizzle-orm";

export default async function WholesaleDeals() {
  const featuredProducts = await db.select().from(products).where(eq(products.isFeatured, true)).limit(4);

  return (
    <section className="py-16 bg-blue-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-blue-900">Wholesale Deals</h2>
            <p className="text-gray-600 font-medium">Buy more, save more with our bulk pricing</p>
          </div>
          <div className="flex gap-2">
            <div className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">FLASH SALE</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
