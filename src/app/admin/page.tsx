import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Sales", value: "KSh 1,245,600", trend: "+12.5%", positive: true, icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
    { label: "Total Orders", value: "856", trend: "+8.2%", positive: true, icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "New Customers", value: "124", trend: "-3.1%", positive: false, icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Avg. Order Value", value: "KSh 1,455", trend: "+4.3%", positive: true, icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-50" },
  ];

  const recentOrders = [
    { id: "SWG-1025", customer: "Jane Doe", items: 4, total: "KSh 12,500", status: "delivered", time: "2 hours ago" },
    { id: "SWG-1026", customer: "John Smith Retail", items: 12, total: "KSh 85,200", status: "processing", time: "5 hours ago" },
    { id: "SWG-1027", customer: "Grand Hotel", items: 45, total: "KSh 245,000", status: "pending", time: "8 hours ago" },
    { id: "SWG-1028", customer: "Mary Wanjiru", items: 2, total: "KSh 3,200", status: "delivered", time: "1 day ago" },
    { id: "SWG-1029", customer: "Best Price Supermarket", items: 88, total: "KSh 512,000", status: "shipped", time: "1 day ago" },
  ];

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'delivered': return 'bg-green-100 text-green-700';
      case 'processing': return 'bg-blue-100 text-blue-700';
      case 'shipped': return 'bg-purple-100 text-purple-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div className={`${s.bg} ${s.color} p-3 rounded-xl`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${s.positive ? 'text-green-600' : 'text-red-600'}`}>
                {s.positive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {s.trend}
              </div>
            </div>
            <p className="text-gray-500 text-sm font-medium mb-1">{s.label}</p>
            <h3 className="text-2xl font-bold text-gray-900">{s.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Recent Orders</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50/50 text-gray-500 font-medium">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer">
                    <td className="px-6 py-4 font-bold text-blue-900">{order.id}</td>
                    <td className="px-6 py-4 text-gray-600">{order.customer}</td>
                    <td className="px-6 py-4 font-bold text-gray-900">{order.total}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{order.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock & Alerts */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50">
            <h3 className="font-bold text-gray-900">Inventory Alerts</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-4">
               <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Low Stock Products</h4>
               {[
                 { name: "Cooking Oil 5L", stock: 8, unit: "units" },
                 { name: "White Sugar 50kg", stock: 3, unit: "bags" },
                 { name: "SoftCare Toilet Paper", stock: 12, unit: "bales" }
               ].map((item, i) => (
                 <div key={i} className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                    <div className="flex items-center gap-3">
                       <AlertCircle className="w-5 h-5 text-red-600" />
                       <div className="text-sm">
                          <p className="font-bold text-red-900">{item.name}</p>
                          <p className="text-red-700 text-xs">Only {item.stock} {item.unit} remaining</p>
                       </div>
                    </div>
                    <button className="text-[10px] font-black text-red-900 underline">RESTOCK</button>
                 </div>
               ))}
            </div>

            <div className="space-y-4 pt-4 border-t">
               <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Recent Activity</h4>
               <div className="space-y-4">
                  {[
                    { icon: CheckCircle2, text: "Payment confirmed for #SWG-1025", time: "2m ago", color: "text-green-500" },
                    { icon: Clock, text: "New bulk quote request from Grand Hotel", time: "15m ago", color: "text-blue-500" },
                    { icon: ShoppingBag, text: "Product 'Pembe Oil 20L' price updated", time: "1h ago", color: "text-purple-500" }
                  ].map((act, i) => (
                    <div key={i} className="flex gap-3">
                       <act.icon className={`w-4 h-4 shrink-0 mt-0.5 ${act.color}`} />
                       <div className="text-xs">
                          <p className="text-gray-700 leading-tight">{act.text}</p>
                          <p className="text-gray-400 mt-1">{act.time}</p>
                       </div>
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
