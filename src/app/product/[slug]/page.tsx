import { db } from "@/db";
import { products, categories, wholesalePricing } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/utils";
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw, Check, Info } from "lucide-react";
import Link from "next/link";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await db.query.products.findFirst({
    where: eq(products.slug, params.slug),
    with: {
      category: true,
      wholesalePrices: {
        orderBy: (wp: any, { asc }: any) => [asc(wp.minQty)],
      },
    },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <nav className="flex text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/shop" className="hover:text-blue-600">Shop</Link>
          <span className="mx-2">/</span>
          <Link href={`/category/${product.category?.slug}`} className="hover:text-blue-600">{product.category?.name}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
              <img 
                src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80'} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
               {[1, 2, 3, 4].map((i) => (
                 <div key={i} className="aspect-square bg-gray-50 rounded-lg border border-gray-100 overflow-hidden cursor-pointer hover:border-blue-400">
                   <img src={product.image || ''} alt="" className="w-full h-full object-cover opacity-50" />
                 </div>
               ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full mb-4">
                {product.brand}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-4 text-sm mb-4">
                <span className="text-gray-500">SKU: <span className="font-medium text-gray-900">{product.sku}</span></span>
                <span className="text-gray-300">|</span>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 text-gray-300" />
                  <span className="ml-2 text-gray-500">(12 Reviews)</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl font-black text-blue-900">{formatPrice(product.wholesalePrice)}</span>
                <span className="text-lg text-gray-400 line-through pb-1">{formatPrice(product.retailPrice)}</span>
              </div>
              <p className="text-green-600 font-bold mb-4">You save {formatPrice(Number(product.retailPrice) - Number(product.wholesalePrice))} per unit</p>
              <div className="flex items-center gap-2 text-sm text-blue-800 font-medium">
                <Info className="w-4 h-4" />
                <span>Minimum Order Quantity: {product.moq} {product.unit}</span>
              </div>
            </div>

            {/* Quantity Pricing Table */}
            {product.wholesalePrices.length > 0 && (
              <div className="mb-8">
                <h3 className="font-bold text-gray-900 mb-4">Buy More, Save More</h3>
                <div className="border rounded-xl overflow-hidden">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-4 py-3 font-bold text-gray-700">Quantity</th>
                        <th className="px-4 py-3 font-bold text-gray-700">Price per unit</th>
                        <th className="px-4 py-3 font-bold text-gray-700">Saving</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.wholesalePrices.map((tier: any) => (
                        <tr key={tier.id} className="border-b last:border-0 hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-600">
                            {tier.maxQty ? `${tier.minQty} - ${tier.maxQty}` : `${tier.minQty}+`} units
                          </td>
                          <td className="px-4 py-3 font-bold text-blue-900">
                            {formatPrice(tier.unitPrice)}
                          </td>
                          <td className="px-4 py-3 text-green-600 font-medium">
                            {formatPrice(Number(product.retailPrice) - Number(tier.unitPrice))} off
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border rounded-xl w-fit">
                <button className="px-4 py-3 hover:bg-gray-100 transition-colors">-</button>
                <input type="number" defaultValue={product.moq} className="w-16 text-center focus:outline-none font-bold" />
                <button className="px-4 py-3 hover:bg-gray-100 transition-colors">+</button>
              </div>
              <button className="flex-1 bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
            </div>

            <div className="flex flex-wrap gap-6 text-sm">
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium">
                <Heart className="w-4 h-4" /> Add to Wishlist
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium">
                <Share2 className="w-4 h-4" /> Share Product
              </button>
            </div>

            <hr className="my-8" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
               <div className="flex gap-3">
                 <Truck className="w-6 h-6 text-blue-600 shrink-0" />
                 <div>
                   <p className="font-bold text-xs uppercase">Fast Delivery</p>
                   <p className="text-xs text-gray-500">24-48 hours delivery</p>
                 </div>
               </div>
               <div className="flex gap-3">
                 <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
                 <div>
                   <p className="font-bold text-xs uppercase">Secure Payment</p>
                   <p className="text-xs text-gray-500">100% secure checkout</p>
                 </div>
               </div>
               <div className="flex gap-3">
                 <RotateCcw className="w-6 h-6 text-blue-600 shrink-0" />
                 <div>
                   <p className="font-bold text-xs uppercase">Easy Returns</p>
                   <p className="text-xs text-gray-500">7-day return policy</p>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="border-t pt-12">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Product Description</h2>
            <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed mb-12">
              <p>{product.description}</p>
              <p className="mt-4">This high-quality product is sourced directly from manufacturers to ensure you get the best wholesale rates. Perfect for retail shops, supermarkets, restaurants, and institutional use. Our bulk pricing ensures that the more you buy, the more you save, maximizing your profit margins.</p>
            </div>

            <h2 className="text-2xl font-bold text-blue-900 mb-6">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden mb-12">
               <div className="bg-gray-50 p-4 font-bold text-gray-700">Brand</div>
               <div className="bg-white p-4 text-gray-600">{product.brand}</div>
               <div className="bg-gray-50 p-4 font-bold text-gray-700">SKU</div>
               <div className="bg-white p-4 text-gray-600">{product.sku}</div>
               <div className="bg-gray-50 p-4 font-bold text-gray-700">Weight/Size</div>
               <div className="bg-white p-4 text-gray-600">{product.unit}</div>
               <div className="bg-gray-50 p-4 font-bold text-gray-700">Minimum Order</div>
               <div className="bg-white p-4 text-gray-600">{product.moq} units</div>
               <div className="bg-gray-50 p-4 font-bold text-gray-700">Category</div>
               <div className="bg-white p-4 text-gray-600">{product.category?.name}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
