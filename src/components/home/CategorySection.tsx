import Link from "next/link";
import { db } from "@/db";
import { categories } from "@/db/schema";

export default async function CategorySection() {
  const cats = await db.select().from(categories).limit(8);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-blue-900">Popular Categories</h2>
            <p className="text-gray-600">Find everything you need in our curated sections</p>
          </div>
          <Link href="/categories" className="text-blue-600 font-bold hover:underline">View All</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {cats.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/category/${cat.slug}`}
              className="group relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              <div className="absolute inset-0 bg-gray-200">
                <img 
                  src={cat.image || `https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&q=80`} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white font-bold text-xl mb-2">{cat.name}</h3>
                <span className="text-blue-200 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                  Shop Category →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
