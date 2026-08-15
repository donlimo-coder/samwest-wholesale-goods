import Link from "next/link";
import { cookies } from "next/headers";
import { Search, ShoppingCart, User, Heart, Menu, Phone, HelpCircle, Package } from "lucide-react";
import { verifySession } from "@/lib/auth";

export default async function Header() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;
  const session = token ? verifySession(token) : null;

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2 text-sm">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <p>Welcome to Samwest Wholesale Goods — Quality Goods at Wholesale Prices.</p>
          <div className="hidden md:flex gap-6">
            <Link href="/help" className="flex items-center gap-1 hover:text-blue-200">
              <HelpCircle className="w-4 h-4" /> Help
            </Link>
            <Link href="/track-order" className="flex items-center gap-1 hover:text-blue-200">
              <Package className="w-4 h-4" /> Track Order
            </Link>
            {session ? (
              <Link href="/account" className="hover:text-blue-200">
                Hi, {session.email.split("@")[0]}
              </Link>
            ) : (
              <Link href="/login" className="hover:text-blue-200">Login / Register</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto">
            <Link href="/" className="text-2xl font-bold text-blue-600 flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1 rounded">SWG</div>
              <span className="hidden sm:inline">SAMWEST</span>
            </Link>
            <div className="flex md:hidden gap-4">
               <Link href="/cart" className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">0</span>
              </Link>
              <Menu className="w-6 h-6 text-gray-700" />
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 w-full relative">
            <input
              type="text"
              placeholder="Search for products, brands or categories..."
              className="w-full border-2 border-blue-100 rounded-lg py-2 pl-4 pr-12 focus:outline-none focus:border-blue-400"
            />
            <button className="absolute right-0 top-0 h-full px-4 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/account" className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
              <User className="w-6 h-6" />
              <div className="text-xs">
                {session ? (
                  <>
                    <p>Hello, {session.email.split("@")[0]}</p>
                    <p className="font-bold">Account</p>
                  </>
                ) : (
                  <>
                    <p>Hello, Sign in</p>
                    <p className="font-bold">Account</p>
                  </>
                )}
              </div>
            </Link>
            <Link href="/wishlist" className="text-gray-700 hover:text-blue-600">
              <Heart className="w-6 h-6" />
            </Link>
            <Link href="/cart" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 relative">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">0</span>
              </div>
              <div className="text-xs">
                <p>Cart</p>
                <p className="font-bold">KSh 0.00</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="bg-blue-50 border-t hidden md:block">
          <div className="container mx-auto px-4">
            <nav className="flex gap-8 py-3 text-sm font-medium text-gray-700">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/shop" className="hover:text-blue-600">Shop</Link>
              <Link href="/categories" className="hover:text-blue-600">Categories</Link>
              <Link href="/wholesale-deals" className="text-red-600 font-bold hover:text-red-700">Wholesale Deals</Link>
              <Link href="/new-arrivals" className="hover:text-blue-600">New Arrivals</Link>
              <Link href="/best-sellers" className="hover:text-blue-600">Best Sellers</Link>
              <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}