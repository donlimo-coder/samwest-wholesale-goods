import Hero from "@/components/home/Hero";
import CategorySection from "@/components/home/CategorySection";
import WholesaleDeals from "@/components/home/WholesaleDeals";
import TrustSection from "@/components/home/TrustSection";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function HomePage() {
  const bestSellers = await db.select().from(products).where(eq(products.isBestSeller, true)).limit(4);
  const newArrivals = await db.select().from(products).orderBy(products.createdAt).limit(4);

  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <CategorySection />
      
      {/* Featured Banner */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="z-10">
             <div className="inline-flex items-center gap-2 bg-blue-500/30 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                WHOLESALE EXCLUSIVE
             </div>
             <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
               Are You a Business <br />Owner or Bulk Buyer?
             </h2>
             <p className="text-blue-100 text-lg mb-8 max-w-xl">
               Register as a wholesale buyer today and unlock even lower prices, dedicated support, and custom quotes for your large orders.
             </p>
             <div className="flex flex-wrap gap-4">
                <Link href="/wholesale-buyers" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                  Join Wholesale Program
                </Link>
                <Link href="/contact" className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
                  Request Bulk Quote
                </Link>
             </div>
          </div>
          <div className="hidden lg:block relative z-10">
             <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <p className="text-sm font-medium mb-4">Sample Business Savings</p>
                <div className="space-y-3">
                   {[
                     { item: "Cooking Oil 20L", save: "KSh 450" },
                     { item: "Rice 50kg", save: "KSh 800" },
                     { item: "Sugar 50kg", save: "KSh 600" }
                   ].map((s, i) => (
                     <div key={i} className="flex justify-between items-center gap-12 bg-white/5 p-3 rounded-lg">
                        <span className="font-semibold text-sm">{s.item}</span>
                        <span className="text-green-300 font-bold text-sm">Save {s.save}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full -ml-32 -mb-32"></div>
        </div>
      </div>

      <WholesaleDeals />

      {/* Best Sellers */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-blue-900">Best Sellers</h2>
            <Link href="/shop?filter=best-sellers" className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.length > 0 ? (
              bestSellers.map(p => <ProductCard key={p.id} product={p} />)
            ) : (
              <p className="col-span-full text-center text-gray-500 py-12">No best sellers found.</p>
            )}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-blue-900">New Arrivals</h2>
            <Link href="/shop?filter=new-arrivals" className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.length > 0 ? (
              newArrivals.map(p => <ProductCard key={p.id} product={p} />)
            ) : (
              <p className="col-span-full text-center text-gray-500 py-12">No new arrivals found.</p>
            )}
          </div>
        </div>
      </section>

      <TrustSection />

      {/* Newsletter */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-blue-200 mb-10 text-lg">Subscribe to our newsletter to receive the latest wholesale deals and product updates.</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
            <button className="bg-blue-600 px-10 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg">
              Subscribe Now
            </button>
          </form>
          <p className="mt-6 text-sm text-blue-300 opacity-80">
            By subscribing, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </section>
    </div>
  );
}
