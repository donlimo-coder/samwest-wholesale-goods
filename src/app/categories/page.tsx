import { db } from "@/db";
import { categories } from "@/db/schema";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default async function CategoriesPage() {
  const allCategories = await db.select().from(categories);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-black text-blue-900 mb-4">Product Categories</h1>
            <p className="text-gray-600 text-lg font-medium">Browse our wide selection of wholesale goods across various departments.</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 text-sm font-bold text-blue-900">
             <span>Total Categories: {allCategories.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {allCategories.map(cat => (
            <Link 
              key={cat.id} 
              href={`/shop?category=${cat.slug}`}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col h-full"
            >
              <div className="h-48 overflow-hidden bg-gray-100">
                <img 
                  src={cat.image || `https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&q=80`} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-blue-900 mb-3 group-hover:text-blue-600 transition-colors">{cat.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">{cat.description}</p>
                <div className="flex items-center justify-between mt-auto">
                   <span className="text-blue-600 font-bold text-sm">Shop Now</span>
                   <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <ChevronRight className="w-5 h-5" />
                   </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
