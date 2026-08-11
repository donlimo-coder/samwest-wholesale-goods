import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 pt-12 pb-6 border-t mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Shop */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-blue-900">Shop</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/category/groceries" className="hover:text-blue-600">Groceries</Link></li>
              <li><Link href="/category/cooking-essentials" className="hover:text-blue-600">Cooking Essentials</Link></li>
              <li><Link href="/category/beverages" className="hover:text-blue-600">Beverages</Link></li>
              <li><Link href="/category/household-products" className="hover:text-blue-600">Household Products</Link></li>
              <li><Link href="/category/personal-care" className="hover:text-blue-600">Personal Care</Link></li>
              <li><Link href="/wholesale-deals" className="hover:text-blue-600 font-semibold text-blue-600">Wholesale Deals</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-blue-900">Customer Service</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/contact" className="hover:text-blue-600">Contact Us</Link></li>
              <li><Link href="/faqs" className="hover:text-blue-600">FAQs</Link></li>
              <li><Link href="/delivery" className="hover:text-blue-600">Delivery Information</Link></li>
              <li><Link href="/returns" className="hover:text-blue-600">Returns & Refunds</Link></li>
              <li><Link href="/track-order" className="hover:text-blue-600">Track Order</Link></li>
            </ul>
          </div>

          {/* About Samwest */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-blue-900">About Samwest</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link href="/about" className="hover:text-blue-600">About Us</Link></li>
              <li><Link href="/story" className="hover:text-blue-600">Our Story</Link></li>
              <li><Link href="/wholesale-buyers" className="hover:text-blue-600 font-semibold">Wholesale Buyers</Link></li>
              <li><Link href="/careers" className="hover:text-blue-600">Careers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-blue-900">Contact Us</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <span>+254 700 000 000</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-green-600 shrink-0" />
                <span>WhatsApp: +254 700 000 000</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <span>info@samwest.co.ke</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <Share2 className="w-5 h-5 text-blue-800 hover:scale-110 transition-transform cursor-pointer" />
              <Share2 className="w-5 h-5 text-blue-400 hover:scale-110 transition-transform cursor-pointer" />
              <Share2 className="w-5 h-5 text-pink-600 hover:scale-110 transition-transform cursor-pointer" />
              <Share2 className="w-5 h-5 text-red-600 hover:scale-110 transition-transform cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 text-center">
          <p>© 2026 Samwest Wholesale Goods. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="hover:underline">Terms & Conditions</Link>
          </div>
        </div>
      </div>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/254700000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50 flex items-center justify-center"
      >
        <MessageSquare className="w-6 h-6" />
      </a>
    </footer>
  );
}
