import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart, Eye } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    brand: string | null;
    unit: string | null;
    retailPrice: string;
    wholesalePrice: string;
    image: string | null;
    slug: string;
    moq: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const savings = Number(product.retailPrice) - Number(product.wholesalePrice);
  const discountPercent = Math.round((savings / Number(product.retailPrice)) * 100);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100">
            No Image
          </div>
        )}
        {discountPercent > 0 && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
            -{discountPercent}% OFF
          </div>
        )}
        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="bg-white p-2 rounded-full shadow-md text-gray-600 hover:text-blue-600">
            <Heart className="w-4 h-4" />
          </button>
          <button className="bg-white p-2 rounded-full shadow-md text-gray-600 hover:text-blue-600">
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <Link href={`/product/${product.slug}`}>
          <p className="text-xs text-blue-600 font-medium mb-1">{product.brand}</p>
          <h3 className="font-bold text-gray-800 line-clamp-2 min-h-[2.5rem] mb-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mb-2">{product.unit}</p>
        </Link>

        <div className="mb-3">
          <div className="flex items-center gap-2">
             <span className="text-lg font-bold text-blue-900">{formatPrice(product.wholesalePrice)}</span>
             <span className="text-xs text-gray-400 line-through">{formatPrice(product.retailPrice)}</span>
          </div>
          <p className="text-[10px] text-green-600 font-bold uppercase">Save {formatPrice(savings)}</p>
          <p className="text-[10px] text-gray-400 mt-1">Min. Order: {product.moq} units</p>
        </div>

        <button className="w-full bg-blue-50 text-blue-600 font-bold py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-colors">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
