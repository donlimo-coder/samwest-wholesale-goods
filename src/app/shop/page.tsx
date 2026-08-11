import { db } from "@/db";
import { products, categories } from "@/db/schema";
import ProductCard from "@/components/products/ProductCard";
import { eq, like, or, and, gte, lte } from "drizzle-orm";
import Link from "next/link";
import { Filter, ChevronDown, LayoutGrid, List } from "lucide-react";

export default async function ShopPage({ 
  searchParams 
}: { 
  searchParams: { 
    category?: string, 
    q?: string,
    minPrice?: string,
    maxPrice?: string
  } 
}) {
  const allCategories = await db.select().from(categories);
  
  let query = db.select().from(products);
  
  const conditions = [];
  
  if (searchParams.category) {
    const cat = allCategories.find(c => c.slug === searchParams.category);
    if (cat) {
      conditions.push(eq(products.categoryId, cat.id));
    }
  }
  
  if (searchParams.q) {
    conditions.push(or(
      like(products.name, `%${searchParams.q}%`),
      like(products.brand || '', `%${searchParams.q}%`)
    ));
  }

  // @ts-ignore
  const productList = await query.where(conditions.length > 0 ? and(...conditions) : undefined);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center gap-2 font-bold text-lg text-blue-900 mb-6">
                <Filter className="w-5 h-5" />
                Filters
              </div>

              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center justify-between">
                  Categories
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </h3>
                <div className="space-y-2">
                  <Link 
                    href="/shop" 
                    className={`block text-sm py-1 hover:text-blue-600 transition-colors ${!searchParams.category ? 'text-blue-600 font-bold' : 'text-gray-600'}`}
                  >
                    All Categories
                  </Link>
                  {allCategories.map(cat => (
                    <Link 
                      key={cat.id} 
                      href={`/shop?category=${cat.slug}`}
                      className={`block text-sm py-1 hover:text-blue-600 transition-colors ${searchParams.category === cat.slug ? 'text-blue-600 font-bold' : 'text-gray-600'}`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Price Range</h3>
                <div className="grid grid-cols-2 gap-2">
                  <input type="number" placeholder="Min" className="w-full border rounded-lg px-3 py-2 text-sm" />
                  <input type="number" placeholder="Max" className="w-full border rounded-lg px-3 py-2 text-sm" />
                </div>
                <button className="w-full mt-4 bg-blue-50 text-blue-600 text-sm font-bold py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-colors">
                  Apply Filter
                </button>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-4">Availability</h3>
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                  In Stock
                </label>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-gray-600">Showing <span className="font-bold text-gray-900">{productList.length}</span> products</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                   <button className="p-1.5 bg-white shadow-sm rounded-md text-blue-600"><LayoutGrid className="w-4 h-4" /></button>
                   <button className="p-1.5 text-gray-400"><List className="w-4 h-4" /></button>
                </div>
                <select className="border-0 bg-transparent text-sm font-bold text-gray-700 focus:ring-0 cursor-pointer">
                  <option>Sort by: Popularity</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                </select>
              </div>
            </div>

            {productList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {productList.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-20 text-center shadow-sm border border-gray-100">
                <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                  <LayoutGrid className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-blue-900 mb-2">No products found</h2>
                <p className="text-gray-500 mb-8">Try adjusting your filters or search criteria.</p>
                <Link href="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors inline-block">
                  Clear All Filters
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
