import { User, Package, MapPin, Settings, LogOut, ChevronRight, CreditCard } from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-4xl font-black text-blue-900 mb-10">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           {/* Sidebar */}
           <aside className="lg:col-span-1 space-y-2">
              {[
                { label: "Dashboard", icon: User, href: "/account", active: true },
                { label: "My Orders", icon: Package, href: "/orders", active: false },
                { label: "Addresses", icon: MapPin, href: "/account/addresses", active: false },
                { label: "Payment Methods", icon: CreditCard, href: "/account/payments", active: false },
                { label: "Settings", icon: Settings, href: "/account/settings", active: false }
              ].map(item => (
                <Link 
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${
                    item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-white text-gray-500 hover:bg-blue-50 hover:text-blue-600 border border-gray-100 shadow-sm'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
              <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all text-left mt-8">
                <LogOut className="w-5 h-5" />
                Logout
              </button>
           </aside>

           {/* Content */}
           <div className="lg:col-span-3 space-y-8">
              {/* Profile Overview */}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
                 <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl font-black shadow-inner">
                    JD
                 </div>
                 <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-black text-blue-900 mb-1">Jane Doe</h2>
                    <p className="text-gray-500 font-medium mb-4">jane.doe@example.com | +254 700 000 000</p>
                    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                       <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">Wholesale Buyer</span>
                       <span className="bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">Account Active</span>
                    </div>
                 </div>
                 <button className="border-2 border-gray-100 px-6 py-2 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors">
                    Edit Profile
                 </button>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { label: "Total Orders", value: "12", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
                   { label: "Total Spent", value: "KSh 456,200", icon: CreditCard, color: "text-green-600", bg: "bg-green-50" },
                   { label: "Saved Items", value: "8", icon: Heart, color: "text-red-600", bg: "bg-red-50" }
                 ].map((s, i) => (
                   <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                      <div className={`${s.bg} ${s.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4`}>
                         <s.icon className="w-5 h-5" />
                      </div>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{s.label}</p>
                      <p className="text-xl font-black text-blue-900">{s.value}</p>
                   </div>
                 ))}
              </div>

              {/* Recent Orders Mini Table */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                 <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-blue-900">Recent Orders</h3>
                    <Link href="/orders" className="text-blue-600 font-bold text-sm hover:underline">View All</Link>
                 </div>
                 <div className="divide-y divide-gray-50">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="p-8 flex flex-col md:flex-row justify-between items-center gap-6 hover:bg-gray-50/50 transition-colors">
                         <div className="flex items-center gap-6">
                            <div className="bg-gray-100 w-12 h-12 rounded-xl flex items-center justify-center text-gray-400">
                               <Package className="w-6 h-6" />
                            </div>
                            <div>
                               <p className="font-bold text-gray-900">Order #SWG-10{i}24</p>
                               <p className="text-xs text-gray-500">Placed on Nov 24, 2026</p>
                            </div>
                         </div>
                         <div className="flex flex-col items-center md:items-end">
                            <p className="font-black text-blue-900">KSh 12,500</p>
                            <span className="text-[10px] font-black uppercase text-green-600">Delivered</span>
                         </div>
                         <button className="text-blue-600 hover:text-blue-700">
                            <ChevronRight className="w-6 h-6" />
                         </button>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function Heart({ className }: { className?: string }) {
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
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
