import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blue-50 py-12 md:py-20 overflow-hidden relative">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0 z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 leading-tight mb-6">
            QUALITY GOODS. <br />
            <span className="text-blue-600">WHOLESALE PRICES.</span>
          </h1>
          <p className="text-lg text-gray-700 mb-8 max-w-lg">
            Shop essential groceries, household products and everyday commodities at competitive wholesale prices. Built for families and businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/shop" className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-center hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
              Shop Now
            </Link>
            <Link href="/wholesale-deals" className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg font-bold text-center hover:bg-blue-50 transition-colors">
              Explore Wholesale Deals
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 relative">
          <div className="relative w-full aspect-square md:aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=80" 
              alt="Groceries" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="font-bold text-2xl uppercase tracking-wider">Save Up To 30%</p>
              <p className="text-sm opacity-90 font-medium">When you buy in bulk quantities</p>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-200 rounded-full blur-3xl opacity-50 -z-10"></div>
        </div>
      </div>
    </section>
  );
}
