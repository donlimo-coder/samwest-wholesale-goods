import { Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-black text-blue-900 mb-2 flex items-center gap-3">
              <Heart className="w-8 h-8 fill-blue-600 text-blue-600" />
              My Wishlist
            </h1>
            <p className="text-gray-500 font-medium">Items you've saved for later bulk purchases</p>
          </div>
          <div className="bg-white px-6 py-2 rounded-2xl shadow-sm border border-gray-100 text-sm font-bold text-gray-500">
            3 Items Saved
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-8 py-4 font-bold text-gray-700">Product</th>
                <th className="px-8 py-4 font-bold text-gray-700">Wholesale Price</th>
                <th className="px-8 py-4 font-bold text-gray-700">Stock Status</th>
                <th className="px-8 py-4 font-bold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {[
                 { id: 1, name: "Cooking Oil 5L", brand: "Pembe", price: 1080, stock: "In Stock" },
                 { id: 2, name: "Premium Rice 25kg", brand: "Samwest", price: 3100, stock: "Low Stock" },
                 { id: 3, name: "Toilet Paper Bale", brand: "SoftCare", price: 1550, stock: "In Stock" }
               ].map(item => (
                 <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                             <img src="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=100&q=80" alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                             <p className="text-xs text-blue-600 font-bold">{item.brand}</p>
                             <p className="font-bold text-gray-900">{item.name}</p>
                          </div>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <p className="font-black text-blue-900">{formatPrice(item.price)}</p>
                    </td>
                    <td className="px-8 py-6">
                       <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${item.stock === 'In Stock' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {item.stock}
                       </span>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-4">
                          <button className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                             <ShoppingCart className="w-4 h-4" />
                          </button>
                          <button className="text-gray-300 hover:text-red-600 transition-colors">
                             <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 flex justify-between items-center">
           <Link href="/shop" className="text-gray-500 font-bold hover:text-blue-600 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 rotate-180" /> Back to Shopping
           </Link>
           <button className="bg-blue-50 text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all">
              Add All to Cart
           </button>
        </div>
      </div>
    </div>
  );
}
