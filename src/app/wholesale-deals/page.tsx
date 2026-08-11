import { db } from "@/db";
import { products, wholesalePricing } from "@/db/schema";
import ProductCard from "@/components/products/ProductCard";
import { formatPrice } from "@/lib/utils";
import { Tag, Zap, TrendingDown, Info } from "lucide-react";
import Link from "next/link";

export default async function WholesaleDealsPage() {
  const deals = await db.query.products.findMany({
    with: {
      wholesalePrices: true
    }
  });

  // Filter products that have specific wholesale price tiers
  const wholesaleDeals = deals.filter(p => p.wholesalePrices.length > 0);

  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-black mb-6 animate-pulse">
            <Zap className="w-4 h-4 fill-white" />
            LIMITED TIME WHOLESALE OFFERS
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">Wholesale Deals</h1>
          <p className="text-xl text-red-100 max-w-2xl mx-auto">
            Massive savings when you buy in bulk. These prices are exclusive to our wholesale customers and institutional buyers.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {wholesaleDeals.map(product => {
             const maxDiscount = product.wholesalePrices.reduce((max, tier) => {
               const discount = Number(product.retailPrice) - Number(tier.unitPrice);
               return discount > max ? discount : max;
             }, 0);

             return (
               <div key={product.id} className="relative group">
                 <div className="absolute -top-3 -right-3 z-10 bg-red-600 text-white w-16 h-16 rounded-full flex flex-col items-center justify-center font-black shadow-lg rotate-12 group-hover:rotate-0 transition-transform text-[10px]">
                    <span>SAVE</span>
                    <span className="text-sm">KSh {maxDiscount}</span>
                 </div>
                 <ProductCard product={product} />
                 <div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-100">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-900 mb-1">
                       <TrendingDown className="w-3 h-3" />
                       Price drops to {formatPrice(product.wholesalePrices[product.wholesalePrices.length - 1].unitPrice)}
                    </div>
                    <p className="text-[10px] text-gray-500">at {product.wholesalePrices[product.wholesalePrices.length - 1].minQty}+ units</p>
                 </div>
               </div>
             );
           })}
        </div>
        
        {wholesaleDeals.length === 0 && (
          <div className="text-center py-20">
             <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                <Tag className="w-10 h-10" />
             </div>
             <h2 className="text-2xl font-bold text-gray-900 mb-2">No active wholesale deals</h2>
             <p className="text-gray-500 mb-8">Check back soon for new bulk pricing offers.</p>
             <Link href="/shop" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700">
                Browse All Products
             </Link>
          </div>
        )}
      </div>

      {/* Bulk Quote CTA */}
      <section className="container mx-auto px-4 pb-20">
         <div className="bg-blue-900 rounded-3xl p-10 md:p-20 text-white text-center relative overflow-hidden">
            <h2 className="text-3xl md:text-5xl font-black mb-8 relative z-10">Ordering for a large institution?</h2>
            <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto relative z-10">
               Get specialized pricing for schools, hotels, and large retailers. Our bulk desk is ready to handle your custom requirements.
            </p>
            <Link href="/wholesale-buyers#quote-form" className="bg-white text-blue-900 px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-colors relative z-10 shadow-2xl">
               Request a Custom Quote
            </Link>
            
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-800 rounded-full -ml-32 -mt-32 opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-800 rounded-full -mr-48 -mb-48 opacity-50"></div>
         </div>
      </section>
    </div>
  );
}
